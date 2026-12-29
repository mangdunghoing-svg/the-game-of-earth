var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
  mod
));

// ../work/lab/node_modules/clipper-lib/clipper.js
var require_clipper = __commonJS({
  "../work/lab/node_modules/clipper-lib/clipper.js"(exports, module) {
    (function() {
      "use strict";
      var ClipperLib = {};
      ClipperLib.version = "6.4.2.2", ClipperLib.use_lines = !0, ClipperLib.use_xyz = !1;
      var isNode = !1;
      typeof module < "u" && module.exports ? (module.exports = ClipperLib, isNode = !0) : (typeof define == "function" && define.amd && define(ClipperLib), typeof document < "u" ? window.ClipperLib = ClipperLib : self.ClipperLib = ClipperLib);
      var navigator_appName;
      if (isNode) {
        var nav = "chrome";
        navigator_appName = "Netscape";
      } else {
        var nav = navigator.userAgent.toString().toLowerCase();
        navigator_appName = navigator.appName;
      }
      var browser = {};
      nav.indexOf("chrome") != -1 && nav.indexOf("chromium") == -1 ? browser.chrome = 1 : browser.chrome = 0, nav.indexOf("chromium") != -1 ? browser.chromium = 1 : browser.chromium = 0, nav.indexOf("safari") != -1 && nav.indexOf("chrome") == -1 && nav.indexOf("chromium") == -1 ? browser.safari = 1 : browser.safari = 0, nav.indexOf("firefox") != -1 ? browser.firefox = 1 : browser.firefox = 0, nav.indexOf("firefox/17") != -1 ? browser.firefox17 = 1 : browser.firefox17 = 0, nav.indexOf("firefox/15") != -1 ? browser.firefox15 = 1 : browser.firefox15 = 0, nav.indexOf("firefox/3") != -1 ? browser.firefox3 = 1 : browser.firefox3 = 0, nav.indexOf("opera") != -1 ? browser.opera = 1 : browser.opera = 0, nav.indexOf("msie 10") != -1 ? browser.msie10 = 1 : browser.msie10 = 0, nav.indexOf("msie 9") != -1 ? browser.msie9 = 1 : browser.msie9 = 0, nav.indexOf("msie 8") != -1 ? browser.msie8 = 1 : browser.msie8 = 0, nav.indexOf("msie 7") != -1 ? browser.msie7 = 1 : browser.msie7 = 0, nav.indexOf("msie ") != -1 ? browser.msie = 1 : browser.msie = 0, ClipperLib.biginteger_used = null;
      var dbits, canary = 244837814094590, j_lm = (canary & 16777215) == 15715070;
      function BigInteger(a, b, c) {
        ClipperLib.biginteger_used = 1, a != null && (typeof a == "number" && typeof b > "u" ? this.fromInt(a) : typeof a == "number" ? this.fromNumber(a, b, c) : b == null && typeof a != "string" ? this.fromString(a, 256) : this.fromString(a, b));
      }
      function nbi() {
        return new BigInteger(null, void 0, void 0);
      }
      function am1(i, x, w, j, c, n) {
        for (; --n >= 0; ) {
          var v = x * this[i++] + w[j] + c;
          c = Math.floor(v / 67108864), w[j++] = v & 67108863;
        }
        return c;
      }
      function am2(i, x, w, j, c, n) {
        for (var xl = x & 32767, xh = x >> 15; --n >= 0; ) {
          var l = this[i] & 32767, h = this[i++] >> 15, m = xh * l + h * xl;
          l = xl * l + ((m & 32767) << 15) + w[j] + (c & 1073741823), c = (l >>> 30) + (m >>> 15) + xh * h + (c >>> 30), w[j++] = l & 1073741823;
        }
        return c;
      }
      function am3(i, x, w, j, c, n) {
        for (var xl = x & 16383, xh = x >> 14; --n >= 0; ) {
          var l = this[i] & 16383, h = this[i++] >> 14, m = xh * l + h * xl;
          l = xl * l + ((m & 16383) << 14) + w[j] + c, c = (l >> 28) + (m >> 14) + xh * h, w[j++] = l & 268435455;
        }
        return c;
      }
      j_lm && navigator_appName == "Microsoft Internet Explorer" ? (BigInteger.prototype.am = am2, dbits = 30) : j_lm && navigator_appName != "Netscape" ? (BigInteger.prototype.am = am1, dbits = 26) : (BigInteger.prototype.am = am3, dbits = 28), BigInteger.prototype.DB = dbits, BigInteger.prototype.DM = (1 << dbits) - 1, BigInteger.prototype.DV = 1 << dbits;
      var BI_FP = 52;
      BigInteger.prototype.FV = Math.pow(2, BI_FP), BigInteger.prototype.F1 = BI_FP - dbits, BigInteger.prototype.F2 = 2 * dbits - BI_FP;
      var BI_RM = "0123456789abcdefghijklmnopqrstuvwxyz", BI_RC = new Array(), rr, vv;
      for (rr = 48, vv = 0; vv <= 9; ++vv) BI_RC[rr++] = vv;
      for (rr = 97, vv = 10; vv < 36; ++vv) BI_RC[rr++] = vv;
      for (rr = 65, vv = 10; vv < 36; ++vv) BI_RC[rr++] = vv;
      function int2char(n) {
        return BI_RM.charAt(n);
      }
      function intAt(s, i) {
        var c = BI_RC[s.charCodeAt(i)];
        return c ?? -1;
      }
      function bnpCopyTo(r) {
        for (var i = this.t - 1; i >= 0; --i) r[i] = this[i];
        r.t = this.t, r.s = this.s;
      }
      function bnpFromInt(x) {
        this.t = 1, this.s = x < 0 ? -1 : 0, x > 0 ? this[0] = x : x < -1 ? this[0] = x + this.DV : this.t = 0;
      }
      function nbv(i) {
        var r = nbi();
        return r.fromInt(i), r;
      }
      function bnpFromString(s, b) {
        var k;
        if (b == 16) k = 4;
        else if (b == 8) k = 3;
        else if (b == 256) k = 8;
        else if (b == 2) k = 1;
        else if (b == 32) k = 5;
        else if (b == 4) k = 2;
        else {
          this.fromRadix(s, b);
          return;
        }
        this.t = 0, this.s = 0;
        for (var i = s.length, mi = !1, sh = 0; --i >= 0; ) {
          var x = k == 8 ? s[i] & 255 : intAt(s, i);
          if (x < 0) {
            s.charAt(i) == "-" && (mi = !0);
            continue;
          }
          mi = !1, sh == 0 ? this[this.t++] = x : sh + k > this.DB ? (this[this.t - 1] |= (x & (1 << this.DB - sh) - 1) << sh, this[this.t++] = x >> this.DB - sh) : this[this.t - 1] |= x << sh, sh += k, sh >= this.DB && (sh -= this.DB);
        }
        k == 8 && (s[0] & 128) != 0 && (this.s = -1, sh > 0 && (this[this.t - 1] |= (1 << this.DB - sh) - 1 << sh)), this.clamp(), mi && BigInteger.ZERO.subTo(this, this);
      }
      function bnpClamp() {
        for (var c = this.s & this.DM; this.t > 0 && this[this.t - 1] == c; ) --this.t;
      }
      function bnToString(b) {
        if (this.s < 0) return "-" + this.negate().toString(b);
        var k;
        if (b == 16) k = 4;
        else if (b == 8) k = 3;
        else if (b == 2) k = 1;
        else if (b == 32) k = 5;
        else if (b == 4) k = 2;
        else return this.toRadix(b);
        var km = (1 << k) - 1, d, m = !1, r = "", i = this.t, p = this.DB - i * this.DB % k;
        if (i-- > 0)
          for (p < this.DB && (d = this[i] >> p) > 0 && (m = !0, r = int2char(d)); i >= 0; )
            p < k ? (d = (this[i] & (1 << p) - 1) << k - p, d |= this[--i] >> (p += this.DB - k)) : (d = this[i] >> (p -= k) & km, p <= 0 && (p += this.DB, --i)), d > 0 && (m = !0), m && (r += int2char(d));
        return m ? r : "0";
      }
      function bnNegate() {
        var r = nbi();
        return BigInteger.ZERO.subTo(this, r), r;
      }
      function bnAbs() {
        return this.s < 0 ? this.negate() : this;
      }
      function bnCompareTo(a) {
        var r = this.s - a.s;
        if (r != 0) return r;
        var i = this.t;
        if (r = i - a.t, r != 0) return this.s < 0 ? -r : r;
        for (; --i >= 0; )
          if ((r = this[i] - a[i]) != 0) return r;
        return 0;
      }
      function nbits(x) {
        var r = 1, t;
        return (t = x >>> 16) != 0 && (x = t, r += 16), (t = x >> 8) != 0 && (x = t, r += 8), (t = x >> 4) != 0 && (x = t, r += 4), (t = x >> 2) != 0 && (x = t, r += 2), (t = x >> 1) != 0 && (x = t, r += 1), r;
      }
      function bnBitLength() {
        return this.t <= 0 ? 0 : this.DB * (this.t - 1) + nbits(this[this.t - 1] ^ this.s & this.DM);
      }
      function bnpDLShiftTo(n, r) {
        var i;
        for (i = this.t - 1; i >= 0; --i) r[i + n] = this[i];
        for (i = n - 1; i >= 0; --i) r[i] = 0;
        r.t = this.t + n, r.s = this.s;
      }
      function bnpDRShiftTo(n, r) {
        for (var i = n; i < this.t; ++i) r[i - n] = this[i];
        r.t = Math.max(this.t - n, 0), r.s = this.s;
      }
      function bnpLShiftTo(n, r) {
        var bs = n % this.DB, cbs = this.DB - bs, bm = (1 << cbs) - 1, ds = Math.floor(n / this.DB), c = this.s << bs & this.DM, i;
        for (i = this.t - 1; i >= 0; --i)
          r[i + ds + 1] = this[i] >> cbs | c, c = (this[i] & bm) << bs;
        for (i = ds - 1; i >= 0; --i) r[i] = 0;
        r[ds] = c, r.t = this.t + ds + 1, r.s = this.s, r.clamp();
      }
      function bnpRShiftTo(n, r) {
        r.s = this.s;
        var ds = Math.floor(n / this.DB);
        if (ds >= this.t) {
          r.t = 0;
          return;
        }
        var bs = n % this.DB, cbs = this.DB - bs, bm = (1 << bs) - 1;
        r[0] = this[ds] >> bs;
        for (var i = ds + 1; i < this.t; ++i)
          r[i - ds - 1] |= (this[i] & bm) << cbs, r[i - ds] = this[i] >> bs;
        bs > 0 && (r[this.t - ds - 1] |= (this.s & bm) << cbs), r.t = this.t - ds, r.clamp();
      }
      function bnpSubTo(a, r) {
        for (var i = 0, c = 0, m = Math.min(a.t, this.t); i < m; )
          c += this[i] - a[i], r[i++] = c & this.DM, c >>= this.DB;
        if (a.t < this.t) {
          for (c -= a.s; i < this.t; )
            c += this[i], r[i++] = c & this.DM, c >>= this.DB;
          c += this.s;
        } else {
          for (c += this.s; i < a.t; )
            c -= a[i], r[i++] = c & this.DM, c >>= this.DB;
          c -= a.s;
        }
        r.s = c < 0 ? -1 : 0, c < -1 ? r[i++] = this.DV + c : c > 0 && (r[i++] = c), r.t = i, r.clamp();
      }
      function bnpMultiplyTo(a, r) {
        var x = this.abs(), y = a.abs(), i = x.t;
        for (r.t = i + y.t; --i >= 0; ) r[i] = 0;
        for (i = 0; i < y.t; ++i) r[i + x.t] = x.am(0, y[i], r, i, 0, x.t);
        r.s = 0, r.clamp(), this.s != a.s && BigInteger.ZERO.subTo(r, r);
      }
      function bnpSquareTo(r) {
        for (var x = this.abs(), i = r.t = 2 * x.t; --i >= 0; ) r[i] = 0;
        for (i = 0; i < x.t - 1; ++i) {
          var c = x.am(i, x[i], r, 2 * i, 0, 1);
          (r[i + x.t] += x.am(i + 1, 2 * x[i], r, 2 * i + 1, c, x.t - i - 1)) >= x.DV && (r[i + x.t] -= x.DV, r[i + x.t + 1] = 1);
        }
        r.t > 0 && (r[r.t - 1] += x.am(i, x[i], r, 2 * i, 0, 1)), r.s = 0, r.clamp();
      }
      function bnpDivRemTo(m, q, r) {
        var pm = m.abs();
        if (!(pm.t <= 0)) {
          var pt = this.abs();
          if (pt.t < pm.t) {
            q?.fromInt(0), r != null && this.copyTo(r);
            return;
          }
          r == null && (r = nbi());
          var y = nbi(), ts = this.s, ms = m.s, nsh = this.DB - nbits(pm[pm.t - 1]);
          nsh > 0 ? (pm.lShiftTo(nsh, y), pt.lShiftTo(nsh, r)) : (pm.copyTo(y), pt.copyTo(r));
          var ys = y.t, y0 = y[ys - 1];
          if (y0 != 0) {
            var yt = y0 * (1 << this.F1) + (ys > 1 ? y[ys - 2] >> this.F2 : 0), d1 = this.FV / yt, d2 = (1 << this.F1) / yt, e = 1 << this.F2, i = r.t, j = i - ys, t = q ?? nbi();
            for (y.dlShiftTo(j, t), r.compareTo(t) >= 0 && (r[r.t++] = 1, r.subTo(t, r)), BigInteger.ONE.dlShiftTo(ys, t), t.subTo(y, y); y.t < ys; ) y[y.t++] = 0;
            for (; --j >= 0; ) {
              var qd = r[--i] == y0 ? this.DM : Math.floor(r[i] * d1 + (r[i - 1] + e) * d2);
              if ((r[i] += y.am(0, qd, r, j, 0, ys)) < qd)
                for (y.dlShiftTo(j, t), r.subTo(t, r); r[i] < --qd; ) r.subTo(t, r);
            }
            q != null && (r.drShiftTo(ys, q), ts != ms && BigInteger.ZERO.subTo(q, q)), r.t = ys, r.clamp(), nsh > 0 && r.rShiftTo(nsh, r), ts < 0 && BigInteger.ZERO.subTo(r, r);
          }
        }
      }
      function bnMod(a) {
        var r = nbi();
        return this.abs().divRemTo(a, null, r), this.s < 0 && r.compareTo(BigInteger.ZERO) > 0 && a.subTo(r, r), r;
      }
      function Classic(m) {
        this.m = m;
      }
      function cConvert(x) {
        return x.s < 0 || x.compareTo(this.m) >= 0 ? x.mod(this.m) : x;
      }
      function cRevert(x) {
        return x;
      }
      function cReduce(x) {
        x.divRemTo(this.m, null, x);
      }
      function cMulTo(x, y, r) {
        x.multiplyTo(y, r), this.reduce(r);
      }
      function cSqrTo(x, r) {
        x.squareTo(r), this.reduce(r);
      }
      Classic.prototype.convert = cConvert, Classic.prototype.revert = cRevert, Classic.prototype.reduce = cReduce, Classic.prototype.mulTo = cMulTo, Classic.prototype.sqrTo = cSqrTo;
      function bnpInvDigit() {
        if (this.t < 1) return 0;
        var x = this[0];
        if ((x & 1) == 0) return 0;
        var y = x & 3;
        return y = y * (2 - (x & 15) * y) & 15, y = y * (2 - (x & 255) * y) & 255, y = y * (2 - ((x & 65535) * y & 65535)) & 65535, y = y * (2 - x * y % this.DV) % this.DV, y > 0 ? this.DV - y : -y;
      }
      function Montgomery(m) {
        this.m = m, this.mp = m.invDigit(), this.mpl = this.mp & 32767, this.mph = this.mp >> 15, this.um = (1 << m.DB - 15) - 1, this.mt2 = 2 * m.t;
      }
      function montConvert(x) {
        var r = nbi();
        return x.abs().dlShiftTo(this.m.t, r), r.divRemTo(this.m, null, r), x.s < 0 && r.compareTo(BigInteger.ZERO) > 0 && this.m.subTo(r, r), r;
      }
      function montRevert(x) {
        var r = nbi();
        return x.copyTo(r), this.reduce(r), r;
      }
      function montReduce(x) {
        for (; x.t <= this.mt2; )
          x[x.t++] = 0;
        for (var i = 0; i < this.m.t; ++i) {
          var j = x[i] & 32767, u0 = j * this.mpl + ((j * this.mph + (x[i] >> 15) * this.mpl & this.um) << 15) & x.DM;
          for (j = i + this.m.t, x[j] += this.m.am(0, u0, x, i, 0, this.m.t); x[j] >= x.DV; )
            x[j] -= x.DV, x[++j]++;
        }
        x.clamp(), x.drShiftTo(this.m.t, x), x.compareTo(this.m) >= 0 && x.subTo(this.m, x);
      }
      function montSqrTo(x, r) {
        x.squareTo(r), this.reduce(r);
      }
      function montMulTo(x, y, r) {
        x.multiplyTo(y, r), this.reduce(r);
      }
      Montgomery.prototype.convert = montConvert, Montgomery.prototype.revert = montRevert, Montgomery.prototype.reduce = montReduce, Montgomery.prototype.mulTo = montMulTo, Montgomery.prototype.sqrTo = montSqrTo;
      function bnpIsEven() {
        return (this.t > 0 ? this[0] & 1 : this.s) == 0;
      }
      function bnpExp(e, z) {
        if (e > 4294967295 || e < 1) return BigInteger.ONE;
        var r = nbi(), r2 = nbi(), g = z.convert(this), i = nbits(e) - 1;
        for (g.copyTo(r); --i >= 0; )
          if (z.sqrTo(r, r2), (e & 1 << i) > 0) z.mulTo(r2, g, r);
          else {
            var t = r;
            r = r2, r2 = t;
          }
        return z.revert(r);
      }
      function bnModPowInt(e, m) {
        var z;
        return e < 256 || m.isEven() ? z = new Classic(m) : z = new Montgomery(m), this.exp(e, z);
      }
      BigInteger.prototype.copyTo = bnpCopyTo, BigInteger.prototype.fromInt = bnpFromInt, BigInteger.prototype.fromString = bnpFromString, BigInteger.prototype.clamp = bnpClamp, BigInteger.prototype.dlShiftTo = bnpDLShiftTo, BigInteger.prototype.drShiftTo = bnpDRShiftTo, BigInteger.prototype.lShiftTo = bnpLShiftTo, BigInteger.prototype.rShiftTo = bnpRShiftTo, BigInteger.prototype.subTo = bnpSubTo, BigInteger.prototype.multiplyTo = bnpMultiplyTo, BigInteger.prototype.squareTo = bnpSquareTo, BigInteger.prototype.divRemTo = bnpDivRemTo, BigInteger.prototype.invDigit = bnpInvDigit, BigInteger.prototype.isEven = bnpIsEven, BigInteger.prototype.exp = bnpExp, BigInteger.prototype.toString = bnToString, BigInteger.prototype.negate = bnNegate, BigInteger.prototype.abs = bnAbs, BigInteger.prototype.compareTo = bnCompareTo, BigInteger.prototype.bitLength = bnBitLength, BigInteger.prototype.mod = bnMod, BigInteger.prototype.modPowInt = bnModPowInt, BigInteger.ZERO = nbv(0), BigInteger.ONE = nbv(1);
      function bnClone() {
        var r = nbi();
        return this.copyTo(r), r;
      }
      function bnIntValue() {
        if (this.s < 0) {
          if (this.t == 1) return this[0] - this.DV;
          if (this.t == 0) return -1;
        } else {
          if (this.t == 1) return this[0];
          if (this.t == 0) return 0;
        }
        return (this[1] & (1 << 32 - this.DB) - 1) << this.DB | this[0];
      }
      function bnByteValue() {
        return this.t == 0 ? this.s : this[0] << 24 >> 24;
      }
      function bnShortValue() {
        return this.t == 0 ? this.s : this[0] << 16 >> 16;
      }
      function bnpChunkSize(r) {
        return Math.floor(Math.LN2 * this.DB / Math.log(r));
      }
      function bnSigNum() {
        return this.s < 0 ? -1 : this.t <= 0 || this.t == 1 && this[0] <= 0 ? 0 : 1;
      }
      function bnpToRadix(b) {
        if (b == null && (b = 10), this.signum() == 0 || b < 2 || b > 36) return "0";
        var cs = this.chunkSize(b), a = Math.pow(b, cs), d = nbv(a), y = nbi(), z = nbi(), r = "";
        for (this.divRemTo(d, y, z); y.signum() > 0; )
          r = (a + z.intValue()).toString(b).substr(1) + r, y.divRemTo(d, y, z);
        return z.intValue().toString(b) + r;
      }
      function bnpFromRadix(s, b) {
        this.fromInt(0), b == null && (b = 10);
        for (var cs = this.chunkSize(b), d = Math.pow(b, cs), mi = !1, j = 0, w = 0, i = 0; i < s.length; ++i) {
          var x = intAt(s, i);
          if (x < 0) {
            s.charAt(i) == "-" && this.signum() == 0 && (mi = !0);
            continue;
          }
          w = b * w + x, ++j >= cs && (this.dMultiply(d), this.dAddOffset(w, 0), j = 0, w = 0);
        }
        j > 0 && (this.dMultiply(Math.pow(b, j)), this.dAddOffset(w, 0)), mi && BigInteger.ZERO.subTo(this, this);
      }
      function bnpFromNumber(a, b, c) {
        if (typeof b == "number")
          if (a < 2) this.fromInt(1);
          else
            for (this.fromNumber(a, c), this.testBit(a - 1) || this.bitwiseTo(BigInteger.ONE.shiftLeft(a - 1), op_or, this), this.isEven() && this.dAddOffset(1, 0); !this.isProbablePrime(b); )
              this.dAddOffset(2, 0), this.bitLength() > a && this.subTo(BigInteger.ONE.shiftLeft(a - 1), this);
        else {
          var x = new Array(), t = a & 7;
          x.length = (a >> 3) + 1, b.nextBytes(x), t > 0 ? x[0] &= (1 << t) - 1 : x[0] = 0, this.fromString(x, 256);
        }
      }
      function bnToByteArray() {
        var i = this.t, r = new Array();
        r[0] = this.s;
        var p = this.DB - i * this.DB % 8, d, k = 0;
        if (i-- > 0)
          for (p < this.DB && (d = this[i] >> p) != (this.s & this.DM) >> p && (r[k++] = d | this.s << this.DB - p); i >= 0; )
            p < 8 ? (d = (this[i] & (1 << p) - 1) << 8 - p, d |= this[--i] >> (p += this.DB - 8)) : (d = this[i] >> (p -= 8) & 255, p <= 0 && (p += this.DB, --i)), (d & 128) != 0 && (d |= -256), k == 0 && (this.s & 128) != (d & 128) && ++k, (k > 0 || d != this.s) && (r[k++] = d);
        return r;
      }
      function bnEquals(a) {
        return this.compareTo(a) == 0;
      }
      function bnMin(a) {
        return this.compareTo(a) < 0 ? this : a;
      }
      function bnMax(a) {
        return this.compareTo(a) > 0 ? this : a;
      }
      function bnpBitwiseTo(a, op, r) {
        var i, f, m = Math.min(a.t, this.t);
        for (i = 0; i < m; ++i) r[i] = op(this[i], a[i]);
        if (a.t < this.t) {
          for (f = a.s & this.DM, i = m; i < this.t; ++i) r[i] = op(this[i], f);
          r.t = this.t;
        } else {
          for (f = this.s & this.DM, i = m; i < a.t; ++i) r[i] = op(f, a[i]);
          r.t = a.t;
        }
        r.s = op(this.s, a.s), r.clamp();
      }
      function op_and(x, y) {
        return x & y;
      }
      function bnAnd(a) {
        var r = nbi();
        return this.bitwiseTo(a, op_and, r), r;
      }
      function op_or(x, y) {
        return x | y;
      }
      function bnOr(a) {
        var r = nbi();
        return this.bitwiseTo(a, op_or, r), r;
      }
      function op_xor(x, y) {
        return x ^ y;
      }
      function bnXor(a) {
        var r = nbi();
        return this.bitwiseTo(a, op_xor, r), r;
      }
      function op_andnot(x, y) {
        return x & ~y;
      }
      function bnAndNot(a) {
        var r = nbi();
        return this.bitwiseTo(a, op_andnot, r), r;
      }
      function bnNot() {
        for (var r = nbi(), i = 0; i < this.t; ++i) r[i] = this.DM & ~this[i];
        return r.t = this.t, r.s = ~this.s, r;
      }
      function bnShiftLeft(n) {
        var r = nbi();
        return n < 0 ? this.rShiftTo(-n, r) : this.lShiftTo(n, r), r;
      }
      function bnShiftRight(n) {
        var r = nbi();
        return n < 0 ? this.lShiftTo(-n, r) : this.rShiftTo(n, r), r;
      }
      function lbit(x) {
        if (x == 0) return -1;
        var r = 0;
        return (x & 65535) == 0 && (x >>= 16, r += 16), (x & 255) == 0 && (x >>= 8, r += 8), (x & 15) == 0 && (x >>= 4, r += 4), (x & 3) == 0 && (x >>= 2, r += 2), (x & 1) == 0 && ++r, r;
      }
      function bnGetLowestSetBit() {
        for (var i = 0; i < this.t; ++i)
          if (this[i] != 0) return i * this.DB + lbit(this[i]);
        return this.s < 0 ? this.t * this.DB : -1;
      }
      function cbit(x) {
        for (var r = 0; x != 0; )
          x &= x - 1, ++r;
        return r;
      }
      function bnBitCount() {
        for (var r = 0, x = this.s & this.DM, i = 0; i < this.t; ++i) r += cbit(this[i] ^ x);
        return r;
      }
      function bnTestBit(n) {
        var j = Math.floor(n / this.DB);
        return j >= this.t ? this.s != 0 : (this[j] & 1 << n % this.DB) != 0;
      }
      function bnpChangeBit(n, op) {
        var r = BigInteger.ONE.shiftLeft(n);
        return this.bitwiseTo(r, op, r), r;
      }
      function bnSetBit(n) {
        return this.changeBit(n, op_or);
      }
      function bnClearBit(n) {
        return this.changeBit(n, op_andnot);
      }
      function bnFlipBit(n) {
        return this.changeBit(n, op_xor);
      }
      function bnpAddTo(a, r) {
        for (var i = 0, c = 0, m = Math.min(a.t, this.t); i < m; )
          c += this[i] + a[i], r[i++] = c & this.DM, c >>= this.DB;
        if (a.t < this.t) {
          for (c += a.s; i < this.t; )
            c += this[i], r[i++] = c & this.DM, c >>= this.DB;
          c += this.s;
        } else {
          for (c += this.s; i < a.t; )
            c += a[i], r[i++] = c & this.DM, c >>= this.DB;
          c += a.s;
        }
        r.s = c < 0 ? -1 : 0, c > 0 ? r[i++] = c : c < -1 && (r[i++] = this.DV + c), r.t = i, r.clamp();
      }
      function bnAdd(a) {
        var r = nbi();
        return this.addTo(a, r), r;
      }
      function bnSubtract(a) {
        var r = nbi();
        return this.subTo(a, r), r;
      }
      function bnMultiply(a) {
        var r = nbi();
        return this.multiplyTo(a, r), r;
      }
      function bnSquare() {
        var r = nbi();
        return this.squareTo(r), r;
      }
      function bnDivide(a) {
        var r = nbi();
        return this.divRemTo(a, r, null), r;
      }
      function bnRemainder(a) {
        var r = nbi();
        return this.divRemTo(a, null, r), r;
      }
      function bnDivideAndRemainder(a) {
        var q = nbi(), r = nbi();
        return this.divRemTo(a, q, r), new Array(q, r);
      }
      function bnpDMultiply(n) {
        this[this.t] = this.am(0, n - 1, this, 0, 0, this.t), ++this.t, this.clamp();
      }
      function bnpDAddOffset(n, w) {
        if (n != 0) {
          for (; this.t <= w; ) this[this.t++] = 0;
          for (this[w] += n; this[w] >= this.DV; )
            this[w] -= this.DV, ++w >= this.t && (this[this.t++] = 0), ++this[w];
        }
      }
      function NullExp() {
      }
      function nNop(x) {
        return x;
      }
      function nMulTo(x, y, r) {
        x.multiplyTo(y, r);
      }
      function nSqrTo(x, r) {
        x.squareTo(r);
      }
      NullExp.prototype.convert = nNop, NullExp.prototype.revert = nNop, NullExp.prototype.mulTo = nMulTo, NullExp.prototype.sqrTo = nSqrTo;
      function bnPow(e) {
        return this.exp(e, new NullExp());
      }
      function bnpMultiplyLowerTo(a, n, r) {
        var i = Math.min(this.t + a.t, n);
        for (r.s = 0, r.t = i; i > 0; ) r[--i] = 0;
        var j;
        for (j = r.t - this.t; i < j; ++i) r[i + this.t] = this.am(0, a[i], r, i, 0, this.t);
        for (j = Math.min(a.t, n); i < j; ++i) this.am(0, a[i], r, i, 0, n - i);
        r.clamp();
      }
      function bnpMultiplyUpperTo(a, n, r) {
        --n;
        var i = r.t = this.t + a.t - n;
        for (r.s = 0; --i >= 0; ) r[i] = 0;
        for (i = Math.max(n - this.t, 0); i < a.t; ++i)
          r[this.t + i - n] = this.am(n - i, a[i], r, 0, 0, this.t + i - n);
        r.clamp(), r.drShiftTo(1, r);
      }
      function Barrett(m) {
        this.r2 = nbi(), this.q3 = nbi(), BigInteger.ONE.dlShiftTo(2 * m.t, this.r2), this.mu = this.r2.divide(m), this.m = m;
      }
      function barrettConvert(x) {
        if (x.s < 0 || x.t > 2 * this.m.t) return x.mod(this.m);
        if (x.compareTo(this.m) < 0) return x;
        var r = nbi();
        return x.copyTo(r), this.reduce(r), r;
      }
      function barrettRevert(x) {
        return x;
      }
      function barrettReduce(x) {
        for (x.drShiftTo(this.m.t - 1, this.r2), x.t > this.m.t + 1 && (x.t = this.m.t + 1, x.clamp()), this.mu.multiplyUpperTo(this.r2, this.m.t + 1, this.q3), this.m.multiplyLowerTo(this.q3, this.m.t + 1, this.r2); x.compareTo(this.r2) < 0; ) x.dAddOffset(1, this.m.t + 1);
        for (x.subTo(this.r2, x); x.compareTo(this.m) >= 0; ) x.subTo(this.m, x);
      }
      function barrettSqrTo(x, r) {
        x.squareTo(r), this.reduce(r);
      }
      function barrettMulTo(x, y, r) {
        x.multiplyTo(y, r), this.reduce(r);
      }
      Barrett.prototype.convert = barrettConvert, Barrett.prototype.revert = barrettRevert, Barrett.prototype.reduce = barrettReduce, Barrett.prototype.mulTo = barrettMulTo, Barrett.prototype.sqrTo = barrettSqrTo;
      function bnModPow(e, m) {
        var i = e.bitLength(), k, r = nbv(1), z;
        if (i <= 0) return r;
        i < 18 ? k = 1 : i < 48 ? k = 3 : i < 144 ? k = 4 : i < 768 ? k = 5 : k = 6, i < 8 ? z = new Classic(m) : m.isEven() ? z = new Barrett(m) : z = new Montgomery(m);
        var g = new Array(), n = 3, k1 = k - 1, km = (1 << k) - 1;
        if (g[1] = z.convert(this), k > 1) {
          var g2 = nbi();
          for (z.sqrTo(g[1], g2); n <= km; )
            g[n] = nbi(), z.mulTo(g2, g[n - 2], g[n]), n += 2;
        }
        var j = e.t - 1, w, is1 = !0, r2 = nbi(), t;
        for (i = nbits(e[j]) - 1; j >= 0; ) {
          for (i >= k1 ? w = e[j] >> i - k1 & km : (w = (e[j] & (1 << i + 1) - 1) << k1 - i, j > 0 && (w |= e[j - 1] >> this.DB + i - k1)), n = k; (w & 1) == 0; )
            w >>= 1, --n;
          if ((i -= n) < 0 && (i += this.DB, --j), is1)
            g[w].copyTo(r), is1 = !1;
          else {
            for (; n > 1; )
              z.sqrTo(r, r2), z.sqrTo(r2, r), n -= 2;
            n > 0 ? z.sqrTo(r, r2) : (t = r, r = r2, r2 = t), z.mulTo(r2, g[w], r);
          }
          for (; j >= 0 && (e[j] & 1 << i) == 0; )
            z.sqrTo(r, r2), t = r, r = r2, r2 = t, --i < 0 && (i = this.DB - 1, --j);
        }
        return z.revert(r);
      }
      function bnGCD(a) {
        var x = this.s < 0 ? this.negate() : this.clone(), y = a.s < 0 ? a.negate() : a.clone();
        if (x.compareTo(y) < 0) {
          var t = x;
          x = y, y = t;
        }
        var i = x.getLowestSetBit(), g = y.getLowestSetBit();
        if (g < 0) return x;
        for (i < g && (g = i), g > 0 && (x.rShiftTo(g, x), y.rShiftTo(g, y)); x.signum() > 0; )
          (i = x.getLowestSetBit()) > 0 && x.rShiftTo(i, x), (i = y.getLowestSetBit()) > 0 && y.rShiftTo(i, y), x.compareTo(y) >= 0 ? (x.subTo(y, x), x.rShiftTo(1, x)) : (y.subTo(x, y), y.rShiftTo(1, y));
        return g > 0 && y.lShiftTo(g, y), y;
      }
      function bnpModInt(n) {
        if (n <= 0) return 0;
        var d = this.DV % n, r = this.s < 0 ? n - 1 : 0;
        if (this.t > 0)
          if (d == 0) r = this[0] % n;
          else
            for (var i = this.t - 1; i >= 0; --i) r = (d * r + this[i]) % n;
        return r;
      }
      function bnModInverse(m) {
        var ac = m.isEven();
        if (this.isEven() && ac || m.signum() == 0) return BigInteger.ZERO;
        for (var u = m.clone(), v = this.clone(), a = nbv(1), b = nbv(0), c = nbv(0), d = nbv(1); u.signum() != 0; ) {
          for (; u.isEven(); )
            u.rShiftTo(1, u), ac ? ((!a.isEven() || !b.isEven()) && (a.addTo(this, a), b.subTo(m, b)), a.rShiftTo(1, a)) : b.isEven() || b.subTo(m, b), b.rShiftTo(1, b);
          for (; v.isEven(); )
            v.rShiftTo(1, v), ac ? ((!c.isEven() || !d.isEven()) && (c.addTo(this, c), d.subTo(m, d)), c.rShiftTo(1, c)) : d.isEven() || d.subTo(m, d), d.rShiftTo(1, d);
          u.compareTo(v) >= 0 ? (u.subTo(v, u), ac && a.subTo(c, a), b.subTo(d, b)) : (v.subTo(u, v), ac && c.subTo(a, c), d.subTo(b, d));
        }
        if (v.compareTo(BigInteger.ONE) != 0) return BigInteger.ZERO;
        if (d.compareTo(m) >= 0) return d.subtract(m);
        if (d.signum() < 0) d.addTo(m, d);
        else return d;
        return d.signum() < 0 ? d.add(m) : d;
      }
      var lowprimes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997], lplim = (1 << 26) / lowprimes[lowprimes.length - 1];
      function bnIsProbablePrime(t) {
        var i, x = this.abs();
        if (x.t == 1 && x[0] <= lowprimes[lowprimes.length - 1]) {
          for (i = 0; i < lowprimes.length; ++i)
            if (x[0] == lowprimes[i]) return !0;
          return !1;
        }
        if (x.isEven()) return !1;
        for (i = 1; i < lowprimes.length; ) {
          for (var m = lowprimes[i], j = i + 1; j < lowprimes.length && m < lplim; ) m *= lowprimes[j++];
          for (m = x.modInt(m); i < j; )
            if (m % lowprimes[i++] == 0) return !1;
        }
        return x.millerRabin(t);
      }
      function bnpMillerRabin(t) {
        var n1 = this.subtract(BigInteger.ONE), k = n1.getLowestSetBit();
        if (k <= 0) return !1;
        var r = n1.shiftRight(k);
        t = t + 1 >> 1, t > lowprimes.length && (t = lowprimes.length);
        for (var a = nbi(), i = 0; i < t; ++i) {
          a.fromInt(lowprimes[Math.floor(Math.random() * lowprimes.length)]);
          var y = a.modPow(r, this);
          if (y.compareTo(BigInteger.ONE) != 0 && y.compareTo(n1) != 0) {
            for (var j = 1; j++ < k && y.compareTo(n1) != 0; )
              if (y = y.modPowInt(2, this), y.compareTo(BigInteger.ONE) == 0) return !1;
            if (y.compareTo(n1) != 0) return !1;
          }
        }
        return !0;
      }
      BigInteger.prototype.chunkSize = bnpChunkSize, BigInteger.prototype.toRadix = bnpToRadix, BigInteger.prototype.fromRadix = bnpFromRadix, BigInteger.prototype.fromNumber = bnpFromNumber, BigInteger.prototype.bitwiseTo = bnpBitwiseTo, BigInteger.prototype.changeBit = bnpChangeBit, BigInteger.prototype.addTo = bnpAddTo, BigInteger.prototype.dMultiply = bnpDMultiply, BigInteger.prototype.dAddOffset = bnpDAddOffset, BigInteger.prototype.multiplyLowerTo = bnpMultiplyLowerTo, BigInteger.prototype.multiplyUpperTo = bnpMultiplyUpperTo, BigInteger.prototype.modInt = bnpModInt, BigInteger.prototype.millerRabin = bnpMillerRabin, BigInteger.prototype.clone = bnClone, BigInteger.prototype.intValue = bnIntValue, BigInteger.prototype.byteValue = bnByteValue, BigInteger.prototype.shortValue = bnShortValue, BigInteger.prototype.signum = bnSigNum, BigInteger.prototype.toByteArray = bnToByteArray, BigInteger.prototype.equals = bnEquals, BigInteger.prototype.min = bnMin, BigInteger.prototype.max = bnMax, BigInteger.prototype.and = bnAnd, BigInteger.prototype.or = bnOr, BigInteger.prototype.xor = bnXor, BigInteger.prototype.andNot = bnAndNot, BigInteger.prototype.not = bnNot, BigInteger.prototype.shiftLeft = bnShiftLeft, BigInteger.prototype.shiftRight = bnShiftRight, BigInteger.prototype.getLowestSetBit = bnGetLowestSetBit, BigInteger.prototype.bitCount = bnBitCount, BigInteger.prototype.testBit = bnTestBit, BigInteger.prototype.setBit = bnSetBit, BigInteger.prototype.clearBit = bnClearBit, BigInteger.prototype.flipBit = bnFlipBit, BigInteger.prototype.add = bnAdd, BigInteger.prototype.subtract = bnSubtract, BigInteger.prototype.multiply = bnMultiply, BigInteger.prototype.divide = bnDivide, BigInteger.prototype.remainder = bnRemainder, BigInteger.prototype.divideAndRemainder = bnDivideAndRemainder, BigInteger.prototype.modPow = bnModPow, BigInteger.prototype.modInverse = bnModInverse, BigInteger.prototype.pow = bnPow, BigInteger.prototype.gcd = bnGCD, BigInteger.prototype.isProbablePrime = bnIsProbablePrime, BigInteger.prototype.square = bnSquare;
      var Int128 = BigInteger;
      Int128.prototype.IsNegative = function() {
        return this.compareTo(Int128.ZERO) == -1;
      }, Int128.op_Equality = function(val1, val2) {
        return val1.compareTo(val2) == 0;
      }, Int128.op_Inequality = function(val1, val2) {
        return val1.compareTo(val2) != 0;
      }, Int128.op_GreaterThan = function(val1, val2) {
        return val1.compareTo(val2) > 0;
      }, Int128.op_LessThan = function(val1, val2) {
        return val1.compareTo(val2) < 0;
      }, Int128.op_Addition = function(lhs, rhs) {
        return new Int128(lhs, void 0, void 0).add(new Int128(rhs, void 0, void 0));
      }, Int128.op_Subtraction = function(lhs, rhs) {
        return new Int128(lhs, void 0, void 0).subtract(new Int128(rhs, void 0, void 0));
      }, Int128.Int128Mul = function(lhs, rhs) {
        return new Int128(lhs, void 0, void 0).multiply(new Int128(rhs, void 0, void 0));
      }, Int128.op_Division = function(lhs, rhs) {
        return lhs.divide(rhs);
      }, Int128.prototype.ToDouble = function() {
        return parseFloat(this.toString());
      };
      var Inherit = function(ce, ce2) {
        var p;
        if (typeof Object.getOwnPropertyNames > "u") {
          for (p in ce2.prototype)
            (typeof ce.prototype[p] > "u" || ce.prototype[p] === Object.prototype[p]) && (ce.prototype[p] = ce2.prototype[p]);
          for (p in ce2)
            typeof ce[p] > "u" && (ce[p] = ce2[p]);
          ce.$baseCtor = ce2;
        } else {
          for (var props = Object.getOwnPropertyNames(ce2.prototype), i = 0; i < props.length; i++)
            typeof Object.getOwnPropertyDescriptor(ce.prototype, props[i]) > "u" && Object.defineProperty(ce.prototype, props[i], Object.getOwnPropertyDescriptor(ce2.prototype, props[i]));
          for (p in ce2)
            typeof ce[p] > "u" && (ce[p] = ce2[p]);
          ce.$baseCtor = ce2;
        }
      };
      ClipperLib.Path = function() {
        return [];
      }, ClipperLib.Path.prototype.push = Array.prototype.push, ClipperLib.Paths = function() {
        return [];
      }, ClipperLib.Paths.prototype.push = Array.prototype.push, ClipperLib.DoublePoint = function() {
        var a = arguments;
        this.X = 0, this.Y = 0, a.length === 1 ? (this.X = a[0].X, this.Y = a[0].Y) : a.length === 2 && (this.X = a[0], this.Y = a[1]);
      }, ClipperLib.DoublePoint0 = function() {
        this.X = 0, this.Y = 0;
      }, ClipperLib.DoublePoint0.prototype = ClipperLib.DoublePoint.prototype, ClipperLib.DoublePoint1 = function(dp) {
        this.X = dp.X, this.Y = dp.Y;
      }, ClipperLib.DoublePoint1.prototype = ClipperLib.DoublePoint.prototype, ClipperLib.DoublePoint2 = function(x, y) {
        this.X = x, this.Y = y;
      }, ClipperLib.DoublePoint2.prototype = ClipperLib.DoublePoint.prototype, ClipperLib.PolyNode = function() {
        this.m_Parent = null, this.m_polygon = new ClipperLib.Path(), this.m_Index = 0, this.m_jointype = 0, this.m_endtype = 0, this.m_Childs = [], this.IsOpen = !1;
      }, ClipperLib.PolyNode.prototype.IsHoleNode = function() {
        for (var result = !0, node = this.m_Parent; node !== null; )
          result = !result, node = node.m_Parent;
        return result;
      }, ClipperLib.PolyNode.prototype.ChildCount = function() {
        return this.m_Childs.length;
      }, ClipperLib.PolyNode.prototype.Contour = function() {
        return this.m_polygon;
      }, ClipperLib.PolyNode.prototype.AddChild = function(Child) {
        var cnt = this.m_Childs.length;
        this.m_Childs.push(Child), Child.m_Parent = this, Child.m_Index = cnt;
      }, ClipperLib.PolyNode.prototype.GetNext = function() {
        return this.m_Childs.length > 0 ? this.m_Childs[0] : this.GetNextSiblingUp();
      }, ClipperLib.PolyNode.prototype.GetNextSiblingUp = function() {
        return this.m_Parent === null ? null : this.m_Index === this.m_Parent.m_Childs.length - 1 ? this.m_Parent.GetNextSiblingUp() : this.m_Parent.m_Childs[this.m_Index + 1];
      }, ClipperLib.PolyNode.prototype.Childs = function() {
        return this.m_Childs;
      }, ClipperLib.PolyNode.prototype.Parent = function() {
        return this.m_Parent;
      }, ClipperLib.PolyNode.prototype.IsHole = function() {
        return this.IsHoleNode();
      }, ClipperLib.PolyTree = function() {
        this.m_AllPolys = [], ClipperLib.PolyNode.call(this);
      }, ClipperLib.PolyTree.prototype.Clear = function() {
        for (var i = 0, ilen = this.m_AllPolys.length; i < ilen; i++)
          this.m_AllPolys[i] = null;
        this.m_AllPolys.length = 0, this.m_Childs.length = 0;
      }, ClipperLib.PolyTree.prototype.GetFirst = function() {
        return this.m_Childs.length > 0 ? this.m_Childs[0] : null;
      }, ClipperLib.PolyTree.prototype.Total = function() {
        var result = this.m_AllPolys.length;
        return result > 0 && this.m_Childs[0] !== this.m_AllPolys[0] && result--, result;
      }, Inherit(ClipperLib.PolyTree, ClipperLib.PolyNode), ClipperLib.Math_Abs_Int64 = ClipperLib.Math_Abs_Int32 = ClipperLib.Math_Abs_Double = function(a) {
        return Math.abs(a);
      }, ClipperLib.Math_Max_Int32_Int32 = function(a, b) {
        return Math.max(a, b);
      }, browser.msie || browser.opera || browser.safari ? ClipperLib.Cast_Int32 = function(a) {
        return a | 0;
      } : ClipperLib.Cast_Int32 = function(a) {
        return ~~a;
      }, typeof Number.toInteger > "u" && (Number.toInteger = null), browser.chrome ? ClipperLib.Cast_Int64 = function(a) {
        return a < -2147483648 || a > 2147483647 ? a < 0 ? Math.ceil(a) : Math.floor(a) : ~~a;
      } : browser.firefox && typeof Number.toInteger == "function" ? ClipperLib.Cast_Int64 = function(a) {
        return Number.toInteger(a);
      } : browser.msie7 || browser.msie8 ? ClipperLib.Cast_Int64 = function(a) {
        return parseInt(a, 10);
      } : browser.msie ? ClipperLib.Cast_Int64 = function(a) {
        return a < -2147483648 || a > 2147483647 ? a < 0 ? Math.ceil(a) : Math.floor(a) : a | 0;
      } : ClipperLib.Cast_Int64 = function(a) {
        return a < 0 ? Math.ceil(a) : Math.floor(a);
      }, ClipperLib.Clear = function(a) {
        a.length = 0;
      }, ClipperLib.PI = 3.141592653589793, ClipperLib.PI2 = 2 * 3.141592653589793, ClipperLib.IntPoint = function() {
        var a = arguments, alen = a.length;
        if (this.X = 0, this.Y = 0, ClipperLib.use_xyz)
          if (this.Z = 0, alen === 3)
            this.X = a[0], this.Y = a[1], this.Z = a[2];
          else if (alen === 2)
            this.X = a[0], this.Y = a[1], this.Z = 0;
          else if (alen === 1)
            if (a[0] instanceof ClipperLib.DoublePoint) {
              var dp = a[0];
              this.X = ClipperLib.Clipper.Round(dp.X), this.Y = ClipperLib.Clipper.Round(dp.Y), this.Z = 0;
            } else {
              var pt = a[0];
              typeof pt.Z > "u" && (pt.Z = 0), this.X = pt.X, this.Y = pt.Y, this.Z = pt.Z;
            }
          else
            this.X = 0, this.Y = 0, this.Z = 0;
        else if (alen === 2)
          this.X = a[0], this.Y = a[1];
        else if (alen === 1)
          if (a[0] instanceof ClipperLib.DoublePoint) {
            var dp = a[0];
            this.X = ClipperLib.Clipper.Round(dp.X), this.Y = ClipperLib.Clipper.Round(dp.Y);
          } else {
            var pt = a[0];
            this.X = pt.X, this.Y = pt.Y;
          }
        else
          this.X = 0, this.Y = 0;
      }, ClipperLib.IntPoint.op_Equality = function(a, b) {
        return a.X === b.X && a.Y === b.Y;
      }, ClipperLib.IntPoint.op_Inequality = function(a, b) {
        return a.X !== b.X || a.Y !== b.Y;
      }, ClipperLib.IntPoint0 = function() {
        this.X = 0, this.Y = 0, ClipperLib.use_xyz && (this.Z = 0);
      }, ClipperLib.IntPoint0.prototype = ClipperLib.IntPoint.prototype, ClipperLib.IntPoint1 = function(pt) {
        this.X = pt.X, this.Y = pt.Y, ClipperLib.use_xyz && (typeof pt.Z > "u" ? this.Z = 0 : this.Z = pt.Z);
      }, ClipperLib.IntPoint1.prototype = ClipperLib.IntPoint.prototype, ClipperLib.IntPoint1dp = function(dp) {
        this.X = ClipperLib.Clipper.Round(dp.X), this.Y = ClipperLib.Clipper.Round(dp.Y), ClipperLib.use_xyz && (this.Z = 0);
      }, ClipperLib.IntPoint1dp.prototype = ClipperLib.IntPoint.prototype, ClipperLib.IntPoint2 = function(x, y, z) {
        this.X = x, this.Y = y, ClipperLib.use_xyz && (typeof z > "u" ? this.Z = 0 : this.Z = z);
      }, ClipperLib.IntPoint2.prototype = ClipperLib.IntPoint.prototype, ClipperLib.IntRect = function() {
        var a = arguments, alen = a.length;
        if (alen === 4)
          this.left = a[0], this.top = a[1], this.right = a[2], this.bottom = a[3];
        else if (alen === 1) {
          var ir = a[0];
          this.left = ir.left, this.top = ir.top, this.right = ir.right, this.bottom = ir.bottom;
        } else
          this.left = 0, this.top = 0, this.right = 0, this.bottom = 0;
      }, ClipperLib.IntRect0 = function() {
        this.left = 0, this.top = 0, this.right = 0, this.bottom = 0;
      }, ClipperLib.IntRect0.prototype = ClipperLib.IntRect.prototype, ClipperLib.IntRect1 = function(ir) {
        this.left = ir.left, this.top = ir.top, this.right = ir.right, this.bottom = ir.bottom;
      }, ClipperLib.IntRect1.prototype = ClipperLib.IntRect.prototype, ClipperLib.IntRect4 = function(l, t, r, b) {
        this.left = l, this.top = t, this.right = r, this.bottom = b;
      }, ClipperLib.IntRect4.prototype = ClipperLib.IntRect.prototype, ClipperLib.ClipType = {
        ctIntersection: 0,
        ctUnion: 1,
        ctDifference: 2,
        ctXor: 3
      }, ClipperLib.PolyType = {
        ptSubject: 0,
        ptClip: 1
      }, ClipperLib.PolyFillType = {
        pftEvenOdd: 0,
        pftNonZero: 1,
        pftPositive: 2,
        pftNegative: 3
      }, ClipperLib.JoinType = {
        jtSquare: 0,
        jtRound: 1,
        jtMiter: 2
      }, ClipperLib.EndType = {
        etOpenSquare: 0,
        etOpenRound: 1,
        etOpenButt: 2,
        etClosedLine: 3,
        etClosedPolygon: 4
      }, ClipperLib.EdgeSide = {
        esLeft: 0,
        esRight: 1
      }, ClipperLib.Direction = {
        dRightToLeft: 0,
        dLeftToRight: 1
      }, ClipperLib.TEdge = function() {
        this.Bot = new ClipperLib.IntPoint0(), this.Curr = new ClipperLib.IntPoint0(), this.Top = new ClipperLib.IntPoint0(), this.Delta = new ClipperLib.IntPoint0(), this.Dx = 0, this.PolyTyp = ClipperLib.PolyType.ptSubject, this.Side = ClipperLib.EdgeSide.esLeft, this.WindDelta = 0, this.WindCnt = 0, this.WindCnt2 = 0, this.OutIdx = 0, this.Next = null, this.Prev = null, this.NextInLML = null, this.NextInAEL = null, this.PrevInAEL = null, this.NextInSEL = null, this.PrevInSEL = null;
      }, ClipperLib.IntersectNode = function() {
        this.Edge1 = null, this.Edge2 = null, this.Pt = new ClipperLib.IntPoint0();
      }, ClipperLib.MyIntersectNodeSort = function() {
      }, ClipperLib.MyIntersectNodeSort.Compare = function(node1, node2) {
        var i = node2.Pt.Y - node1.Pt.Y;
        return i > 0 ? 1 : i < 0 ? -1 : 0;
      }, ClipperLib.LocalMinima = function() {
        this.Y = 0, this.LeftBound = null, this.RightBound = null, this.Next = null;
      }, ClipperLib.Scanbeam = function() {
        this.Y = 0, this.Next = null;
      }, ClipperLib.Maxima = function() {
        this.X = 0, this.Next = null, this.Prev = null;
      }, ClipperLib.OutRec = function() {
        this.Idx = 0, this.IsHole = !1, this.IsOpen = !1, this.FirstLeft = null, this.Pts = null, this.BottomPt = null, this.PolyNode = null;
      }, ClipperLib.OutPt = function() {
        this.Idx = 0, this.Pt = new ClipperLib.IntPoint0(), this.Next = null, this.Prev = null;
      }, ClipperLib.Join = function() {
        this.OutPt1 = null, this.OutPt2 = null, this.OffPt = new ClipperLib.IntPoint0();
      }, ClipperLib.ClipperBase = function() {
        this.m_MinimaList = null, this.m_CurrentLM = null, this.m_edges = new Array(), this.m_UseFullRange = !1, this.m_HasOpenPaths = !1, this.PreserveCollinear = !1, this.m_Scanbeam = null, this.m_PolyOuts = null, this.m_ActiveEdges = null;
      }, ClipperLib.ClipperBase.horizontal = -9007199254740992, ClipperLib.ClipperBase.Skip = -2, ClipperLib.ClipperBase.Unassigned = -1, ClipperLib.ClipperBase.tolerance = 1e-20, ClipperLib.ClipperBase.loRange = 47453132, ClipperLib.ClipperBase.hiRange = 4503599627370495, ClipperLib.ClipperBase.near_zero = function(val) {
        return val > -ClipperLib.ClipperBase.tolerance && val < ClipperLib.ClipperBase.tolerance;
      }, ClipperLib.ClipperBase.IsHorizontal = function(e) {
        return e.Delta.Y === 0;
      }, ClipperLib.ClipperBase.prototype.PointIsVertex = function(pt, pp) {
        var pp2 = pp;
        do {
          if (ClipperLib.IntPoint.op_Equality(pp2.Pt, pt))
            return !0;
          pp2 = pp2.Next;
        } while (pp2 !== pp);
        return !1;
      }, ClipperLib.ClipperBase.prototype.PointOnLineSegment = function(pt, linePt1, linePt2, UseFullRange) {
        return UseFullRange ? pt.X === linePt1.X && pt.Y === linePt1.Y || pt.X === linePt2.X && pt.Y === linePt2.Y || pt.X > linePt1.X == pt.X < linePt2.X && pt.Y > linePt1.Y == pt.Y < linePt2.Y && Int128.op_Equality(
          Int128.Int128Mul(pt.X - linePt1.X, linePt2.Y - linePt1.Y),
          Int128.Int128Mul(linePt2.X - linePt1.X, pt.Y - linePt1.Y)
        ) : pt.X === linePt1.X && pt.Y === linePt1.Y || pt.X === linePt2.X && pt.Y === linePt2.Y || pt.X > linePt1.X == pt.X < linePt2.X && pt.Y > linePt1.Y == pt.Y < linePt2.Y && (pt.X - linePt1.X) * (linePt2.Y - linePt1.Y) === (linePt2.X - linePt1.X) * (pt.Y - linePt1.Y);
      }, ClipperLib.ClipperBase.prototype.PointOnPolygon = function(pt, pp, UseFullRange) {
        for (var pp2 = pp; ; ) {
          if (this.PointOnLineSegment(pt, pp2.Pt, pp2.Next.Pt, UseFullRange))
            return !0;
          if (pp2 = pp2.Next, pp2 === pp)
            break;
        }
        return !1;
      }, ClipperLib.ClipperBase.prototype.SlopesEqual = ClipperLib.ClipperBase.SlopesEqual = function() {
        var a = arguments, alen = a.length, e1, e2, pt1, pt2, pt3, pt4, UseFullRange;
        return alen === 3 ? (e1 = a[0], e2 = a[1], UseFullRange = a[2], UseFullRange ? Int128.op_Equality(Int128.Int128Mul(e1.Delta.Y, e2.Delta.X), Int128.Int128Mul(e1.Delta.X, e2.Delta.Y)) : ClipperLib.Cast_Int64(e1.Delta.Y * e2.Delta.X) === ClipperLib.Cast_Int64(e1.Delta.X * e2.Delta.Y)) : alen === 4 ? (pt1 = a[0], pt2 = a[1], pt3 = a[2], UseFullRange = a[3], UseFullRange ? Int128.op_Equality(Int128.Int128Mul(pt1.Y - pt2.Y, pt2.X - pt3.X), Int128.Int128Mul(pt1.X - pt2.X, pt2.Y - pt3.Y)) : ClipperLib.Cast_Int64((pt1.Y - pt2.Y) * (pt2.X - pt3.X)) - ClipperLib.Cast_Int64((pt1.X - pt2.X) * (pt2.Y - pt3.Y)) === 0) : (pt1 = a[0], pt2 = a[1], pt3 = a[2], pt4 = a[3], UseFullRange = a[4], UseFullRange ? Int128.op_Equality(Int128.Int128Mul(pt1.Y - pt2.Y, pt3.X - pt4.X), Int128.Int128Mul(pt1.X - pt2.X, pt3.Y - pt4.Y)) : ClipperLib.Cast_Int64((pt1.Y - pt2.Y) * (pt3.X - pt4.X)) - ClipperLib.Cast_Int64((pt1.X - pt2.X) * (pt3.Y - pt4.Y)) === 0);
      }, ClipperLib.ClipperBase.SlopesEqual3 = function(e1, e2, UseFullRange) {
        return UseFullRange ? Int128.op_Equality(Int128.Int128Mul(e1.Delta.Y, e2.Delta.X), Int128.Int128Mul(e1.Delta.X, e2.Delta.Y)) : ClipperLib.Cast_Int64(e1.Delta.Y * e2.Delta.X) === ClipperLib.Cast_Int64(e1.Delta.X * e2.Delta.Y);
      }, ClipperLib.ClipperBase.SlopesEqual4 = function(pt1, pt2, pt3, UseFullRange) {
        return UseFullRange ? Int128.op_Equality(Int128.Int128Mul(pt1.Y - pt2.Y, pt2.X - pt3.X), Int128.Int128Mul(pt1.X - pt2.X, pt2.Y - pt3.Y)) : ClipperLib.Cast_Int64((pt1.Y - pt2.Y) * (pt2.X - pt3.X)) - ClipperLib.Cast_Int64((pt1.X - pt2.X) * (pt2.Y - pt3.Y)) === 0;
      }, ClipperLib.ClipperBase.SlopesEqual5 = function(pt1, pt2, pt3, pt4, UseFullRange) {
        return UseFullRange ? Int128.op_Equality(Int128.Int128Mul(pt1.Y - pt2.Y, pt3.X - pt4.X), Int128.Int128Mul(pt1.X - pt2.X, pt3.Y - pt4.Y)) : ClipperLib.Cast_Int64((pt1.Y - pt2.Y) * (pt3.X - pt4.X)) - ClipperLib.Cast_Int64((pt1.X - pt2.X) * (pt3.Y - pt4.Y)) === 0;
      }, ClipperLib.ClipperBase.prototype.Clear = function() {
        this.DisposeLocalMinimaList();
        for (var i = 0, ilen = this.m_edges.length; i < ilen; ++i) {
          for (var j = 0, jlen = this.m_edges[i].length; j < jlen; ++j)
            this.m_edges[i][j] = null;
          ClipperLib.Clear(this.m_edges[i]);
        }
        ClipperLib.Clear(this.m_edges), this.m_UseFullRange = !1, this.m_HasOpenPaths = !1;
      }, ClipperLib.ClipperBase.prototype.DisposeLocalMinimaList = function() {
        for (; this.m_MinimaList !== null; ) {
          var tmpLm = this.m_MinimaList.Next;
          this.m_MinimaList = null, this.m_MinimaList = tmpLm;
        }
        this.m_CurrentLM = null;
      }, ClipperLib.ClipperBase.prototype.RangeTest = function(Pt, useFullRange) {
        useFullRange.Value ? (Pt.X > ClipperLib.ClipperBase.hiRange || Pt.Y > ClipperLib.ClipperBase.hiRange || -Pt.X > ClipperLib.ClipperBase.hiRange || -Pt.Y > ClipperLib.ClipperBase.hiRange) && ClipperLib.Error("Coordinate outside allowed range in RangeTest().") : (Pt.X > ClipperLib.ClipperBase.loRange || Pt.Y > ClipperLib.ClipperBase.loRange || -Pt.X > ClipperLib.ClipperBase.loRange || -Pt.Y > ClipperLib.ClipperBase.loRange) && (useFullRange.Value = !0, this.RangeTest(Pt, useFullRange));
      }, ClipperLib.ClipperBase.prototype.InitEdge = function(e, eNext, ePrev, pt) {
        e.Next = eNext, e.Prev = ePrev, e.Curr.X = pt.X, e.Curr.Y = pt.Y, ClipperLib.use_xyz && (e.Curr.Z = pt.Z), e.OutIdx = -1;
      }, ClipperLib.ClipperBase.prototype.InitEdge2 = function(e, polyType) {
        e.Curr.Y >= e.Next.Curr.Y ? (e.Bot.X = e.Curr.X, e.Bot.Y = e.Curr.Y, ClipperLib.use_xyz && (e.Bot.Z = e.Curr.Z), e.Top.X = e.Next.Curr.X, e.Top.Y = e.Next.Curr.Y, ClipperLib.use_xyz && (e.Top.Z = e.Next.Curr.Z)) : (e.Top.X = e.Curr.X, e.Top.Y = e.Curr.Y, ClipperLib.use_xyz && (e.Top.Z = e.Curr.Z), e.Bot.X = e.Next.Curr.X, e.Bot.Y = e.Next.Curr.Y, ClipperLib.use_xyz && (e.Bot.Z = e.Next.Curr.Z)), this.SetDx(e), e.PolyTyp = polyType;
      }, ClipperLib.ClipperBase.prototype.FindNextLocMin = function(E) {
        for (var E2; ; ) {
          for (; ClipperLib.IntPoint.op_Inequality(E.Bot, E.Prev.Bot) || ClipperLib.IntPoint.op_Equality(E.Curr, E.Top); )
            E = E.Next;
          if (E.Dx !== ClipperLib.ClipperBase.horizontal && E.Prev.Dx !== ClipperLib.ClipperBase.horizontal)
            break;
          for (; E.Prev.Dx === ClipperLib.ClipperBase.horizontal; )
            E = E.Prev;
          for (E2 = E; E.Dx === ClipperLib.ClipperBase.horizontal; )
            E = E.Next;
          if (E.Top.Y !== E.Prev.Bot.Y) {
            E2.Prev.Bot.X < E.Bot.X && (E = E2);
            break;
          }
        }
        return E;
      }, ClipperLib.ClipperBase.prototype.ProcessBound = function(E, LeftBoundIsForward) {
        var EStart, Result = E, Horz;
        if (Result.OutIdx === ClipperLib.ClipperBase.Skip) {
          if (E = Result, LeftBoundIsForward) {
            for (; E.Top.Y === E.Next.Bot.Y; ) E = E.Next;
            for (; E !== Result && E.Dx === ClipperLib.ClipperBase.horizontal; ) E = E.Prev;
          } else {
            for (; E.Top.Y === E.Prev.Bot.Y; ) E = E.Prev;
            for (; E !== Result && E.Dx === ClipperLib.ClipperBase.horizontal; ) E = E.Next;
          }
          if (E === Result)
            LeftBoundIsForward ? Result = E.Next : Result = E.Prev;
          else {
            LeftBoundIsForward ? E = Result.Next : E = Result.Prev;
            var locMin = new ClipperLib.LocalMinima();
            locMin.Next = null, locMin.Y = E.Bot.Y, locMin.LeftBound = null, locMin.RightBound = E, E.WindDelta = 0, Result = this.ProcessBound(E, LeftBoundIsForward), this.InsertLocalMinima(locMin);
          }
          return Result;
        }
        if (E.Dx === ClipperLib.ClipperBase.horizontal && (LeftBoundIsForward ? EStart = E.Prev : EStart = E.Next, EStart.Dx === ClipperLib.ClipperBase.horizontal ? EStart.Bot.X !== E.Bot.X && EStart.Top.X !== E.Bot.X && this.ReverseHorizontal(E) : EStart.Bot.X !== E.Bot.X && this.ReverseHorizontal(E)), EStart = E, LeftBoundIsForward) {
          for (; Result.Top.Y === Result.Next.Bot.Y && Result.Next.OutIdx !== ClipperLib.ClipperBase.Skip; )
            Result = Result.Next;
          if (Result.Dx === ClipperLib.ClipperBase.horizontal && Result.Next.OutIdx !== ClipperLib.ClipperBase.Skip) {
            for (Horz = Result; Horz.Prev.Dx === ClipperLib.ClipperBase.horizontal; )
              Horz = Horz.Prev;
            Horz.Prev.Top.X > Result.Next.Top.X && (Result = Horz.Prev);
          }
          for (; E !== Result; )
            E.NextInLML = E.Next, E.Dx === ClipperLib.ClipperBase.horizontal && E !== EStart && E.Bot.X !== E.Prev.Top.X && this.ReverseHorizontal(E), E = E.Next;
          E.Dx === ClipperLib.ClipperBase.horizontal && E !== EStart && E.Bot.X !== E.Prev.Top.X && this.ReverseHorizontal(E), Result = Result.Next;
        } else {
          for (; Result.Top.Y === Result.Prev.Bot.Y && Result.Prev.OutIdx !== ClipperLib.ClipperBase.Skip; )
            Result = Result.Prev;
          if (Result.Dx === ClipperLib.ClipperBase.horizontal && Result.Prev.OutIdx !== ClipperLib.ClipperBase.Skip) {
            for (Horz = Result; Horz.Next.Dx === ClipperLib.ClipperBase.horizontal; )
              Horz = Horz.Next;
            (Horz.Next.Top.X === Result.Prev.Top.X || Horz.Next.Top.X > Result.Prev.Top.X) && (Result = Horz.Next);
          }
          for (; E !== Result; )
            E.NextInLML = E.Prev, E.Dx === ClipperLib.ClipperBase.horizontal && E !== EStart && E.Bot.X !== E.Next.Top.X && this.ReverseHorizontal(E), E = E.Prev;
          E.Dx === ClipperLib.ClipperBase.horizontal && E !== EStart && E.Bot.X !== E.Next.Top.X && this.ReverseHorizontal(E), Result = Result.Prev;
        }
        return Result;
      }, ClipperLib.ClipperBase.prototype.AddPath = function(pg, polyType, Closed) {
        ClipperLib.use_lines ? !Closed && polyType === ClipperLib.PolyType.ptClip && ClipperLib.Error("AddPath: Open paths must be subject.") : Closed || ClipperLib.Error("AddPath: Open paths have been disabled.");
        var highI = pg.length - 1;
        if (Closed)
          for (; highI > 0 && ClipperLib.IntPoint.op_Equality(pg[highI], pg[0]); )
            --highI;
        for (; highI > 0 && ClipperLib.IntPoint.op_Equality(pg[highI], pg[highI - 1]); )
          --highI;
        if (Closed && highI < 2 || !Closed && highI < 1)
          return !1;
        for (var edges = new Array(), i = 0; i <= highI; i++)
          edges.push(new ClipperLib.TEdge());
        var IsFlat = !0;
        edges[1].Curr.X = pg[1].X, edges[1].Curr.Y = pg[1].Y, ClipperLib.use_xyz && (edges[1].Curr.Z = pg[1].Z);
        var $1 = {
          Value: this.m_UseFullRange
        };
        this.RangeTest(pg[0], $1), this.m_UseFullRange = $1.Value, $1.Value = this.m_UseFullRange, this.RangeTest(pg[highI], $1), this.m_UseFullRange = $1.Value, this.InitEdge(edges[0], edges[1], edges[highI], pg[0]), this.InitEdge(edges[highI], edges[0], edges[highI - 1], pg[highI]);
        for (var i = highI - 1; i >= 1; --i)
          $1.Value = this.m_UseFullRange, this.RangeTest(pg[i], $1), this.m_UseFullRange = $1.Value, this.InitEdge(edges[i], edges[i + 1], edges[i - 1], pg[i]);
        for (var eStart = edges[0], E = eStart, eLoopStop = eStart; ; ) {
          if (E.Curr === E.Next.Curr && (Closed || E.Next !== eStart)) {
            if (E === E.Next)
              break;
            E === eStart && (eStart = E.Next), E = this.RemoveEdge(E), eLoopStop = E;
            continue;
          }
          if (E.Prev === E.Next)
            break;
          if (Closed && ClipperLib.ClipperBase.SlopesEqual4(E.Prev.Curr, E.Curr, E.Next.Curr, this.m_UseFullRange) && (!this.PreserveCollinear || !this.Pt2IsBetweenPt1AndPt3(E.Prev.Curr, E.Curr, E.Next.Curr))) {
            E === eStart && (eStart = E.Next), E = this.RemoveEdge(E), E = E.Prev, eLoopStop = E;
            continue;
          }
          if (E = E.Next, E === eLoopStop || !Closed && E.Next === eStart) break;
        }
        if (!Closed && E === E.Next || Closed && E.Prev === E.Next)
          return !1;
        Closed || (this.m_HasOpenPaths = !0, eStart.Prev.OutIdx = ClipperLib.ClipperBase.Skip), E = eStart;
        do
          this.InitEdge2(E, polyType), E = E.Next, IsFlat && E.Curr.Y !== eStart.Curr.Y && (IsFlat = !1);
        while (E !== eStart);
        if (IsFlat) {
          if (Closed)
            return !1;
          E.Prev.OutIdx = ClipperLib.ClipperBase.Skip;
          var locMin = new ClipperLib.LocalMinima();
          for (locMin.Next = null, locMin.Y = E.Bot.Y, locMin.LeftBound = null, locMin.RightBound = E, locMin.RightBound.Side = ClipperLib.EdgeSide.esRight, locMin.RightBound.WindDelta = 0; E.Bot.X !== E.Prev.Top.X && this.ReverseHorizontal(E), E.Next.OutIdx !== ClipperLib.ClipperBase.Skip; )
            E.NextInLML = E.Next, E = E.Next;
          return this.InsertLocalMinima(locMin), this.m_edges.push(edges), !0;
        }
        this.m_edges.push(edges);
        var leftBoundIsForward, EMin = null;
        for (ClipperLib.IntPoint.op_Equality(E.Prev.Bot, E.Prev.Top) && (E = E.Next); E = this.FindNextLocMin(E), E !== EMin; ) {
          EMin === null && (EMin = E);
          var locMin = new ClipperLib.LocalMinima();
          locMin.Next = null, locMin.Y = E.Bot.Y, E.Dx < E.Prev.Dx ? (locMin.LeftBound = E.Prev, locMin.RightBound = E, leftBoundIsForward = !1) : (locMin.LeftBound = E, locMin.RightBound = E.Prev, leftBoundIsForward = !0), locMin.LeftBound.Side = ClipperLib.EdgeSide.esLeft, locMin.RightBound.Side = ClipperLib.EdgeSide.esRight, Closed ? locMin.LeftBound.Next === locMin.RightBound ? locMin.LeftBound.WindDelta = -1 : locMin.LeftBound.WindDelta = 1 : locMin.LeftBound.WindDelta = 0, locMin.RightBound.WindDelta = -locMin.LeftBound.WindDelta, E = this.ProcessBound(locMin.LeftBound, leftBoundIsForward), E.OutIdx === ClipperLib.ClipperBase.Skip && (E = this.ProcessBound(E, leftBoundIsForward));
          var E2 = this.ProcessBound(locMin.RightBound, !leftBoundIsForward);
          E2.OutIdx === ClipperLib.ClipperBase.Skip && (E2 = this.ProcessBound(E2, !leftBoundIsForward)), locMin.LeftBound.OutIdx === ClipperLib.ClipperBase.Skip ? locMin.LeftBound = null : locMin.RightBound.OutIdx === ClipperLib.ClipperBase.Skip && (locMin.RightBound = null), this.InsertLocalMinima(locMin), leftBoundIsForward || (E = E2);
        }
        return !0;
      }, ClipperLib.ClipperBase.prototype.AddPaths = function(ppg, polyType, closed) {
        for (var result = !1, i = 0, ilen = ppg.length; i < ilen; ++i)
          this.AddPath(ppg[i], polyType, closed) && (result = !0);
        return result;
      }, ClipperLib.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3 = function(pt1, pt2, pt3) {
        return ClipperLib.IntPoint.op_Equality(pt1, pt3) || ClipperLib.IntPoint.op_Equality(pt1, pt2) || ClipperLib.IntPoint.op_Equality(pt3, pt2) ? !1 : pt1.X !== pt3.X ? pt2.X > pt1.X == pt2.X < pt3.X : pt2.Y > pt1.Y == pt2.Y < pt3.Y;
      }, ClipperLib.ClipperBase.prototype.RemoveEdge = function(e) {
        e.Prev.Next = e.Next, e.Next.Prev = e.Prev;
        var result = e.Next;
        return e.Prev = null, result;
      }, ClipperLib.ClipperBase.prototype.SetDx = function(e) {
        e.Delta.X = e.Top.X - e.Bot.X, e.Delta.Y = e.Top.Y - e.Bot.Y, e.Delta.Y === 0 ? e.Dx = ClipperLib.ClipperBase.horizontal : e.Dx = e.Delta.X / e.Delta.Y;
      }, ClipperLib.ClipperBase.prototype.InsertLocalMinima = function(newLm) {
        if (this.m_MinimaList === null)
          this.m_MinimaList = newLm;
        else if (newLm.Y >= this.m_MinimaList.Y)
          newLm.Next = this.m_MinimaList, this.m_MinimaList = newLm;
        else {
          for (var tmpLm = this.m_MinimaList; tmpLm.Next !== null && newLm.Y < tmpLm.Next.Y; )
            tmpLm = tmpLm.Next;
          newLm.Next = tmpLm.Next, tmpLm.Next = newLm;
        }
      }, ClipperLib.ClipperBase.prototype.PopLocalMinima = function(Y, current) {
        return current.v = this.m_CurrentLM, this.m_CurrentLM !== null && this.m_CurrentLM.Y === Y ? (this.m_CurrentLM = this.m_CurrentLM.Next, !0) : !1;
      }, ClipperLib.ClipperBase.prototype.ReverseHorizontal = function(e) {
        var tmp = e.Top.X;
        e.Top.X = e.Bot.X, e.Bot.X = tmp, ClipperLib.use_xyz && (tmp = e.Top.Z, e.Top.Z = e.Bot.Z, e.Bot.Z = tmp);
      }, ClipperLib.ClipperBase.prototype.Reset = function() {
        if (this.m_CurrentLM = this.m_MinimaList, this.m_CurrentLM !== null) {
          this.m_Scanbeam = null;
          for (var lm = this.m_MinimaList; lm !== null; ) {
            this.InsertScanbeam(lm.Y);
            var e = lm.LeftBound;
            e !== null && (e.Curr.X = e.Bot.X, e.Curr.Y = e.Bot.Y, ClipperLib.use_xyz && (e.Curr.Z = e.Bot.Z), e.OutIdx = ClipperLib.ClipperBase.Unassigned), e = lm.RightBound, e !== null && (e.Curr.X = e.Bot.X, e.Curr.Y = e.Bot.Y, ClipperLib.use_xyz && (e.Curr.Z = e.Bot.Z), e.OutIdx = ClipperLib.ClipperBase.Unassigned), lm = lm.Next;
          }
          this.m_ActiveEdges = null;
        }
      }, ClipperLib.ClipperBase.prototype.InsertScanbeam = function(Y) {
        if (this.m_Scanbeam === null)
          this.m_Scanbeam = new ClipperLib.Scanbeam(), this.m_Scanbeam.Next = null, this.m_Scanbeam.Y = Y;
        else if (Y > this.m_Scanbeam.Y) {
          var newSb = new ClipperLib.Scanbeam();
          newSb.Y = Y, newSb.Next = this.m_Scanbeam, this.m_Scanbeam = newSb;
        } else {
          for (var sb2 = this.m_Scanbeam; sb2.Next !== null && Y <= sb2.Next.Y; )
            sb2 = sb2.Next;
          if (Y === sb2.Y)
            return;
          var newSb1 = new ClipperLib.Scanbeam();
          newSb1.Y = Y, newSb1.Next = sb2.Next, sb2.Next = newSb1;
        }
      }, ClipperLib.ClipperBase.prototype.PopScanbeam = function(Y) {
        return this.m_Scanbeam === null ? (Y.v = 0, !1) : (Y.v = this.m_Scanbeam.Y, this.m_Scanbeam = this.m_Scanbeam.Next, !0);
      }, ClipperLib.ClipperBase.prototype.LocalMinimaPending = function() {
        return this.m_CurrentLM !== null;
      }, ClipperLib.ClipperBase.prototype.CreateOutRec = function() {
        var result = new ClipperLib.OutRec();
        return result.Idx = ClipperLib.ClipperBase.Unassigned, result.IsHole = !1, result.IsOpen = !1, result.FirstLeft = null, result.Pts = null, result.BottomPt = null, result.PolyNode = null, this.m_PolyOuts.push(result), result.Idx = this.m_PolyOuts.length - 1, result;
      }, ClipperLib.ClipperBase.prototype.DisposeOutRec = function(index) {
        var outRec = this.m_PolyOuts[index];
        outRec.Pts = null, outRec = null, this.m_PolyOuts[index] = null;
      }, ClipperLib.ClipperBase.prototype.UpdateEdgeIntoAEL = function(e) {
        e.NextInLML === null && ClipperLib.Error("UpdateEdgeIntoAEL: invalid call");
        var AelPrev = e.PrevInAEL, AelNext = e.NextInAEL;
        return e.NextInLML.OutIdx = e.OutIdx, AelPrev !== null ? AelPrev.NextInAEL = e.NextInLML : this.m_ActiveEdges = e.NextInLML, AelNext !== null && (AelNext.PrevInAEL = e.NextInLML), e.NextInLML.Side = e.Side, e.NextInLML.WindDelta = e.WindDelta, e.NextInLML.WindCnt = e.WindCnt, e.NextInLML.WindCnt2 = e.WindCnt2, e = e.NextInLML, e.Curr.X = e.Bot.X, e.Curr.Y = e.Bot.Y, e.PrevInAEL = AelPrev, e.NextInAEL = AelNext, ClipperLib.ClipperBase.IsHorizontal(e) || this.InsertScanbeam(e.Top.Y), e;
      }, ClipperLib.ClipperBase.prototype.SwapPositionsInAEL = function(edge1, edge2) {
        if (!(edge1.NextInAEL === edge1.PrevInAEL || edge2.NextInAEL === edge2.PrevInAEL)) {
          if (edge1.NextInAEL === edge2) {
            var next = edge2.NextInAEL;
            next !== null && (next.PrevInAEL = edge1);
            var prev = edge1.PrevInAEL;
            prev !== null && (prev.NextInAEL = edge2), edge2.PrevInAEL = prev, edge2.NextInAEL = edge1, edge1.PrevInAEL = edge2, edge1.NextInAEL = next;
          } else if (edge2.NextInAEL === edge1) {
            var next1 = edge1.NextInAEL;
            next1 !== null && (next1.PrevInAEL = edge2);
            var prev1 = edge2.PrevInAEL;
            prev1 !== null && (prev1.NextInAEL = edge1), edge1.PrevInAEL = prev1, edge1.NextInAEL = edge2, edge2.PrevInAEL = edge1, edge2.NextInAEL = next1;
          } else {
            var next2 = edge1.NextInAEL, prev2 = edge1.PrevInAEL;
            edge1.NextInAEL = edge2.NextInAEL, edge1.NextInAEL !== null && (edge1.NextInAEL.PrevInAEL = edge1), edge1.PrevInAEL = edge2.PrevInAEL, edge1.PrevInAEL !== null && (edge1.PrevInAEL.NextInAEL = edge1), edge2.NextInAEL = next2, edge2.NextInAEL !== null && (edge2.NextInAEL.PrevInAEL = edge2), edge2.PrevInAEL = prev2, edge2.PrevInAEL !== null && (edge2.PrevInAEL.NextInAEL = edge2);
          }
          edge1.PrevInAEL === null ? this.m_ActiveEdges = edge1 : edge2.PrevInAEL === null && (this.m_ActiveEdges = edge2);
        }
      }, ClipperLib.ClipperBase.prototype.DeleteFromAEL = function(e) {
        var AelPrev = e.PrevInAEL, AelNext = e.NextInAEL;
        AelPrev === null && AelNext === null && e !== this.m_ActiveEdges || (AelPrev !== null ? AelPrev.NextInAEL = AelNext : this.m_ActiveEdges = AelNext, AelNext !== null && (AelNext.PrevInAEL = AelPrev), e.NextInAEL = null, e.PrevInAEL = null);
      }, ClipperLib.Clipper = function(InitOptions) {
        typeof InitOptions > "u" && (InitOptions = 0), this.m_PolyOuts = null, this.m_ClipType = ClipperLib.ClipType.ctIntersection, this.m_Scanbeam = null, this.m_Maxima = null, this.m_ActiveEdges = null, this.m_SortedEdges = null, this.m_IntersectList = null, this.m_IntersectNodeComparer = null, this.m_ExecuteLocked = !1, this.m_ClipFillType = ClipperLib.PolyFillType.pftEvenOdd, this.m_SubjFillType = ClipperLib.PolyFillType.pftEvenOdd, this.m_Joins = null, this.m_GhostJoins = null, this.m_UsingPolyTree = !1, this.ReverseSolution = !1, this.StrictlySimple = !1, ClipperLib.ClipperBase.call(this), this.m_Scanbeam = null, this.m_Maxima = null, this.m_ActiveEdges = null, this.m_SortedEdges = null, this.m_IntersectList = new Array(), this.m_IntersectNodeComparer = ClipperLib.MyIntersectNodeSort.Compare, this.m_ExecuteLocked = !1, this.m_UsingPolyTree = !1, this.m_PolyOuts = new Array(), this.m_Joins = new Array(), this.m_GhostJoins = new Array(), this.ReverseSolution = (1 & InitOptions) !== 0, this.StrictlySimple = (2 & InitOptions) !== 0, this.PreserveCollinear = (4 & InitOptions) !== 0, ClipperLib.use_xyz && (this.ZFillFunction = null);
      }, ClipperLib.Clipper.ioReverseSolution = 1, ClipperLib.Clipper.ioStrictlySimple = 2, ClipperLib.Clipper.ioPreserveCollinear = 4, ClipperLib.Clipper.prototype.Clear = function() {
        this.m_edges.length !== 0 && (this.DisposeAllPolyPts(), ClipperLib.ClipperBase.prototype.Clear.call(this));
      }, ClipperLib.Clipper.prototype.InsertMaxima = function(X) {
        var newMax = new ClipperLib.Maxima();
        if (newMax.X = X, this.m_Maxima === null)
          this.m_Maxima = newMax, this.m_Maxima.Next = null, this.m_Maxima.Prev = null;
        else if (X < this.m_Maxima.X)
          newMax.Next = this.m_Maxima, newMax.Prev = null, this.m_Maxima = newMax;
        else {
          for (var m = this.m_Maxima; m.Next !== null && X >= m.Next.X; )
            m = m.Next;
          if (X === m.X)
            return;
          newMax.Next = m.Next, newMax.Prev = m, m.Next !== null && (m.Next.Prev = newMax), m.Next = newMax;
        }
      }, ClipperLib.Clipper.prototype.Execute = function() {
        var a = arguments, alen = a.length, ispolytree = a[1] instanceof ClipperLib.PolyTree;
        if (alen === 4 && !ispolytree) {
          var clipType = a[0], solution = a[1], subjFillType = a[2], clipFillType = a[3];
          if (this.m_ExecuteLocked)
            return !1;
          this.m_HasOpenPaths && ClipperLib.Error("Error: PolyTree struct is needed for open path clipping."), this.m_ExecuteLocked = !0, ClipperLib.Clear(solution), this.m_SubjFillType = subjFillType, this.m_ClipFillType = clipFillType, this.m_ClipType = clipType, this.m_UsingPolyTree = !1;
          try {
            var succeeded = this.ExecuteInternal();
            succeeded && this.BuildResult(solution);
          } finally {
            this.DisposeAllPolyPts(), this.m_ExecuteLocked = !1;
          }
          return succeeded;
        } else if (alen === 4 && ispolytree) {
          var clipType = a[0], polytree = a[1], subjFillType = a[2], clipFillType = a[3];
          if (this.m_ExecuteLocked)
            return !1;
          this.m_ExecuteLocked = !0, this.m_SubjFillType = subjFillType, this.m_ClipFillType = clipFillType, this.m_ClipType = clipType, this.m_UsingPolyTree = !0;
          try {
            var succeeded = this.ExecuteInternal();
            succeeded && this.BuildResult2(polytree);
          } finally {
            this.DisposeAllPolyPts(), this.m_ExecuteLocked = !1;
          }
          return succeeded;
        } else if (alen === 2 && !ispolytree) {
          var clipType = a[0], solution = a[1];
          return this.Execute(clipType, solution, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftEvenOdd);
        } else if (alen === 2 && ispolytree) {
          var clipType = a[0], polytree = a[1];
          return this.Execute(clipType, polytree, ClipperLib.PolyFillType.pftEvenOdd, ClipperLib.PolyFillType.pftEvenOdd);
        }
      }, ClipperLib.Clipper.prototype.FixHoleLinkage = function(outRec) {
        if (!(outRec.FirstLeft === null || outRec.IsHole !== outRec.FirstLeft.IsHole && outRec.FirstLeft.Pts !== null)) {
          for (var orfl = outRec.FirstLeft; orfl !== null && (orfl.IsHole === outRec.IsHole || orfl.Pts === null); )
            orfl = orfl.FirstLeft;
          outRec.FirstLeft = orfl;
        }
      }, ClipperLib.Clipper.prototype.ExecuteInternal = function() {
        try {
          this.Reset(), this.m_SortedEdges = null, this.m_Maxima = null;
          var botY = {}, topY = {};
          if (!this.PopScanbeam(botY))
            return !1;
          for (this.InsertLocalMinimaIntoAEL(botY.v); this.PopScanbeam(topY) || this.LocalMinimaPending(); ) {
            if (this.ProcessHorizontals(), this.m_GhostJoins.length = 0, !this.ProcessIntersections(topY.v))
              return !1;
            this.ProcessEdgesAtTopOfScanbeam(topY.v), botY.v = topY.v, this.InsertLocalMinimaIntoAEL(botY.v);
          }
          var outRec, i, ilen;
          for (i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++)
            outRec = this.m_PolyOuts[i], !(outRec.Pts === null || outRec.IsOpen) && (outRec.IsHole ^ this.ReverseSolution) == this.Area$1(outRec) > 0 && this.ReversePolyPtLinks(outRec.Pts);
          for (this.JoinCommonEdges(), i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++)
            outRec = this.m_PolyOuts[i], outRec.Pts !== null && (outRec.IsOpen ? this.FixupOutPolyline(outRec) : this.FixupOutPolygon(outRec));
          return this.StrictlySimple && this.DoSimplePolygons(), !0;
        } finally {
          this.m_Joins.length = 0, this.m_GhostJoins.length = 0;
        }
      }, ClipperLib.Clipper.prototype.DisposeAllPolyPts = function() {
        for (var i = 0, ilen = this.m_PolyOuts.length; i < ilen; ++i)
          this.DisposeOutRec(i);
        ClipperLib.Clear(this.m_PolyOuts);
      }, ClipperLib.Clipper.prototype.AddJoin = function(Op1, Op2, OffPt) {
        var j = new ClipperLib.Join();
        j.OutPt1 = Op1, j.OutPt2 = Op2, j.OffPt.X = OffPt.X, j.OffPt.Y = OffPt.Y, ClipperLib.use_xyz && (j.OffPt.Z = OffPt.Z), this.m_Joins.push(j);
      }, ClipperLib.Clipper.prototype.AddGhostJoin = function(Op, OffPt) {
        var j = new ClipperLib.Join();
        j.OutPt1 = Op, j.OffPt.X = OffPt.X, j.OffPt.Y = OffPt.Y, ClipperLib.use_xyz && (j.OffPt.Z = OffPt.Z), this.m_GhostJoins.push(j);
      }, ClipperLib.Clipper.prototype.SetZ = function(pt, e1, e2) {
        if (this.ZFillFunction !== null) {
          if (pt.Z !== 0 || this.ZFillFunction === null) return;
          ClipperLib.IntPoint.op_Equality(pt, e1.Bot) ? pt.Z = e1.Bot.Z : ClipperLib.IntPoint.op_Equality(pt, e1.Top) ? pt.Z = e1.Top.Z : ClipperLib.IntPoint.op_Equality(pt, e2.Bot) ? pt.Z = e2.Bot.Z : ClipperLib.IntPoint.op_Equality(pt, e2.Top) ? pt.Z = e2.Top.Z : this.ZFillFunction(e1.Bot, e1.Top, e2.Bot, e2.Top, pt);
        }
      }, ClipperLib.Clipper.prototype.InsertLocalMinimaIntoAEL = function(botY) {
        for (var lm = {}, lb, rb; this.PopLocalMinima(botY, lm); ) {
          lb = lm.v.LeftBound, rb = lm.v.RightBound;
          var Op1 = null;
          if (lb === null ? (this.InsertEdgeIntoAEL(rb, null), this.SetWindingCount(rb), this.IsContributing(rb) && (Op1 = this.AddOutPt(rb, rb.Bot))) : rb === null ? (this.InsertEdgeIntoAEL(lb, null), this.SetWindingCount(lb), this.IsContributing(lb) && (Op1 = this.AddOutPt(lb, lb.Bot)), this.InsertScanbeam(lb.Top.Y)) : (this.InsertEdgeIntoAEL(lb, null), this.InsertEdgeIntoAEL(rb, lb), this.SetWindingCount(lb), rb.WindCnt = lb.WindCnt, rb.WindCnt2 = lb.WindCnt2, this.IsContributing(lb) && (Op1 = this.AddLocalMinPoly(lb, rb, lb.Bot)), this.InsertScanbeam(lb.Top.Y)), rb !== null && (ClipperLib.ClipperBase.IsHorizontal(rb) ? (rb.NextInLML !== null && this.InsertScanbeam(rb.NextInLML.Top.Y), this.AddEdgeToSEL(rb)) : this.InsertScanbeam(rb.Top.Y)), !(lb === null || rb === null)) {
            if (Op1 !== null && ClipperLib.ClipperBase.IsHorizontal(rb) && this.m_GhostJoins.length > 0 && rb.WindDelta !== 0)
              for (var i = 0, ilen = this.m_GhostJoins.length; i < ilen; i++) {
                var j = this.m_GhostJoins[i];
                this.HorzSegmentsOverlap(j.OutPt1.Pt.X, j.OffPt.X, rb.Bot.X, rb.Top.X) && this.AddJoin(j.OutPt1, Op1, j.OffPt);
              }
            if (lb.OutIdx >= 0 && lb.PrevInAEL !== null && lb.PrevInAEL.Curr.X === lb.Bot.X && lb.PrevInAEL.OutIdx >= 0 && ClipperLib.ClipperBase.SlopesEqual5(lb.PrevInAEL.Curr, lb.PrevInAEL.Top, lb.Curr, lb.Top, this.m_UseFullRange) && lb.WindDelta !== 0 && lb.PrevInAEL.WindDelta !== 0) {
              var Op2 = this.AddOutPt(lb.PrevInAEL, lb.Bot);
              this.AddJoin(Op1, Op2, lb.Top);
            }
            if (lb.NextInAEL !== rb) {
              if (rb.OutIdx >= 0 && rb.PrevInAEL.OutIdx >= 0 && ClipperLib.ClipperBase.SlopesEqual5(rb.PrevInAEL.Curr, rb.PrevInAEL.Top, rb.Curr, rb.Top, this.m_UseFullRange) && rb.WindDelta !== 0 && rb.PrevInAEL.WindDelta !== 0) {
                var Op2 = this.AddOutPt(rb.PrevInAEL, rb.Bot);
                this.AddJoin(Op1, Op2, rb.Top);
              }
              var e = lb.NextInAEL;
              if (e !== null)
                for (; e !== rb; )
                  this.IntersectEdges(rb, e, lb.Curr), e = e.NextInAEL;
            }
          }
        }
      }, ClipperLib.Clipper.prototype.InsertEdgeIntoAEL = function(edge, startEdge) {
        if (this.m_ActiveEdges === null)
          edge.PrevInAEL = null, edge.NextInAEL = null, this.m_ActiveEdges = edge;
        else if (startEdge === null && this.E2InsertsBeforeE1(this.m_ActiveEdges, edge))
          edge.PrevInAEL = null, edge.NextInAEL = this.m_ActiveEdges, this.m_ActiveEdges.PrevInAEL = edge, this.m_ActiveEdges = edge;
        else {
          for (startEdge === null && (startEdge = this.m_ActiveEdges); startEdge.NextInAEL !== null && !this.E2InsertsBeforeE1(startEdge.NextInAEL, edge); )
            startEdge = startEdge.NextInAEL;
          edge.NextInAEL = startEdge.NextInAEL, startEdge.NextInAEL !== null && (startEdge.NextInAEL.PrevInAEL = edge), edge.PrevInAEL = startEdge, startEdge.NextInAEL = edge;
        }
      }, ClipperLib.Clipper.prototype.E2InsertsBeforeE1 = function(e1, e2) {
        return e2.Curr.X === e1.Curr.X ? e2.Top.Y > e1.Top.Y ? e2.Top.X < ClipperLib.Clipper.TopX(e1, e2.Top.Y) : e1.Top.X > ClipperLib.Clipper.TopX(e2, e1.Top.Y) : e2.Curr.X < e1.Curr.X;
      }, ClipperLib.Clipper.prototype.IsEvenOddFillType = function(edge) {
        return edge.PolyTyp === ClipperLib.PolyType.ptSubject ? this.m_SubjFillType === ClipperLib.PolyFillType.pftEvenOdd : this.m_ClipFillType === ClipperLib.PolyFillType.pftEvenOdd;
      }, ClipperLib.Clipper.prototype.IsEvenOddAltFillType = function(edge) {
        return edge.PolyTyp === ClipperLib.PolyType.ptSubject ? this.m_ClipFillType === ClipperLib.PolyFillType.pftEvenOdd : this.m_SubjFillType === ClipperLib.PolyFillType.pftEvenOdd;
      }, ClipperLib.Clipper.prototype.IsContributing = function(edge) {
        var pft, pft2;
        switch (edge.PolyTyp === ClipperLib.PolyType.ptSubject ? (pft = this.m_SubjFillType, pft2 = this.m_ClipFillType) : (pft = this.m_ClipFillType, pft2 = this.m_SubjFillType), pft) {
          case ClipperLib.PolyFillType.pftEvenOdd:
            if (edge.WindDelta === 0 && edge.WindCnt !== 1)
              return !1;
            break;
          case ClipperLib.PolyFillType.pftNonZero:
            if (Math.abs(edge.WindCnt) !== 1)
              return !1;
            break;
          case ClipperLib.PolyFillType.pftPositive:
            if (edge.WindCnt !== 1)
              return !1;
            break;
          default:
            if (edge.WindCnt !== -1)
              return !1;
            break;
        }
        switch (this.m_ClipType) {
          case ClipperLib.ClipType.ctIntersection:
            switch (pft2) {
              case ClipperLib.PolyFillType.pftEvenOdd:
              case ClipperLib.PolyFillType.pftNonZero:
                return edge.WindCnt2 !== 0;
              case ClipperLib.PolyFillType.pftPositive:
                return edge.WindCnt2 > 0;
              default:
                return edge.WindCnt2 < 0;
            }
          case ClipperLib.ClipType.ctUnion:
            switch (pft2) {
              case ClipperLib.PolyFillType.pftEvenOdd:
              case ClipperLib.PolyFillType.pftNonZero:
                return edge.WindCnt2 === 0;
              case ClipperLib.PolyFillType.pftPositive:
                return edge.WindCnt2 <= 0;
              default:
                return edge.WindCnt2 >= 0;
            }
          case ClipperLib.ClipType.ctDifference:
            if (edge.PolyTyp === ClipperLib.PolyType.ptSubject)
              switch (pft2) {
                case ClipperLib.PolyFillType.pftEvenOdd:
                case ClipperLib.PolyFillType.pftNonZero:
                  return edge.WindCnt2 === 0;
                case ClipperLib.PolyFillType.pftPositive:
                  return edge.WindCnt2 <= 0;
                default:
                  return edge.WindCnt2 >= 0;
              }
            else
              switch (pft2) {
                case ClipperLib.PolyFillType.pftEvenOdd:
                case ClipperLib.PolyFillType.pftNonZero:
                  return edge.WindCnt2 !== 0;
                case ClipperLib.PolyFillType.pftPositive:
                  return edge.WindCnt2 > 0;
                default:
                  return edge.WindCnt2 < 0;
              }
          case ClipperLib.ClipType.ctXor:
            if (edge.WindDelta === 0)
              switch (pft2) {
                case ClipperLib.PolyFillType.pftEvenOdd:
                case ClipperLib.PolyFillType.pftNonZero:
                  return edge.WindCnt2 === 0;
                case ClipperLib.PolyFillType.pftPositive:
                  return edge.WindCnt2 <= 0;
                default:
                  return edge.WindCnt2 >= 0;
              }
            else
              return !0;
        }
        return !0;
      }, ClipperLib.Clipper.prototype.SetWindingCount = function(edge) {
        for (var e = edge.PrevInAEL; e !== null && (e.PolyTyp !== edge.PolyTyp || e.WindDelta === 0); )
          e = e.PrevInAEL;
        if (e === null) {
          var pft = edge.PolyTyp === ClipperLib.PolyType.ptSubject ? this.m_SubjFillType : this.m_ClipFillType;
          edge.WindDelta === 0 ? edge.WindCnt = pft === ClipperLib.PolyFillType.pftNegative ? -1 : 1 : edge.WindCnt = edge.WindDelta, edge.WindCnt2 = 0, e = this.m_ActiveEdges;
        } else if (edge.WindDelta === 0 && this.m_ClipType !== ClipperLib.ClipType.ctUnion)
          edge.WindCnt = 1, edge.WindCnt2 = e.WindCnt2, e = e.NextInAEL;
        else if (this.IsEvenOddFillType(edge)) {
          if (edge.WindDelta === 0) {
            for (var Inside = !0, e2 = e.PrevInAEL; e2 !== null; )
              e2.PolyTyp === e.PolyTyp && e2.WindDelta !== 0 && (Inside = !Inside), e2 = e2.PrevInAEL;
            edge.WindCnt = Inside ? 0 : 1;
          } else
            edge.WindCnt = edge.WindDelta;
          edge.WindCnt2 = e.WindCnt2, e = e.NextInAEL;
        } else
          e.WindCnt * e.WindDelta < 0 ? Math.abs(e.WindCnt) > 1 ? e.WindDelta * edge.WindDelta < 0 ? edge.WindCnt = e.WindCnt : edge.WindCnt = e.WindCnt + edge.WindDelta : edge.WindCnt = edge.WindDelta === 0 ? 1 : edge.WindDelta : edge.WindDelta === 0 ? edge.WindCnt = e.WindCnt < 0 ? e.WindCnt - 1 : e.WindCnt + 1 : e.WindDelta * edge.WindDelta < 0 ? edge.WindCnt = e.WindCnt : edge.WindCnt = e.WindCnt + edge.WindDelta, edge.WindCnt2 = e.WindCnt2, e = e.NextInAEL;
        if (this.IsEvenOddAltFillType(edge))
          for (; e !== edge; )
            e.WindDelta !== 0 && (edge.WindCnt2 = edge.WindCnt2 === 0 ? 1 : 0), e = e.NextInAEL;
        else
          for (; e !== edge; )
            edge.WindCnt2 += e.WindDelta, e = e.NextInAEL;
      }, ClipperLib.Clipper.prototype.AddEdgeToSEL = function(edge) {
        this.m_SortedEdges === null ? (this.m_SortedEdges = edge, edge.PrevInSEL = null, edge.NextInSEL = null) : (edge.NextInSEL = this.m_SortedEdges, edge.PrevInSEL = null, this.m_SortedEdges.PrevInSEL = edge, this.m_SortedEdges = edge);
      }, ClipperLib.Clipper.prototype.PopEdgeFromSEL = function(e) {
        if (e.v = this.m_SortedEdges, e.v === null)
          return !1;
        var oldE = e.v;
        return this.m_SortedEdges = e.v.NextInSEL, this.m_SortedEdges !== null && (this.m_SortedEdges.PrevInSEL = null), oldE.NextInSEL = null, oldE.PrevInSEL = null, !0;
      }, ClipperLib.Clipper.prototype.CopyAELToSEL = function() {
        var e = this.m_ActiveEdges;
        for (this.m_SortedEdges = e; e !== null; )
          e.PrevInSEL = e.PrevInAEL, e.NextInSEL = e.NextInAEL, e = e.NextInAEL;
      }, ClipperLib.Clipper.prototype.SwapPositionsInSEL = function(edge1, edge2) {
        if (!(edge1.NextInSEL === null && edge1.PrevInSEL === null) && !(edge2.NextInSEL === null && edge2.PrevInSEL === null)) {
          if (edge1.NextInSEL === edge2) {
            var next = edge2.NextInSEL;
            next !== null && (next.PrevInSEL = edge1);
            var prev = edge1.PrevInSEL;
            prev !== null && (prev.NextInSEL = edge2), edge2.PrevInSEL = prev, edge2.NextInSEL = edge1, edge1.PrevInSEL = edge2, edge1.NextInSEL = next;
          } else if (edge2.NextInSEL === edge1) {
            var next = edge1.NextInSEL;
            next !== null && (next.PrevInSEL = edge2);
            var prev = edge2.PrevInSEL;
            prev !== null && (prev.NextInSEL = edge1), edge1.PrevInSEL = prev, edge1.NextInSEL = edge2, edge2.PrevInSEL = edge1, edge2.NextInSEL = next;
          } else {
            var next = edge1.NextInSEL, prev = edge1.PrevInSEL;
            edge1.NextInSEL = edge2.NextInSEL, edge1.NextInSEL !== null && (edge1.NextInSEL.PrevInSEL = edge1), edge1.PrevInSEL = edge2.PrevInSEL, edge1.PrevInSEL !== null && (edge1.PrevInSEL.NextInSEL = edge1), edge2.NextInSEL = next, edge2.NextInSEL !== null && (edge2.NextInSEL.PrevInSEL = edge2), edge2.PrevInSEL = prev, edge2.PrevInSEL !== null && (edge2.PrevInSEL.NextInSEL = edge2);
          }
          edge1.PrevInSEL === null ? this.m_SortedEdges = edge1 : edge2.PrevInSEL === null && (this.m_SortedEdges = edge2);
        }
      }, ClipperLib.Clipper.prototype.AddLocalMaxPoly = function(e1, e2, pt) {
        this.AddOutPt(e1, pt), e2.WindDelta === 0 && this.AddOutPt(e2, pt), e1.OutIdx === e2.OutIdx ? (e1.OutIdx = -1, e2.OutIdx = -1) : e1.OutIdx < e2.OutIdx ? this.AppendPolygon(e1, e2) : this.AppendPolygon(e2, e1);
      }, ClipperLib.Clipper.prototype.AddLocalMinPoly = function(e1, e2, pt) {
        var result, e, prevE;
        if (ClipperLib.ClipperBase.IsHorizontal(e2) || e1.Dx > e2.Dx ? (result = this.AddOutPt(e1, pt), e2.OutIdx = e1.OutIdx, e1.Side = ClipperLib.EdgeSide.esLeft, e2.Side = ClipperLib.EdgeSide.esRight, e = e1, e.PrevInAEL === e2 ? prevE = e2.PrevInAEL : prevE = e.PrevInAEL) : (result = this.AddOutPt(e2, pt), e1.OutIdx = e2.OutIdx, e1.Side = ClipperLib.EdgeSide.esRight, e2.Side = ClipperLib.EdgeSide.esLeft, e = e2, e.PrevInAEL === e1 ? prevE = e1.PrevInAEL : prevE = e.PrevInAEL), prevE !== null && prevE.OutIdx >= 0 && prevE.Top.Y < pt.Y && e.Top.Y < pt.Y) {
          var xPrev = ClipperLib.Clipper.TopX(prevE, pt.Y), xE = ClipperLib.Clipper.TopX(e, pt.Y);
          if (xPrev === xE && e.WindDelta !== 0 && prevE.WindDelta !== 0 && ClipperLib.ClipperBase.SlopesEqual5(new ClipperLib.IntPoint2(xPrev, pt.Y), prevE.Top, new ClipperLib.IntPoint2(xE, pt.Y), e.Top, this.m_UseFullRange)) {
            var outPt = this.AddOutPt(prevE, pt);
            this.AddJoin(result, outPt, e.Top);
          }
        }
        return result;
      }, ClipperLib.Clipper.prototype.AddOutPt = function(e, pt) {
        if (e.OutIdx < 0) {
          var outRec = this.CreateOutRec();
          outRec.IsOpen = e.WindDelta === 0;
          var newOp = new ClipperLib.OutPt();
          return outRec.Pts = newOp, newOp.Idx = outRec.Idx, newOp.Pt.X = pt.X, newOp.Pt.Y = pt.Y, ClipperLib.use_xyz && (newOp.Pt.Z = pt.Z), newOp.Next = newOp, newOp.Prev = newOp, outRec.IsOpen || this.SetHoleState(e, outRec), e.OutIdx = outRec.Idx, newOp;
        } else {
          var outRec = this.m_PolyOuts[e.OutIdx], op = outRec.Pts, ToFront = e.Side === ClipperLib.EdgeSide.esLeft;
          if (ToFront && ClipperLib.IntPoint.op_Equality(pt, op.Pt))
            return op;
          if (!ToFront && ClipperLib.IntPoint.op_Equality(pt, op.Prev.Pt))
            return op.Prev;
          var newOp = new ClipperLib.OutPt();
          return newOp.Idx = outRec.Idx, newOp.Pt.X = pt.X, newOp.Pt.Y = pt.Y, ClipperLib.use_xyz && (newOp.Pt.Z = pt.Z), newOp.Next = op, newOp.Prev = op.Prev, newOp.Prev.Next = newOp, op.Prev = newOp, ToFront && (outRec.Pts = newOp), newOp;
        }
      }, ClipperLib.Clipper.prototype.GetLastOutPt = function(e) {
        var outRec = this.m_PolyOuts[e.OutIdx];
        return e.Side === ClipperLib.EdgeSide.esLeft ? outRec.Pts : outRec.Pts.Prev;
      }, ClipperLib.Clipper.prototype.SwapPoints = function(pt1, pt2) {
        var tmp = new ClipperLib.IntPoint1(pt1.Value);
        pt1.Value.X = pt2.Value.X, pt1.Value.Y = pt2.Value.Y, ClipperLib.use_xyz && (pt1.Value.Z = pt2.Value.Z), pt2.Value.X = tmp.X, pt2.Value.Y = tmp.Y, ClipperLib.use_xyz && (pt2.Value.Z = tmp.Z);
      }, ClipperLib.Clipper.prototype.HorzSegmentsOverlap = function(seg1a, seg1b, seg2a, seg2b) {
        var tmp;
        return seg1a > seg1b && (tmp = seg1a, seg1a = seg1b, seg1b = tmp), seg2a > seg2b && (tmp = seg2a, seg2a = seg2b, seg2b = tmp), seg1a < seg2b && seg2a < seg1b;
      }, ClipperLib.Clipper.prototype.SetHoleState = function(e, outRec) {
        for (var e2 = e.PrevInAEL, eTmp = null; e2 !== null; )
          e2.OutIdx >= 0 && e2.WindDelta !== 0 && (eTmp === null ? eTmp = e2 : eTmp.OutIdx === e2.OutIdx && (eTmp = null)), e2 = e2.PrevInAEL;
        eTmp === null ? (outRec.FirstLeft = null, outRec.IsHole = !1) : (outRec.FirstLeft = this.m_PolyOuts[eTmp.OutIdx], outRec.IsHole = !outRec.FirstLeft.IsHole);
      }, ClipperLib.Clipper.prototype.GetDx = function(pt1, pt2) {
        return pt1.Y === pt2.Y ? ClipperLib.ClipperBase.horizontal : (pt2.X - pt1.X) / (pt2.Y - pt1.Y);
      }, ClipperLib.Clipper.prototype.FirstIsBottomPt = function(btmPt1, btmPt2) {
        for (var p = btmPt1.Prev; ClipperLib.IntPoint.op_Equality(p.Pt, btmPt1.Pt) && p !== btmPt1; )
          p = p.Prev;
        var dx1p = Math.abs(this.GetDx(btmPt1.Pt, p.Pt));
        for (p = btmPt1.Next; ClipperLib.IntPoint.op_Equality(p.Pt, btmPt1.Pt) && p !== btmPt1; )
          p = p.Next;
        var dx1n = Math.abs(this.GetDx(btmPt1.Pt, p.Pt));
        for (p = btmPt2.Prev; ClipperLib.IntPoint.op_Equality(p.Pt, btmPt2.Pt) && p !== btmPt2; )
          p = p.Prev;
        var dx2p = Math.abs(this.GetDx(btmPt2.Pt, p.Pt));
        for (p = btmPt2.Next; ClipperLib.IntPoint.op_Equality(p.Pt, btmPt2.Pt) && p !== btmPt2; )
          p = p.Next;
        var dx2n = Math.abs(this.GetDx(btmPt2.Pt, p.Pt));
        return Math.max(dx1p, dx1n) === Math.max(dx2p, dx2n) && Math.min(dx1p, dx1n) === Math.min(dx2p, dx2n) ? this.Area(btmPt1) > 0 : dx1p >= dx2p && dx1p >= dx2n || dx1n >= dx2p && dx1n >= dx2n;
      }, ClipperLib.Clipper.prototype.GetBottomPt = function(pp) {
        for (var dups = null, p = pp.Next; p !== pp; )
          p.Pt.Y > pp.Pt.Y ? (pp = p, dups = null) : p.Pt.Y === pp.Pt.Y && p.Pt.X <= pp.Pt.X && (p.Pt.X < pp.Pt.X ? (dups = null, pp = p) : p.Next !== pp && p.Prev !== pp && (dups = p)), p = p.Next;
        if (dups !== null)
          for (; dups !== p; )
            for (this.FirstIsBottomPt(p, dups) || (pp = dups), dups = dups.Next; ClipperLib.IntPoint.op_Inequality(dups.Pt, pp.Pt); )
              dups = dups.Next;
        return pp;
      }, ClipperLib.Clipper.prototype.GetLowermostRec = function(outRec1, outRec2) {
        outRec1.BottomPt === null && (outRec1.BottomPt = this.GetBottomPt(outRec1.Pts)), outRec2.BottomPt === null && (outRec2.BottomPt = this.GetBottomPt(outRec2.Pts));
        var bPt1 = outRec1.BottomPt, bPt2 = outRec2.BottomPt;
        return bPt1.Pt.Y > bPt2.Pt.Y ? outRec1 : bPt1.Pt.Y < bPt2.Pt.Y ? outRec2 : bPt1.Pt.X < bPt2.Pt.X ? outRec1 : bPt1.Pt.X > bPt2.Pt.X || bPt1.Next === bPt1 ? outRec2 : bPt2.Next === bPt2 || this.FirstIsBottomPt(bPt1, bPt2) ? outRec1 : outRec2;
      }, ClipperLib.Clipper.prototype.OutRec1RightOfOutRec2 = function(outRec1, outRec2) {
        do
          if (outRec1 = outRec1.FirstLeft, outRec1 === outRec2)
            return !0;
        while (outRec1 !== null);
        return !1;
      }, ClipperLib.Clipper.prototype.GetOutRec = function(idx) {
        for (var outrec = this.m_PolyOuts[idx]; outrec !== this.m_PolyOuts[outrec.Idx]; )
          outrec = this.m_PolyOuts[outrec.Idx];
        return outrec;
      }, ClipperLib.Clipper.prototype.AppendPolygon = function(e1, e2) {
        var outRec1 = this.m_PolyOuts[e1.OutIdx], outRec2 = this.m_PolyOuts[e2.OutIdx], holeStateRec;
        this.OutRec1RightOfOutRec2(outRec1, outRec2) ? holeStateRec = outRec2 : this.OutRec1RightOfOutRec2(outRec2, outRec1) ? holeStateRec = outRec1 : holeStateRec = this.GetLowermostRec(outRec1, outRec2);
        var p1_lft = outRec1.Pts, p1_rt = p1_lft.Prev, p2_lft = outRec2.Pts, p2_rt = p2_lft.Prev;
        e1.Side === ClipperLib.EdgeSide.esLeft ? e2.Side === ClipperLib.EdgeSide.esLeft ? (this.ReversePolyPtLinks(p2_lft), p2_lft.Next = p1_lft, p1_lft.Prev = p2_lft, p1_rt.Next = p2_rt, p2_rt.Prev = p1_rt, outRec1.Pts = p2_rt) : (p2_rt.Next = p1_lft, p1_lft.Prev = p2_rt, p2_lft.Prev = p1_rt, p1_rt.Next = p2_lft, outRec1.Pts = p2_lft) : e2.Side === ClipperLib.EdgeSide.esRight ? (this.ReversePolyPtLinks(p2_lft), p1_rt.Next = p2_rt, p2_rt.Prev = p1_rt, p2_lft.Next = p1_lft, p1_lft.Prev = p2_lft) : (p1_rt.Next = p2_lft, p2_lft.Prev = p1_rt, p1_lft.Prev = p2_rt, p2_rt.Next = p1_lft), outRec1.BottomPt = null, holeStateRec === outRec2 && (outRec2.FirstLeft !== outRec1 && (outRec1.FirstLeft = outRec2.FirstLeft), outRec1.IsHole = outRec2.IsHole), outRec2.Pts = null, outRec2.BottomPt = null, outRec2.FirstLeft = outRec1;
        var OKIdx = e1.OutIdx, ObsoleteIdx = e2.OutIdx;
        e1.OutIdx = -1, e2.OutIdx = -1;
        for (var e = this.m_ActiveEdges; e !== null; ) {
          if (e.OutIdx === ObsoleteIdx) {
            e.OutIdx = OKIdx, e.Side = e1.Side;
            break;
          }
          e = e.NextInAEL;
        }
        outRec2.Idx = outRec1.Idx;
      }, ClipperLib.Clipper.prototype.ReversePolyPtLinks = function(pp) {
        if (pp !== null) {
          var pp1, pp2;
          pp1 = pp;
          do
            pp2 = pp1.Next, pp1.Next = pp1.Prev, pp1.Prev = pp2, pp1 = pp2;
          while (pp1 !== pp);
        }
      }, ClipperLib.Clipper.SwapSides = function(edge1, edge2) {
        var side = edge1.Side;
        edge1.Side = edge2.Side, edge2.Side = side;
      }, ClipperLib.Clipper.SwapPolyIndexes = function(edge1, edge2) {
        var outIdx = edge1.OutIdx;
        edge1.OutIdx = edge2.OutIdx, edge2.OutIdx = outIdx;
      }, ClipperLib.Clipper.prototype.IntersectEdges = function(e1, e2, pt) {
        var e1Contributing = e1.OutIdx >= 0, e2Contributing = e2.OutIdx >= 0;
        if (ClipperLib.use_xyz && this.SetZ(pt, e1, e2), ClipperLib.use_lines && (e1.WindDelta === 0 || e2.WindDelta === 0)) {
          if (e1.WindDelta === 0 && e2.WindDelta === 0) return;
          e1.PolyTyp === e2.PolyTyp && e1.WindDelta !== e2.WindDelta && this.m_ClipType === ClipperLib.ClipType.ctUnion ? e1.WindDelta === 0 ? e2Contributing && (this.AddOutPt(e1, pt), e1Contributing && (e1.OutIdx = -1)) : e1Contributing && (this.AddOutPt(e2, pt), e2Contributing && (e2.OutIdx = -1)) : e1.PolyTyp !== e2.PolyTyp && (e1.WindDelta === 0 && Math.abs(e2.WindCnt) === 1 && (this.m_ClipType !== ClipperLib.ClipType.ctUnion || e2.WindCnt2 === 0) ? (this.AddOutPt(e1, pt), e1Contributing && (e1.OutIdx = -1)) : e2.WindDelta === 0 && Math.abs(e1.WindCnt) === 1 && (this.m_ClipType !== ClipperLib.ClipType.ctUnion || e1.WindCnt2 === 0) && (this.AddOutPt(e2, pt), e2Contributing && (e2.OutIdx = -1)));
          return;
        }
        if (e1.PolyTyp === e2.PolyTyp)
          if (this.IsEvenOddFillType(e1)) {
            var oldE1WindCnt = e1.WindCnt;
            e1.WindCnt = e2.WindCnt, e2.WindCnt = oldE1WindCnt;
          } else
            e1.WindCnt + e2.WindDelta === 0 ? e1.WindCnt = -e1.WindCnt : e1.WindCnt += e2.WindDelta, e2.WindCnt - e1.WindDelta === 0 ? e2.WindCnt = -e2.WindCnt : e2.WindCnt -= e1.WindDelta;
        else
          this.IsEvenOddFillType(e2) ? e1.WindCnt2 = e1.WindCnt2 === 0 ? 1 : 0 : e1.WindCnt2 += e2.WindDelta, this.IsEvenOddFillType(e1) ? e2.WindCnt2 = e2.WindCnt2 === 0 ? 1 : 0 : e2.WindCnt2 -= e1.WindDelta;
        var e1FillType, e2FillType, e1FillType2, e2FillType2;
        e1.PolyTyp === ClipperLib.PolyType.ptSubject ? (e1FillType = this.m_SubjFillType, e1FillType2 = this.m_ClipFillType) : (e1FillType = this.m_ClipFillType, e1FillType2 = this.m_SubjFillType), e2.PolyTyp === ClipperLib.PolyType.ptSubject ? (e2FillType = this.m_SubjFillType, e2FillType2 = this.m_ClipFillType) : (e2FillType = this.m_ClipFillType, e2FillType2 = this.m_SubjFillType);
        var e1Wc, e2Wc;
        switch (e1FillType) {
          case ClipperLib.PolyFillType.pftPositive:
            e1Wc = e1.WindCnt;
            break;
          case ClipperLib.PolyFillType.pftNegative:
            e1Wc = -e1.WindCnt;
            break;
          default:
            e1Wc = Math.abs(e1.WindCnt);
            break;
        }
        switch (e2FillType) {
          case ClipperLib.PolyFillType.pftPositive:
            e2Wc = e2.WindCnt;
            break;
          case ClipperLib.PolyFillType.pftNegative:
            e2Wc = -e2.WindCnt;
            break;
          default:
            e2Wc = Math.abs(e2.WindCnt);
            break;
        }
        if (e1Contributing && e2Contributing)
          e1Wc !== 0 && e1Wc !== 1 || e2Wc !== 0 && e2Wc !== 1 || e1.PolyTyp !== e2.PolyTyp && this.m_ClipType !== ClipperLib.ClipType.ctXor ? this.AddLocalMaxPoly(e1, e2, pt) : (this.AddOutPt(e1, pt), this.AddOutPt(e2, pt), ClipperLib.Clipper.SwapSides(e1, e2), ClipperLib.Clipper.SwapPolyIndexes(e1, e2));
        else if (e1Contributing)
          (e2Wc === 0 || e2Wc === 1) && (this.AddOutPt(e1, pt), ClipperLib.Clipper.SwapSides(e1, e2), ClipperLib.Clipper.SwapPolyIndexes(e1, e2));
        else if (e2Contributing)
          (e1Wc === 0 || e1Wc === 1) && (this.AddOutPt(e2, pt), ClipperLib.Clipper.SwapSides(e1, e2), ClipperLib.Clipper.SwapPolyIndexes(e1, e2));
        else if ((e1Wc === 0 || e1Wc === 1) && (e2Wc === 0 || e2Wc === 1)) {
          var e1Wc2, e2Wc2;
          switch (e1FillType2) {
            case ClipperLib.PolyFillType.pftPositive:
              e1Wc2 = e1.WindCnt2;
              break;
            case ClipperLib.PolyFillType.pftNegative:
              e1Wc2 = -e1.WindCnt2;
              break;
            default:
              e1Wc2 = Math.abs(e1.WindCnt2);
              break;
          }
          switch (e2FillType2) {
            case ClipperLib.PolyFillType.pftPositive:
              e2Wc2 = e2.WindCnt2;
              break;
            case ClipperLib.PolyFillType.pftNegative:
              e2Wc2 = -e2.WindCnt2;
              break;
            default:
              e2Wc2 = Math.abs(e2.WindCnt2);
              break;
          }
          if (e1.PolyTyp !== e2.PolyTyp)
            this.AddLocalMinPoly(e1, e2, pt);
          else if (e1Wc === 1 && e2Wc === 1)
            switch (this.m_ClipType) {
              case ClipperLib.ClipType.ctIntersection:
                e1Wc2 > 0 && e2Wc2 > 0 && this.AddLocalMinPoly(e1, e2, pt);
                break;
              case ClipperLib.ClipType.ctUnion:
                e1Wc2 <= 0 && e2Wc2 <= 0 && this.AddLocalMinPoly(e1, e2, pt);
                break;
              case ClipperLib.ClipType.ctDifference:
                (e1.PolyTyp === ClipperLib.PolyType.ptClip && e1Wc2 > 0 && e2Wc2 > 0 || e1.PolyTyp === ClipperLib.PolyType.ptSubject && e1Wc2 <= 0 && e2Wc2 <= 0) && this.AddLocalMinPoly(e1, e2, pt);
                break;
              case ClipperLib.ClipType.ctXor:
                this.AddLocalMinPoly(e1, e2, pt);
                break;
            }
          else
            ClipperLib.Clipper.SwapSides(e1, e2);
        }
      }, ClipperLib.Clipper.prototype.DeleteFromSEL = function(e) {
        var SelPrev = e.PrevInSEL, SelNext = e.NextInSEL;
        SelPrev === null && SelNext === null && e !== this.m_SortedEdges || (SelPrev !== null ? SelPrev.NextInSEL = SelNext : this.m_SortedEdges = SelNext, SelNext !== null && (SelNext.PrevInSEL = SelPrev), e.NextInSEL = null, e.PrevInSEL = null);
      }, ClipperLib.Clipper.prototype.ProcessHorizontals = function() {
        for (var horzEdge = {}; this.PopEdgeFromSEL(horzEdge); )
          this.ProcessHorizontal(horzEdge.v);
      }, ClipperLib.Clipper.prototype.GetHorzDirection = function(HorzEdge, $var) {
        HorzEdge.Bot.X < HorzEdge.Top.X ? ($var.Left = HorzEdge.Bot.X, $var.Right = HorzEdge.Top.X, $var.Dir = ClipperLib.Direction.dLeftToRight) : ($var.Left = HorzEdge.Top.X, $var.Right = HorzEdge.Bot.X, $var.Dir = ClipperLib.Direction.dRightToLeft);
      }, ClipperLib.Clipper.prototype.ProcessHorizontal = function(horzEdge) {
        var $var = {
          Dir: null,
          Left: null,
          Right: null
        };
        this.GetHorzDirection(horzEdge, $var);
        for (var dir = $var.Dir, horzLeft = $var.Left, horzRight = $var.Right, IsOpen = horzEdge.WindDelta === 0, eLastHorz = horzEdge, eMaxPair = null; eLastHorz.NextInLML !== null && ClipperLib.ClipperBase.IsHorizontal(eLastHorz.NextInLML); )
          eLastHorz = eLastHorz.NextInLML;
        eLastHorz.NextInLML === null && (eMaxPair = this.GetMaximaPair(eLastHorz));
        var currMax = this.m_Maxima;
        if (currMax !== null)
          if (dir === ClipperLib.Direction.dLeftToRight) {
            for (; currMax !== null && currMax.X <= horzEdge.Bot.X; )
              currMax = currMax.Next;
            currMax !== null && currMax.X >= eLastHorz.Top.X && (currMax = null);
          } else {
            for (; currMax.Next !== null && currMax.Next.X < horzEdge.Bot.X; )
              currMax = currMax.Next;
            currMax.X <= eLastHorz.Top.X && (currMax = null);
          }
        for (var op1 = null; ; ) {
          for (var IsLastHorz = horzEdge === eLastHorz, e = this.GetNextInAEL(horzEdge, dir); e !== null; ) {
            if (currMax !== null)
              if (dir === ClipperLib.Direction.dLeftToRight)
                for (; currMax !== null && currMax.X < e.Curr.X; )
                  horzEdge.OutIdx >= 0 && !IsOpen && this.AddOutPt(horzEdge, new ClipperLib.IntPoint2(currMax.X, horzEdge.Bot.Y)), currMax = currMax.Next;
              else
                for (; currMax !== null && currMax.X > e.Curr.X; )
                  horzEdge.OutIdx >= 0 && !IsOpen && this.AddOutPt(horzEdge, new ClipperLib.IntPoint2(currMax.X, horzEdge.Bot.Y)), currMax = currMax.Prev;
            if (dir === ClipperLib.Direction.dLeftToRight && e.Curr.X > horzRight || dir === ClipperLib.Direction.dRightToLeft && e.Curr.X < horzLeft || e.Curr.X === horzEdge.Top.X && horzEdge.NextInLML !== null && e.Dx < horzEdge.NextInLML.Dx)
              break;
            if (horzEdge.OutIdx >= 0 && !IsOpen) {
              ClipperLib.use_xyz && (dir === ClipperLib.Direction.dLeftToRight ? this.SetZ(e.Curr, horzEdge, e) : this.SetZ(e.Curr, e, horzEdge)), op1 = this.AddOutPt(horzEdge, e.Curr);
              for (var eNextHorz = this.m_SortedEdges; eNextHorz !== null; ) {
                if (eNextHorz.OutIdx >= 0 && this.HorzSegmentsOverlap(horzEdge.Bot.X, horzEdge.Top.X, eNextHorz.Bot.X, eNextHorz.Top.X)) {
                  var op2 = this.GetLastOutPt(eNextHorz);
                  this.AddJoin(op2, op1, eNextHorz.Top);
                }
                eNextHorz = eNextHorz.NextInSEL;
              }
              this.AddGhostJoin(op1, horzEdge.Bot);
            }
            if (e === eMaxPair && IsLastHorz) {
              horzEdge.OutIdx >= 0 && this.AddLocalMaxPoly(horzEdge, eMaxPair, horzEdge.Top), this.DeleteFromAEL(horzEdge), this.DeleteFromAEL(eMaxPair);
              return;
            }
            if (dir === ClipperLib.Direction.dLeftToRight) {
              var Pt = new ClipperLib.IntPoint2(e.Curr.X, horzEdge.Curr.Y);
              this.IntersectEdges(horzEdge, e, Pt);
            } else {
              var Pt = new ClipperLib.IntPoint2(e.Curr.X, horzEdge.Curr.Y);
              this.IntersectEdges(e, horzEdge, Pt);
            }
            var eNext = this.GetNextInAEL(e, dir);
            this.SwapPositionsInAEL(horzEdge, e), e = eNext;
          }
          if (horzEdge.NextInLML === null || !ClipperLib.ClipperBase.IsHorizontal(horzEdge.NextInLML))
            break;
          horzEdge = this.UpdateEdgeIntoAEL(horzEdge), horzEdge.OutIdx >= 0 && this.AddOutPt(horzEdge, horzEdge.Bot), $var = {
            Dir: dir,
            Left: horzLeft,
            Right: horzRight
          }, this.GetHorzDirection(horzEdge, $var), dir = $var.Dir, horzLeft = $var.Left, horzRight = $var.Right;
        }
        if (horzEdge.OutIdx >= 0 && op1 === null) {
          op1 = this.GetLastOutPt(horzEdge);
          for (var eNextHorz = this.m_SortedEdges; eNextHorz !== null; ) {
            if (eNextHorz.OutIdx >= 0 && this.HorzSegmentsOverlap(horzEdge.Bot.X, horzEdge.Top.X, eNextHorz.Bot.X, eNextHorz.Top.X)) {
              var op2 = this.GetLastOutPt(eNextHorz);
              this.AddJoin(op2, op1, eNextHorz.Top);
            }
            eNextHorz = eNextHorz.NextInSEL;
          }
          this.AddGhostJoin(op1, horzEdge.Top);
        }
        if (horzEdge.NextInLML !== null)
          if (horzEdge.OutIdx >= 0) {
            if (op1 = this.AddOutPt(horzEdge, horzEdge.Top), horzEdge = this.UpdateEdgeIntoAEL(horzEdge), horzEdge.WindDelta === 0)
              return;
            var ePrev = horzEdge.PrevInAEL, eNext = horzEdge.NextInAEL;
            if (ePrev !== null && ePrev.Curr.X === horzEdge.Bot.X && ePrev.Curr.Y === horzEdge.Bot.Y && ePrev.WindDelta === 0 && ePrev.OutIdx >= 0 && ePrev.Curr.Y > ePrev.Top.Y && ClipperLib.ClipperBase.SlopesEqual3(horzEdge, ePrev, this.m_UseFullRange)) {
              var op2 = this.AddOutPt(ePrev, horzEdge.Bot);
              this.AddJoin(op1, op2, horzEdge.Top);
            } else if (eNext !== null && eNext.Curr.X === horzEdge.Bot.X && eNext.Curr.Y === horzEdge.Bot.Y && eNext.WindDelta !== 0 && eNext.OutIdx >= 0 && eNext.Curr.Y > eNext.Top.Y && ClipperLib.ClipperBase.SlopesEqual3(horzEdge, eNext, this.m_UseFullRange)) {
              var op2 = this.AddOutPt(eNext, horzEdge.Bot);
              this.AddJoin(op1, op2, horzEdge.Top);
            }
          } else
            horzEdge = this.UpdateEdgeIntoAEL(horzEdge);
        else
          horzEdge.OutIdx >= 0 && this.AddOutPt(horzEdge, horzEdge.Top), this.DeleteFromAEL(horzEdge);
      }, ClipperLib.Clipper.prototype.GetNextInAEL = function(e, Direction) {
        return Direction === ClipperLib.Direction.dLeftToRight ? e.NextInAEL : e.PrevInAEL;
      }, ClipperLib.Clipper.prototype.IsMinima = function(e) {
        return e !== null && e.Prev.NextInLML !== e && e.Next.NextInLML !== e;
      }, ClipperLib.Clipper.prototype.IsMaxima = function(e, Y) {
        return e !== null && e.Top.Y === Y && e.NextInLML === null;
      }, ClipperLib.Clipper.prototype.IsIntermediate = function(e, Y) {
        return e.Top.Y === Y && e.NextInLML !== null;
      }, ClipperLib.Clipper.prototype.GetMaximaPair = function(e) {
        return ClipperLib.IntPoint.op_Equality(e.Next.Top, e.Top) && e.Next.NextInLML === null ? e.Next : ClipperLib.IntPoint.op_Equality(e.Prev.Top, e.Top) && e.Prev.NextInLML === null ? e.Prev : null;
      }, ClipperLib.Clipper.prototype.GetMaximaPairEx = function(e) {
        var result = this.GetMaximaPair(e);
        return result === null || result.OutIdx === ClipperLib.ClipperBase.Skip || result.NextInAEL === result.PrevInAEL && !ClipperLib.ClipperBase.IsHorizontal(result) ? null : result;
      }, ClipperLib.Clipper.prototype.ProcessIntersections = function(topY) {
        if (this.m_ActiveEdges === null)
          return !0;
        try {
          if (this.BuildIntersectList(topY), this.m_IntersectList.length === 0)
            return !0;
          if (this.m_IntersectList.length === 1 || this.FixupIntersectionOrder())
            this.ProcessIntersectList();
          else
            return !1;
        } catch {
          this.m_SortedEdges = null, this.m_IntersectList.length = 0, ClipperLib.Error("ProcessIntersections error");
        }
        return this.m_SortedEdges = null, !0;
      }, ClipperLib.Clipper.prototype.BuildIntersectList = function(topY) {
        if (this.m_ActiveEdges !== null) {
          var e = this.m_ActiveEdges;
          for (this.m_SortedEdges = e; e !== null; )
            e.PrevInSEL = e.PrevInAEL, e.NextInSEL = e.NextInAEL, e.Curr.X = ClipperLib.Clipper.TopX(e, topY), e = e.NextInAEL;
          for (var isModified = !0; isModified && this.m_SortedEdges !== null; ) {
            for (isModified = !1, e = this.m_SortedEdges; e.NextInSEL !== null; ) {
              var eNext = e.NextInSEL, pt = new ClipperLib.IntPoint0();
              if (e.Curr.X > eNext.Curr.X) {
                this.IntersectPoint(e, eNext, pt), pt.Y < topY && (pt = new ClipperLib.IntPoint2(ClipperLib.Clipper.TopX(e, topY), topY));
                var newNode = new ClipperLib.IntersectNode();
                newNode.Edge1 = e, newNode.Edge2 = eNext, newNode.Pt.X = pt.X, newNode.Pt.Y = pt.Y, ClipperLib.use_xyz && (newNode.Pt.Z = pt.Z), this.m_IntersectList.push(newNode), this.SwapPositionsInSEL(e, eNext), isModified = !0;
              } else
                e = eNext;
            }
            if (e.PrevInSEL !== null)
              e.PrevInSEL.NextInSEL = null;
            else
              break;
          }
          this.m_SortedEdges = null;
        }
      }, ClipperLib.Clipper.prototype.EdgesAdjacent = function(inode) {
        return inode.Edge1.NextInSEL === inode.Edge2 || inode.Edge1.PrevInSEL === inode.Edge2;
      }, ClipperLib.Clipper.IntersectNodeSort = function(node1, node2) {
        return node2.Pt.Y - node1.Pt.Y;
      }, ClipperLib.Clipper.prototype.FixupIntersectionOrder = function() {
        this.m_IntersectList.sort(this.m_IntersectNodeComparer), this.CopyAELToSEL();
        for (var cnt = this.m_IntersectList.length, i = 0; i < cnt; i++) {
          if (!this.EdgesAdjacent(this.m_IntersectList[i])) {
            for (var j = i + 1; j < cnt && !this.EdgesAdjacent(this.m_IntersectList[j]); )
              j++;
            if (j === cnt)
              return !1;
            var tmp = this.m_IntersectList[i];
            this.m_IntersectList[i] = this.m_IntersectList[j], this.m_IntersectList[j] = tmp;
          }
          this.SwapPositionsInSEL(this.m_IntersectList[i].Edge1, this.m_IntersectList[i].Edge2);
        }
        return !0;
      }, ClipperLib.Clipper.prototype.ProcessIntersectList = function() {
        for (var i = 0, ilen = this.m_IntersectList.length; i < ilen; i++) {
          var iNode = this.m_IntersectList[i];
          this.IntersectEdges(iNode.Edge1, iNode.Edge2, iNode.Pt), this.SwapPositionsInAEL(iNode.Edge1, iNode.Edge2);
        }
        this.m_IntersectList.length = 0;
      };
      var R1 = function(a) {
        return a < 0 ? Math.ceil(a - 0.5) : Math.round(a);
      }, R2 = function(a) {
        return a < 0 ? Math.ceil(a - 0.5) : Math.floor(a + 0.5);
      }, R3 = function(a) {
        return a < 0 ? -Math.round(Math.abs(a)) : Math.round(a);
      }, R4 = function(a) {
        return a < 0 ? (a -= 0.5, a < -2147483648 ? Math.ceil(a) : a | 0) : (a += 0.5, a > 2147483647 ? Math.floor(a) : a | 0);
      };
      browser.msie ? ClipperLib.Clipper.Round = R1 : browser.chromium ? ClipperLib.Clipper.Round = R3 : browser.safari ? ClipperLib.Clipper.Round = R4 : ClipperLib.Clipper.Round = R2, ClipperLib.Clipper.TopX = function(edge, currentY) {
        return currentY === edge.Top.Y ? edge.Top.X : edge.Bot.X + ClipperLib.Clipper.Round(edge.Dx * (currentY - edge.Bot.Y));
      }, ClipperLib.Clipper.prototype.IntersectPoint = function(edge1, edge2, ip) {
        ip.X = 0, ip.Y = 0;
        var b1, b2;
        if (edge1.Dx === edge2.Dx) {
          ip.Y = edge1.Curr.Y, ip.X = ClipperLib.Clipper.TopX(edge1, ip.Y);
          return;
        }
        if (edge1.Delta.X === 0)
          ip.X = edge1.Bot.X, ClipperLib.ClipperBase.IsHorizontal(edge2) ? ip.Y = edge2.Bot.Y : (b2 = edge2.Bot.Y - edge2.Bot.X / edge2.Dx, ip.Y = ClipperLib.Clipper.Round(ip.X / edge2.Dx + b2));
        else if (edge2.Delta.X === 0)
          ip.X = edge2.Bot.X, ClipperLib.ClipperBase.IsHorizontal(edge1) ? ip.Y = edge1.Bot.Y : (b1 = edge1.Bot.Y - edge1.Bot.X / edge1.Dx, ip.Y = ClipperLib.Clipper.Round(ip.X / edge1.Dx + b1));
        else {
          b1 = edge1.Bot.X - edge1.Bot.Y * edge1.Dx, b2 = edge2.Bot.X - edge2.Bot.Y * edge2.Dx;
          var q = (b2 - b1) / (edge1.Dx - edge2.Dx);
          ip.Y = ClipperLib.Clipper.Round(q), Math.abs(edge1.Dx) < Math.abs(edge2.Dx) ? ip.X = ClipperLib.Clipper.Round(edge1.Dx * q + b1) : ip.X = ClipperLib.Clipper.Round(edge2.Dx * q + b2);
        }
        if (ip.Y < edge1.Top.Y || ip.Y < edge2.Top.Y) {
          if (edge1.Top.Y > edge2.Top.Y)
            return ip.Y = edge1.Top.Y, ip.X = ClipperLib.Clipper.TopX(edge2, edge1.Top.Y), ip.X < edge1.Top.X;
          ip.Y = edge2.Top.Y, Math.abs(edge1.Dx) < Math.abs(edge2.Dx) ? ip.X = ClipperLib.Clipper.TopX(edge1, ip.Y) : ip.X = ClipperLib.Clipper.TopX(edge2, ip.Y);
        }
        ip.Y > edge1.Curr.Y && (ip.Y = edge1.Curr.Y, Math.abs(edge1.Dx) > Math.abs(edge2.Dx) ? ip.X = ClipperLib.Clipper.TopX(edge2, ip.Y) : ip.X = ClipperLib.Clipper.TopX(edge1, ip.Y));
      }, ClipperLib.Clipper.prototype.ProcessEdgesAtTopOfScanbeam = function(topY) {
        for (var e = this.m_ActiveEdges; e !== null; ) {
          var IsMaximaEdge = this.IsMaxima(e, topY);
          if (IsMaximaEdge) {
            var eMaxPair = this.GetMaximaPairEx(e);
            IsMaximaEdge = eMaxPair === null || !ClipperLib.ClipperBase.IsHorizontal(eMaxPair);
          }
          if (IsMaximaEdge) {
            this.StrictlySimple && this.InsertMaxima(e.Top.X);
            var ePrev = e.PrevInAEL;
            this.DoMaxima(e), ePrev === null ? e = this.m_ActiveEdges : e = ePrev.NextInAEL;
          } else {
            if (this.IsIntermediate(e, topY) && ClipperLib.ClipperBase.IsHorizontal(e.NextInLML) ? (e = this.UpdateEdgeIntoAEL(e), e.OutIdx >= 0 && this.AddOutPt(e, e.Bot), this.AddEdgeToSEL(e)) : (e.Curr.X = ClipperLib.Clipper.TopX(e, topY), e.Curr.Y = topY), ClipperLib.use_xyz && (e.Top.Y === topY ? e.Curr.Z = e.Top.Z : e.Bot.Y === topY ? e.Curr.Z = e.Bot.Z : e.Curr.Z = 0), this.StrictlySimple) {
              var ePrev = e.PrevInAEL;
              if (e.OutIdx >= 0 && e.WindDelta !== 0 && ePrev !== null && ePrev.OutIdx >= 0 && ePrev.Curr.X === e.Curr.X && ePrev.WindDelta !== 0) {
                var ip = new ClipperLib.IntPoint1(e.Curr);
                ClipperLib.use_xyz && this.SetZ(ip, ePrev, e);
                var op = this.AddOutPt(ePrev, ip), op2 = this.AddOutPt(e, ip);
                this.AddJoin(op, op2, ip);
              }
            }
            e = e.NextInAEL;
          }
        }
        for (this.ProcessHorizontals(), this.m_Maxima = null, e = this.m_ActiveEdges; e !== null; ) {
          if (this.IsIntermediate(e, topY)) {
            var op = null;
            e.OutIdx >= 0 && (op = this.AddOutPt(e, e.Top)), e = this.UpdateEdgeIntoAEL(e);
            var ePrev = e.PrevInAEL, eNext = e.NextInAEL;
            if (ePrev !== null && ePrev.Curr.X === e.Bot.X && ePrev.Curr.Y === e.Bot.Y && op !== null && ePrev.OutIdx >= 0 && ePrev.Curr.Y === ePrev.Top.Y && ClipperLib.ClipperBase.SlopesEqual5(e.Curr, e.Top, ePrev.Curr, ePrev.Top, this.m_UseFullRange) && e.WindDelta !== 0 && ePrev.WindDelta !== 0) {
              var op2 = this.AddOutPt(ePrev2, e.Bot);
              this.AddJoin(op, op2, e.Top);
            } else if (eNext !== null && eNext.Curr.X === e.Bot.X && eNext.Curr.Y === e.Bot.Y && op !== null && eNext.OutIdx >= 0 && eNext.Curr.Y === eNext.Top.Y && ClipperLib.ClipperBase.SlopesEqual5(e.Curr, e.Top, eNext.Curr, eNext.Top, this.m_UseFullRange) && e.WindDelta !== 0 && eNext.WindDelta !== 0) {
              var op2 = this.AddOutPt(eNext, e.Bot);
              this.AddJoin(op, op2, e.Top);
            }
          }
          e = e.NextInAEL;
        }
      }, ClipperLib.Clipper.prototype.DoMaxima = function(e) {
        var eMaxPair = this.GetMaximaPairEx(e);
        if (eMaxPair === null) {
          e.OutIdx >= 0 && this.AddOutPt(e, e.Top), this.DeleteFromAEL(e);
          return;
        }
        for (var eNext = e.NextInAEL; eNext !== null && eNext !== eMaxPair; )
          this.IntersectEdges(e, eNext, e.Top), this.SwapPositionsInAEL(e, eNext), eNext = e.NextInAEL;
        e.OutIdx === -1 && eMaxPair.OutIdx === -1 ? (this.DeleteFromAEL(e), this.DeleteFromAEL(eMaxPair)) : e.OutIdx >= 0 && eMaxPair.OutIdx >= 0 ? (e.OutIdx >= 0 && this.AddLocalMaxPoly(e, eMaxPair, e.Top), this.DeleteFromAEL(e), this.DeleteFromAEL(eMaxPair)) : ClipperLib.use_lines && e.WindDelta === 0 ? (e.OutIdx >= 0 && (this.AddOutPt(e, e.Top), e.OutIdx = ClipperLib.ClipperBase.Unassigned), this.DeleteFromAEL(e), eMaxPair.OutIdx >= 0 && (this.AddOutPt(eMaxPair, e.Top), eMaxPair.OutIdx = ClipperLib.ClipperBase.Unassigned), this.DeleteFromAEL(eMaxPair)) : ClipperLib.Error("DoMaxima error");
      }, ClipperLib.Clipper.ReversePaths = function(polys) {
        for (var i = 0, len = polys.length; i < len; i++)
          polys[i].reverse();
      }, ClipperLib.Clipper.Orientation = function(poly) {
        return ClipperLib.Clipper.Area(poly) >= 0;
      }, ClipperLib.Clipper.prototype.PointCount = function(pts) {
        if (pts === null)
          return 0;
        var result = 0, p = pts;
        do
          result++, p = p.Next;
        while (p !== pts);
        return result;
      }, ClipperLib.Clipper.prototype.BuildResult = function(polyg) {
        ClipperLib.Clear(polyg);
        for (var i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++) {
          var outRec = this.m_PolyOuts[i];
          if (outRec.Pts !== null) {
            var p = outRec.Pts.Prev, cnt = this.PointCount(p);
            if (!(cnt < 2)) {
              for (var pg = new Array(cnt), j = 0; j < cnt; j++)
                pg[j] = p.Pt, p = p.Prev;
              polyg.push(pg);
            }
          }
        }
      }, ClipperLib.Clipper.prototype.BuildResult2 = function(polytree) {
        polytree.Clear();
        for (var i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++) {
          var outRec = this.m_PolyOuts[i], cnt = this.PointCount(outRec.Pts);
          if (!(outRec.IsOpen && cnt < 2 || !outRec.IsOpen && cnt < 3)) {
            this.FixHoleLinkage(outRec);
            var pn = new ClipperLib.PolyNode();
            polytree.m_AllPolys.push(pn), outRec.PolyNode = pn, pn.m_polygon.length = cnt;
            for (var op = outRec.Pts.Prev, j = 0; j < cnt; j++)
              pn.m_polygon[j] = op.Pt, op = op.Prev;
          }
        }
        for (var i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++) {
          var outRec = this.m_PolyOuts[i];
          outRec.PolyNode !== null && (outRec.IsOpen ? (outRec.PolyNode.IsOpen = !0, polytree.AddChild(outRec.PolyNode)) : outRec.FirstLeft !== null && outRec.FirstLeft.PolyNode !== null ? outRec.FirstLeft.PolyNode.AddChild(outRec.PolyNode) : polytree.AddChild(outRec.PolyNode));
        }
      }, ClipperLib.Clipper.prototype.FixupOutPolyline = function(outRec) {
        for (var pp = outRec.Pts, lastPP = pp.Prev; pp !== lastPP; )
          if (pp = pp.Next, ClipperLib.IntPoint.op_Equality(pp.Pt, pp.Prev.Pt)) {
            pp === lastPP && (lastPP = pp.Prev);
            var tmpPP = pp.Prev;
            tmpPP.Next = pp.Next, pp.Next.Prev = tmpPP, pp = tmpPP;
          }
        pp === pp.Prev && (outRec.Pts = null);
      }, ClipperLib.Clipper.prototype.FixupOutPolygon = function(outRec) {
        var lastOK = null;
        outRec.BottomPt = null;
        for (var pp = outRec.Pts, preserveCol = this.PreserveCollinear || this.StrictlySimple; ; ) {
          if (pp.Prev === pp || pp.Prev === pp.Next) {
            outRec.Pts = null;
            return;
          }
          if (ClipperLib.IntPoint.op_Equality(pp.Pt, pp.Next.Pt) || ClipperLib.IntPoint.op_Equality(pp.Pt, pp.Prev.Pt) || ClipperLib.ClipperBase.SlopesEqual4(pp.Prev.Pt, pp.Pt, pp.Next.Pt, this.m_UseFullRange) && (!preserveCol || !this.Pt2IsBetweenPt1AndPt3(pp.Prev.Pt, pp.Pt, pp.Next.Pt)))
            lastOK = null, pp.Prev.Next = pp.Next, pp.Next.Prev = pp.Prev, pp = pp.Prev;
          else {
            if (pp === lastOK)
              break;
            lastOK === null && (lastOK = pp), pp = pp.Next;
          }
        }
        outRec.Pts = pp;
      }, ClipperLib.Clipper.prototype.DupOutPt = function(outPt, InsertAfter) {
        var result = new ClipperLib.OutPt();
        return result.Pt.X = outPt.Pt.X, result.Pt.Y = outPt.Pt.Y, ClipperLib.use_xyz && (result.Pt.Z = outPt.Pt.Z), result.Idx = outPt.Idx, InsertAfter ? (result.Next = outPt.Next, result.Prev = outPt, outPt.Next.Prev = result, outPt.Next = result) : (result.Prev = outPt.Prev, result.Next = outPt, outPt.Prev.Next = result, outPt.Prev = result), result;
      }, ClipperLib.Clipper.prototype.GetOverlap = function(a1, a2, b1, b2, $val) {
        return a1 < a2 ? b1 < b2 ? ($val.Left = Math.max(a1, b1), $val.Right = Math.min(a2, b2)) : ($val.Left = Math.max(a1, b2), $val.Right = Math.min(a2, b1)) : b1 < b2 ? ($val.Left = Math.max(a2, b1), $val.Right = Math.min(a1, b2)) : ($val.Left = Math.max(a2, b2), $val.Right = Math.min(a1, b1)), $val.Left < $val.Right;
      }, ClipperLib.Clipper.prototype.JoinHorz = function(op1, op1b, op2, op2b, Pt, DiscardLeft) {
        var Dir1 = op1.Pt.X > op1b.Pt.X ? ClipperLib.Direction.dRightToLeft : ClipperLib.Direction.dLeftToRight, Dir2 = op2.Pt.X > op2b.Pt.X ? ClipperLib.Direction.dRightToLeft : ClipperLib.Direction.dLeftToRight;
        if (Dir1 === Dir2)
          return !1;
        if (Dir1 === ClipperLib.Direction.dLeftToRight) {
          for (; op1.Next.Pt.X <= Pt.X && op1.Next.Pt.X >= op1.Pt.X && op1.Next.Pt.Y === Pt.Y; )
            op1 = op1.Next;
          DiscardLeft && op1.Pt.X !== Pt.X && (op1 = op1.Next), op1b = this.DupOutPt(op1, !DiscardLeft), ClipperLib.IntPoint.op_Inequality(op1b.Pt, Pt) && (op1 = op1b, op1.Pt.X = Pt.X, op1.Pt.Y = Pt.Y, ClipperLib.use_xyz && (op1.Pt.Z = Pt.Z), op1b = this.DupOutPt(op1, !DiscardLeft));
        } else {
          for (; op1.Next.Pt.X >= Pt.X && op1.Next.Pt.X <= op1.Pt.X && op1.Next.Pt.Y === Pt.Y; )
            op1 = op1.Next;
          !DiscardLeft && op1.Pt.X !== Pt.X && (op1 = op1.Next), op1b = this.DupOutPt(op1, DiscardLeft), ClipperLib.IntPoint.op_Inequality(op1b.Pt, Pt) && (op1 = op1b, op1.Pt.X = Pt.X, op1.Pt.Y = Pt.Y, ClipperLib.use_xyz && (op1.Pt.Z = Pt.Z), op1b = this.DupOutPt(op1, DiscardLeft));
        }
        if (Dir2 === ClipperLib.Direction.dLeftToRight) {
          for (; op2.Next.Pt.X <= Pt.X && op2.Next.Pt.X >= op2.Pt.X && op2.Next.Pt.Y === Pt.Y; )
            op2 = op2.Next;
          DiscardLeft && op2.Pt.X !== Pt.X && (op2 = op2.Next), op2b = this.DupOutPt(op2, !DiscardLeft), ClipperLib.IntPoint.op_Inequality(op2b.Pt, Pt) && (op2 = op2b, op2.Pt.X = Pt.X, op2.Pt.Y = Pt.Y, ClipperLib.use_xyz && (op2.Pt.Z = Pt.Z), op2b = this.DupOutPt(op2, !DiscardLeft));
        } else {
          for (; op2.Next.Pt.X >= Pt.X && op2.Next.Pt.X <= op2.Pt.X && op2.Next.Pt.Y === Pt.Y; )
            op2 = op2.Next;
          !DiscardLeft && op2.Pt.X !== Pt.X && (op2 = op2.Next), op2b = this.DupOutPt(op2, DiscardLeft), ClipperLib.IntPoint.op_Inequality(op2b.Pt, Pt) && (op2 = op2b, op2.Pt.X = Pt.X, op2.Pt.Y = Pt.Y, ClipperLib.use_xyz && (op2.Pt.Z = Pt.Z), op2b = this.DupOutPt(op2, DiscardLeft));
        }
        return Dir1 === ClipperLib.Direction.dLeftToRight === DiscardLeft ? (op1.Prev = op2, op2.Next = op1, op1b.Next = op2b, op2b.Prev = op1b) : (op1.Next = op2, op2.Prev = op1, op1b.Prev = op2b, op2b.Next = op1b), !0;
      }, ClipperLib.Clipper.prototype.JoinPoints = function(j, outRec1, outRec2) {
        var op1 = j.OutPt1, op1b = new ClipperLib.OutPt(), op2 = j.OutPt2, op2b = new ClipperLib.OutPt(), isHorizontal = j.OutPt1.Pt.Y === j.OffPt.Y;
        if (isHorizontal && ClipperLib.IntPoint.op_Equality(j.OffPt, j.OutPt1.Pt) && ClipperLib.IntPoint.op_Equality(j.OffPt, j.OutPt2.Pt)) {
          if (outRec1 !== outRec2) return !1;
          for (op1b = j.OutPt1.Next; op1b !== op1 && ClipperLib.IntPoint.op_Equality(op1b.Pt, j.OffPt); )
            op1b = op1b.Next;
          var reverse1 = op1b.Pt.Y > j.OffPt.Y;
          for (op2b = j.OutPt2.Next; op2b !== op2 && ClipperLib.IntPoint.op_Equality(op2b.Pt, j.OffPt); )
            op2b = op2b.Next;
          var reverse2 = op2b.Pt.Y > j.OffPt.Y;
          return reverse1 === reverse2 ? !1 : reverse1 ? (op1b = this.DupOutPt(op1, !1), op2b = this.DupOutPt(op2, !0), op1.Prev = op2, op2.Next = op1, op1b.Next = op2b, op2b.Prev = op1b, j.OutPt1 = op1, j.OutPt2 = op1b, !0) : (op1b = this.DupOutPt(op1, !0), op2b = this.DupOutPt(op2, !1), op1.Next = op2, op2.Prev = op1, op1b.Prev = op2b, op2b.Next = op1b, j.OutPt1 = op1, j.OutPt2 = op1b, !0);
        } else if (isHorizontal) {
          for (op1b = op1; op1.Prev.Pt.Y === op1.Pt.Y && op1.Prev !== op1b && op1.Prev !== op2; )
            op1 = op1.Prev;
          for (; op1b.Next.Pt.Y === op1b.Pt.Y && op1b.Next !== op1 && op1b.Next !== op2; )
            op1b = op1b.Next;
          if (op1b.Next === op1 || op1b.Next === op2)
            return !1;
          for (op2b = op2; op2.Prev.Pt.Y === op2.Pt.Y && op2.Prev !== op2b && op2.Prev !== op1b; )
            op2 = op2.Prev;
          for (; op2b.Next.Pt.Y === op2b.Pt.Y && op2b.Next !== op2 && op2b.Next !== op1; )
            op2b = op2b.Next;
          if (op2b.Next === op2 || op2b.Next === op1)
            return !1;
          var $val = {
            Left: null,
            Right: null
          };
          if (!this.GetOverlap(op1.Pt.X, op1b.Pt.X, op2.Pt.X, op2b.Pt.X, $val))
            return !1;
          var Left = $val.Left, Right = $val.Right, Pt = new ClipperLib.IntPoint0(), DiscardLeftSide;
          return op1.Pt.X >= Left && op1.Pt.X <= Right ? (Pt.X = op1.Pt.X, Pt.Y = op1.Pt.Y, ClipperLib.use_xyz && (Pt.Z = op1.Pt.Z), DiscardLeftSide = op1.Pt.X > op1b.Pt.X) : op2.Pt.X >= Left && op2.Pt.X <= Right ? (Pt.X = op2.Pt.X, Pt.Y = op2.Pt.Y, ClipperLib.use_xyz && (Pt.Z = op2.Pt.Z), DiscardLeftSide = op2.Pt.X > op2b.Pt.X) : op1b.Pt.X >= Left && op1b.Pt.X <= Right ? (Pt.X = op1b.Pt.X, Pt.Y = op1b.Pt.Y, ClipperLib.use_xyz && (Pt.Z = op1b.Pt.Z), DiscardLeftSide = op1b.Pt.X > op1.Pt.X) : (Pt.X = op2b.Pt.X, Pt.Y = op2b.Pt.Y, ClipperLib.use_xyz && (Pt.Z = op2b.Pt.Z), DiscardLeftSide = op2b.Pt.X > op2.Pt.X), j.OutPt1 = op1, j.OutPt2 = op2, this.JoinHorz(op1, op1b, op2, op2b, Pt, DiscardLeftSide);
        } else {
          for (op1b = op1.Next; ClipperLib.IntPoint.op_Equality(op1b.Pt, op1.Pt) && op1b !== op1; )
            op1b = op1b.Next;
          var Reverse1 = op1b.Pt.Y > op1.Pt.Y || !ClipperLib.ClipperBase.SlopesEqual4(op1.Pt, op1b.Pt, j.OffPt, this.m_UseFullRange);
          if (Reverse1) {
            for (op1b = op1.Prev; ClipperLib.IntPoint.op_Equality(op1b.Pt, op1.Pt) && op1b !== op1; )
              op1b = op1b.Prev;
            if (op1b.Pt.Y > op1.Pt.Y || !ClipperLib.ClipperBase.SlopesEqual4(op1.Pt, op1b.Pt, j.OffPt, this.m_UseFullRange))
              return !1;
          }
          for (op2b = op2.Next; ClipperLib.IntPoint.op_Equality(op2b.Pt, op2.Pt) && op2b !== op2; )
            op2b = op2b.Next;
          var Reverse2 = op2b.Pt.Y > op2.Pt.Y || !ClipperLib.ClipperBase.SlopesEqual4(op2.Pt, op2b.Pt, j.OffPt, this.m_UseFullRange);
          if (Reverse2) {
            for (op2b = op2.Prev; ClipperLib.IntPoint.op_Equality(op2b.Pt, op2.Pt) && op2b !== op2; )
              op2b = op2b.Prev;
            if (op2b.Pt.Y > op2.Pt.Y || !ClipperLib.ClipperBase.SlopesEqual4(op2.Pt, op2b.Pt, j.OffPt, this.m_UseFullRange))
              return !1;
          }
          return op1b === op1 || op2b === op2 || op1b === op2b || outRec1 === outRec2 && Reverse1 === Reverse2 ? !1 : Reverse1 ? (op1b = this.DupOutPt(op1, !1), op2b = this.DupOutPt(op2, !0), op1.Prev = op2, op2.Next = op1, op1b.Next = op2b, op2b.Prev = op1b, j.OutPt1 = op1, j.OutPt2 = op1b, !0) : (op1b = this.DupOutPt(op1, !0), op2b = this.DupOutPt(op2, !1), op1.Next = op2, op2.Prev = op1, op1b.Prev = op2b, op2b.Next = op1b, j.OutPt1 = op1, j.OutPt2 = op1b, !0);
        }
      }, ClipperLib.Clipper.GetBounds = function(paths) {
        for (var i = 0, cnt = paths.length; i < cnt && paths[i].length === 0; ) i++;
        if (i === cnt) return new ClipperLib.IntRect(0, 0, 0, 0);
        var result = new ClipperLib.IntRect();
        for (result.left = paths[i][0].X, result.right = result.left, result.top = paths[i][0].Y, result.bottom = result.top; i < cnt; i++)
          for (var j = 0, jlen = paths[i].length; j < jlen; j++)
            paths[i][j].X < result.left ? result.left = paths[i][j].X : paths[i][j].X > result.right && (result.right = paths[i][j].X), paths[i][j].Y < result.top ? result.top = paths[i][j].Y : paths[i][j].Y > result.bottom && (result.bottom = paths[i][j].Y);
        return result;
      }, ClipperLib.Clipper.prototype.GetBounds2 = function(ops) {
        var opStart = ops, result = new ClipperLib.IntRect();
        for (result.left = ops.Pt.X, result.right = ops.Pt.X, result.top = ops.Pt.Y, result.bottom = ops.Pt.Y, ops = ops.Next; ops !== opStart; )
          ops.Pt.X < result.left && (result.left = ops.Pt.X), ops.Pt.X > result.right && (result.right = ops.Pt.X), ops.Pt.Y < result.top && (result.top = ops.Pt.Y), ops.Pt.Y > result.bottom && (result.bottom = ops.Pt.Y), ops = ops.Next;
        return result;
      }, ClipperLib.Clipper.PointInPolygon = function(pt, path) {
        var result = 0, cnt = path.length;
        if (cnt < 3)
          return 0;
        for (var ip = path[0], i = 1; i <= cnt; ++i) {
          var ipNext = i === cnt ? path[0] : path[i];
          if (ipNext.Y === pt.Y && (ipNext.X === pt.X || ip.Y === pt.Y && ipNext.X > pt.X == ip.X < pt.X))
            return -1;
          if (ip.Y < pt.Y != ipNext.Y < pt.Y) {
            if (ip.X >= pt.X)
              if (ipNext.X > pt.X)
                result = 1 - result;
              else {
                var d = (ip.X - pt.X) * (ipNext.Y - pt.Y) - (ipNext.X - pt.X) * (ip.Y - pt.Y);
                if (d === 0)
                  return -1;
                d > 0 == ipNext.Y > ip.Y && (result = 1 - result);
              }
            else if (ipNext.X > pt.X) {
              var d = (ip.X - pt.X) * (ipNext.Y - pt.Y) - (ipNext.X - pt.X) * (ip.Y - pt.Y);
              if (d === 0)
                return -1;
              d > 0 == ipNext.Y > ip.Y && (result = 1 - result);
            }
          }
          ip = ipNext;
        }
        return result;
      }, ClipperLib.Clipper.prototype.PointInPolygon = function(pt, op) {
        var result = 0, startOp = op, ptx = pt.X, pty = pt.Y, poly0x = op.Pt.X, poly0y = op.Pt.Y;
        do {
          op = op.Next;
          var poly1x = op.Pt.X, poly1y = op.Pt.Y;
          if (poly1y === pty && (poly1x === ptx || poly0y === pty && poly1x > ptx == poly0x < ptx))
            return -1;
          if (poly0y < pty != poly1y < pty) {
            if (poly0x >= ptx)
              if (poly1x > ptx)
                result = 1 - result;
              else {
                var d = (poly0x - ptx) * (poly1y - pty) - (poly1x - ptx) * (poly0y - pty);
                if (d === 0)
                  return -1;
                d > 0 == poly1y > poly0y && (result = 1 - result);
              }
            else if (poly1x > ptx) {
              var d = (poly0x - ptx) * (poly1y - pty) - (poly1x - ptx) * (poly0y - pty);
              if (d === 0)
                return -1;
              d > 0 == poly1y > poly0y && (result = 1 - result);
            }
          }
          poly0x = poly1x, poly0y = poly1y;
        } while (startOp !== op);
        return result;
      }, ClipperLib.Clipper.prototype.Poly2ContainsPoly1 = function(outPt1, outPt2) {
        var op = outPt1;
        do {
          var res = this.PointInPolygon(op.Pt, outPt2);
          if (res >= 0)
            return res > 0;
          op = op.Next;
        } while (op !== outPt1);
        return !0;
      }, ClipperLib.Clipper.prototype.FixupFirstLefts1 = function(OldOutRec, NewOutRec) {
        for (var outRec, firstLeft, i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++)
          outRec = this.m_PolyOuts[i], firstLeft = ClipperLib.Clipper.ParseFirstLeft(outRec.FirstLeft), outRec.Pts !== null && firstLeft === OldOutRec && this.Poly2ContainsPoly1(outRec.Pts, NewOutRec.Pts) && (outRec.FirstLeft = NewOutRec);
      }, ClipperLib.Clipper.prototype.FixupFirstLefts2 = function(innerOutRec, outerOutRec) {
        for (var orfl = outerOutRec.FirstLeft, outRec, firstLeft, i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++)
          outRec = this.m_PolyOuts[i], !(outRec.Pts === null || outRec === outerOutRec || outRec === innerOutRec) && (firstLeft = ClipperLib.Clipper.ParseFirstLeft(outRec.FirstLeft), !(firstLeft !== orfl && firstLeft !== innerOutRec && firstLeft !== outerOutRec) && (this.Poly2ContainsPoly1(outRec.Pts, innerOutRec.Pts) ? outRec.FirstLeft = innerOutRec : this.Poly2ContainsPoly1(outRec.Pts, outerOutRec.Pts) ? outRec.FirstLeft = outerOutRec : (outRec.FirstLeft === innerOutRec || outRec.FirstLeft === outerOutRec) && (outRec.FirstLeft = orfl)));
      }, ClipperLib.Clipper.prototype.FixupFirstLefts3 = function(OldOutRec, NewOutRec) {
        for (var outRec, firstLeft, i = 0, ilen = this.m_PolyOuts.length; i < ilen; i++)
          outRec = this.m_PolyOuts[i], firstLeft = ClipperLib.Clipper.ParseFirstLeft(outRec.FirstLeft), outRec.Pts !== null && firstLeft === OldOutRec && (outRec.FirstLeft = NewOutRec);
      }, ClipperLib.Clipper.ParseFirstLeft = function(FirstLeft) {
        for (; FirstLeft !== null && FirstLeft.Pts === null; )
          FirstLeft = FirstLeft.FirstLeft;
        return FirstLeft;
      }, ClipperLib.Clipper.prototype.JoinCommonEdges = function() {
        for (var i = 0, ilen = this.m_Joins.length; i < ilen; i++) {
          var join = this.m_Joins[i], outRec1 = this.GetOutRec(join.OutPt1.Idx), outRec2 = this.GetOutRec(join.OutPt2.Idx);
          if (!(outRec1.Pts === null || outRec2.Pts === null) && !(outRec1.IsOpen || outRec2.IsOpen)) {
            var holeStateRec;
            outRec1 === outRec2 ? holeStateRec = outRec1 : this.OutRec1RightOfOutRec2(outRec1, outRec2) ? holeStateRec = outRec2 : this.OutRec1RightOfOutRec2(outRec2, outRec1) ? holeStateRec = outRec1 : holeStateRec = this.GetLowermostRec(outRec1, outRec2), this.JoinPoints(join, outRec1, outRec2) && (outRec1 === outRec2 ? (outRec1.Pts = join.OutPt1, outRec1.BottomPt = null, outRec2 = this.CreateOutRec(), outRec2.Pts = join.OutPt2, this.UpdateOutPtIdxs(outRec2), this.Poly2ContainsPoly1(outRec2.Pts, outRec1.Pts) ? (outRec2.IsHole = !outRec1.IsHole, outRec2.FirstLeft = outRec1, this.m_UsingPolyTree && this.FixupFirstLefts2(outRec2, outRec1), (outRec2.IsHole ^ this.ReverseSolution) == this.Area$1(outRec2) > 0 && this.ReversePolyPtLinks(outRec2.Pts)) : this.Poly2ContainsPoly1(outRec1.Pts, outRec2.Pts) ? (outRec2.IsHole = outRec1.IsHole, outRec1.IsHole = !outRec2.IsHole, outRec2.FirstLeft = outRec1.FirstLeft, outRec1.FirstLeft = outRec2, this.m_UsingPolyTree && this.FixupFirstLefts2(outRec1, outRec2), (outRec1.IsHole ^ this.ReverseSolution) == this.Area$1(outRec1) > 0 && this.ReversePolyPtLinks(outRec1.Pts)) : (outRec2.IsHole = outRec1.IsHole, outRec2.FirstLeft = outRec1.FirstLeft, this.m_UsingPolyTree && this.FixupFirstLefts1(outRec1, outRec2))) : (outRec2.Pts = null, outRec2.BottomPt = null, outRec2.Idx = outRec1.Idx, outRec1.IsHole = holeStateRec.IsHole, holeStateRec === outRec2 && (outRec1.FirstLeft = outRec2.FirstLeft), outRec2.FirstLeft = outRec1, this.m_UsingPolyTree && this.FixupFirstLefts3(outRec2, outRec1)));
          }
        }
      }, ClipperLib.Clipper.prototype.UpdateOutPtIdxs = function(outrec) {
        var op = outrec.Pts;
        do
          op.Idx = outrec.Idx, op = op.Prev;
        while (op !== outrec.Pts);
      }, ClipperLib.Clipper.prototype.DoSimplePolygons = function() {
        for (var i = 0; i < this.m_PolyOuts.length; ) {
          var outrec = this.m_PolyOuts[i++], op = outrec.Pts;
          if (!(op === null || outrec.IsOpen))
            do {
              for (var op2 = op.Next; op2 !== outrec.Pts; ) {
                if (ClipperLib.IntPoint.op_Equality(op.Pt, op2.Pt) && op2.Next !== op && op2.Prev !== op) {
                  var op3 = op.Prev, op4 = op2.Prev;
                  op.Prev = op4, op4.Next = op, op2.Prev = op3, op3.Next = op2, outrec.Pts = op;
                  var outrec2 = this.CreateOutRec();
                  outrec2.Pts = op2, this.UpdateOutPtIdxs(outrec2), this.Poly2ContainsPoly1(outrec2.Pts, outrec.Pts) ? (outrec2.IsHole = !outrec.IsHole, outrec2.FirstLeft = outrec, this.m_UsingPolyTree && this.FixupFirstLefts2(outrec2, outrec)) : this.Poly2ContainsPoly1(outrec.Pts, outrec2.Pts) ? (outrec2.IsHole = outrec.IsHole, outrec.IsHole = !outrec2.IsHole, outrec2.FirstLeft = outrec.FirstLeft, outrec.FirstLeft = outrec2, this.m_UsingPolyTree && this.FixupFirstLefts2(outrec, outrec2)) : (outrec2.IsHole = outrec.IsHole, outrec2.FirstLeft = outrec.FirstLeft, this.m_UsingPolyTree && this.FixupFirstLefts1(outrec, outrec2)), op2 = op;
                }
                op2 = op2.Next;
              }
              op = op.Next;
            } while (op !== outrec.Pts);
        }
      }, ClipperLib.Clipper.Area = function(poly) {
        if (!Array.isArray(poly))
          return 0;
        var cnt = poly.length;
        if (cnt < 3)
          return 0;
        for (var a = 0, i = 0, j = cnt - 1; i < cnt; ++i)
          a += (poly[j].X + poly[i].X) * (poly[j].Y - poly[i].Y), j = i;
        return -a * 0.5;
      }, ClipperLib.Clipper.prototype.Area = function(op) {
        var opFirst = op;
        if (op === null) return 0;
        var a = 0;
        do
          a = a + (op.Prev.Pt.X + op.Pt.X) * (op.Prev.Pt.Y - op.Pt.Y), op = op.Next;
        while (op !== opFirst);
        return a * 0.5;
      }, ClipperLib.Clipper.prototype.Area$1 = function(outRec) {
        return this.Area(outRec.Pts);
      }, ClipperLib.Clipper.SimplifyPolygon = function(poly, fillType) {
        var result = new Array(), c = new ClipperLib.Clipper(0);
        return c.StrictlySimple = !0, c.AddPath(poly, ClipperLib.PolyType.ptSubject, !0), c.Execute(ClipperLib.ClipType.ctUnion, result, fillType, fillType), result;
      }, ClipperLib.Clipper.SimplifyPolygons = function(polys, fillType) {
        typeof fillType > "u" && (fillType = ClipperLib.PolyFillType.pftEvenOdd);
        var result = new Array(), c = new ClipperLib.Clipper(0);
        return c.StrictlySimple = !0, c.AddPaths(polys, ClipperLib.PolyType.ptSubject, !0), c.Execute(ClipperLib.ClipType.ctUnion, result, fillType, fillType), result;
      }, ClipperLib.Clipper.DistanceSqrd = function(pt1, pt2) {
        var dx = pt1.X - pt2.X, dy = pt1.Y - pt2.Y;
        return dx * dx + dy * dy;
      }, ClipperLib.Clipper.DistanceFromLineSqrd = function(pt, ln1, ln2) {
        var A = ln1.Y - ln2.Y, B = ln2.X - ln1.X, C = A * ln1.X + B * ln1.Y;
        return C = A * pt.X + B * pt.Y - C, C * C / (A * A + B * B);
      }, ClipperLib.Clipper.SlopesNearCollinear = function(pt1, pt2, pt3, distSqrd) {
        return Math.abs(pt1.X - pt2.X) > Math.abs(pt1.Y - pt2.Y) ? pt1.X > pt2.X == pt1.X < pt3.X ? ClipperLib.Clipper.DistanceFromLineSqrd(pt1, pt2, pt3) < distSqrd : pt2.X > pt1.X == pt2.X < pt3.X ? ClipperLib.Clipper.DistanceFromLineSqrd(pt2, pt1, pt3) < distSqrd : ClipperLib.Clipper.DistanceFromLineSqrd(pt3, pt1, pt2) < distSqrd : pt1.Y > pt2.Y == pt1.Y < pt3.Y ? ClipperLib.Clipper.DistanceFromLineSqrd(pt1, pt2, pt3) < distSqrd : pt2.Y > pt1.Y == pt2.Y < pt3.Y ? ClipperLib.Clipper.DistanceFromLineSqrd(pt2, pt1, pt3) < distSqrd : ClipperLib.Clipper.DistanceFromLineSqrd(pt3, pt1, pt2) < distSqrd;
      }, ClipperLib.Clipper.PointsAreClose = function(pt1, pt2, distSqrd) {
        var dx = pt1.X - pt2.X, dy = pt1.Y - pt2.Y;
        return dx * dx + dy * dy <= distSqrd;
      }, ClipperLib.Clipper.ExcludeOp = function(op) {
        var result = op.Prev;
        return result.Next = op.Next, op.Next.Prev = result, result.Idx = 0, result;
      }, ClipperLib.Clipper.CleanPolygon = function(path, distance) {
        typeof distance > "u" && (distance = 1.415);
        var cnt = path.length;
        if (cnt === 0)
          return new Array();
        for (var outPts = new Array(cnt), i = 0; i < cnt; ++i)
          outPts[i] = new ClipperLib.OutPt();
        for (var i = 0; i < cnt; ++i)
          outPts[i].Pt = path[i], outPts[i].Next = outPts[(i + 1) % cnt], outPts[i].Next.Prev = outPts[i], outPts[i].Idx = 0;
        for (var distSqrd = distance * distance, op = outPts[0]; op.Idx === 0 && op.Next !== op.Prev; )
          ClipperLib.Clipper.PointsAreClose(op.Pt, op.Prev.Pt, distSqrd) ? (op = ClipperLib.Clipper.ExcludeOp(op), cnt--) : ClipperLib.Clipper.PointsAreClose(op.Prev.Pt, op.Next.Pt, distSqrd) ? (ClipperLib.Clipper.ExcludeOp(op.Next), op = ClipperLib.Clipper.ExcludeOp(op), cnt -= 2) : ClipperLib.Clipper.SlopesNearCollinear(op.Prev.Pt, op.Pt, op.Next.Pt, distSqrd) ? (op = ClipperLib.Clipper.ExcludeOp(op), cnt--) : (op.Idx = 1, op = op.Next);
        cnt < 3 && (cnt = 0);
        for (var result = new Array(cnt), i = 0; i < cnt; ++i)
          result[i] = new ClipperLib.IntPoint1(op.Pt), op = op.Next;
        return outPts = null, result;
      }, ClipperLib.Clipper.CleanPolygons = function(polys, distance) {
        for (var result = new Array(polys.length), i = 0, ilen = polys.length; i < ilen; i++)
          result[i] = ClipperLib.Clipper.CleanPolygon(polys[i], distance);
        return result;
      }, ClipperLib.Clipper.Minkowski = function(pattern, path, IsSum, IsClosed) {
        var delta = IsClosed ? 1 : 0, polyCnt = pattern.length, pathCnt = path.length, result = new Array();
        if (IsSum)
          for (var i = 0; i < pathCnt; i++) {
            for (var p = new Array(polyCnt), j = 0, jlen = pattern.length, ip = pattern[j]; j < jlen; j++, ip = pattern[j])
              p[j] = new ClipperLib.IntPoint2(path[i].X + ip.X, path[i].Y + ip.Y);
            result.push(p);
          }
        else
          for (var i = 0; i < pathCnt; i++) {
            for (var p = new Array(polyCnt), j = 0, jlen = pattern.length, ip = pattern[j]; j < jlen; j++, ip = pattern[j])
              p[j] = new ClipperLib.IntPoint2(path[i].X - ip.X, path[i].Y - ip.Y);
            result.push(p);
          }
        for (var quads = new Array(), i = 0; i < pathCnt - 1 + delta; i++)
          for (var j = 0; j < polyCnt; j++) {
            var quad = new Array();
            quad.push(result[i % pathCnt][j % polyCnt]), quad.push(result[(i + 1) % pathCnt][j % polyCnt]), quad.push(result[(i + 1) % pathCnt][(j + 1) % polyCnt]), quad.push(result[i % pathCnt][(j + 1) % polyCnt]), ClipperLib.Clipper.Orientation(quad) || quad.reverse(), quads.push(quad);
          }
        return quads;
      }, ClipperLib.Clipper.MinkowskiSum = function(pattern, path_or_paths, pathIsClosed) {
        if (path_or_paths[0] instanceof Array) {
          for (var paths = path_or_paths, solution = new ClipperLib.Paths(), c = new ClipperLib.Clipper(), i = 0; i < paths.length; ++i) {
            var tmp = ClipperLib.Clipper.Minkowski(pattern, paths[i], !0, pathIsClosed);
            if (c.AddPaths(tmp, ClipperLib.PolyType.ptSubject, !0), pathIsClosed) {
              var path = ClipperLib.Clipper.TranslatePath(paths[i], pattern[0]);
              c.AddPath(path, ClipperLib.PolyType.ptClip, !0);
            }
          }
          return c.Execute(
            ClipperLib.ClipType.ctUnion,
            solution,
            ClipperLib.PolyFillType.pftNonZero,
            ClipperLib.PolyFillType.pftNonZero
          ), solution;
        } else {
          var path = path_or_paths, paths = ClipperLib.Clipper.Minkowski(pattern, path, !0, pathIsClosed), c = new ClipperLib.Clipper();
          return c.AddPaths(paths, ClipperLib.PolyType.ptSubject, !0), c.Execute(ClipperLib.ClipType.ctUnion, paths, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero), paths;
        }
      }, ClipperLib.Clipper.TranslatePath = function(path, delta) {
        for (var outPath = new ClipperLib.Path(), i = 0; i < path.length; i++)
          outPath.push(new ClipperLib.IntPoint2(path[i].X + delta.X, path[i].Y + delta.Y));
        return outPath;
      }, ClipperLib.Clipper.MinkowskiDiff = function(poly1, poly2) {
        var paths = ClipperLib.Clipper.Minkowski(poly1, poly2, !1, !0), c = new ClipperLib.Clipper();
        return c.AddPaths(paths, ClipperLib.PolyType.ptSubject, !0), c.Execute(ClipperLib.ClipType.ctUnion, paths, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero), paths;
      }, ClipperLib.Clipper.PolyTreeToPaths = function(polytree) {
        var result = new Array();
        return ClipperLib.Clipper.AddPolyNodeToPaths(polytree, ClipperLib.Clipper.NodeType.ntAny, result), result;
      }, ClipperLib.Clipper.AddPolyNodeToPaths = function(polynode, nt, paths) {
        var match = !0;
        switch (nt) {
          case ClipperLib.Clipper.NodeType.ntOpen:
            return;
          case ClipperLib.Clipper.NodeType.ntClosed:
            match = !polynode.IsOpen;
            break;
          default:
            break;
        }
        polynode.m_polygon.length > 0 && match && paths.push(polynode.m_polygon);
        for (var $i3 = 0, $t3 = polynode.Childs(), $l3 = $t3.length, pn = $t3[$i3]; $i3 < $l3; $i3++, pn = $t3[$i3])
          ClipperLib.Clipper.AddPolyNodeToPaths(pn, nt, paths);
      }, ClipperLib.Clipper.OpenPathsFromPolyTree = function(polytree) {
        for (var result = new ClipperLib.Paths(), i = 0, ilen = polytree.ChildCount(); i < ilen; i++)
          polytree.Childs()[i].IsOpen && result.push(polytree.Childs()[i].m_polygon);
        return result;
      }, ClipperLib.Clipper.ClosedPathsFromPolyTree = function(polytree) {
        var result = new ClipperLib.Paths();
        return ClipperLib.Clipper.AddPolyNodeToPaths(polytree, ClipperLib.Clipper.NodeType.ntClosed, result), result;
      }, Inherit(ClipperLib.Clipper, ClipperLib.ClipperBase), ClipperLib.Clipper.NodeType = {
        ntAny: 0,
        ntOpen: 1,
        ntClosed: 2
      }, ClipperLib.ClipperOffset = function(miterLimit, arcTolerance) {
        typeof miterLimit > "u" && (miterLimit = 2), typeof arcTolerance > "u" && (arcTolerance = ClipperLib.ClipperOffset.def_arc_tolerance), this.m_destPolys = new ClipperLib.Paths(), this.m_srcPoly = new ClipperLib.Path(), this.m_destPoly = new ClipperLib.Path(), this.m_normals = new Array(), this.m_delta = 0, this.m_sinA = 0, this.m_sin = 0, this.m_cos = 0, this.m_miterLim = 0, this.m_StepsPerRad = 0, this.m_lowest = new ClipperLib.IntPoint0(), this.m_polyNodes = new ClipperLib.PolyNode(), this.MiterLimit = miterLimit, this.ArcTolerance = arcTolerance, this.m_lowest.X = -1;
      }, ClipperLib.ClipperOffset.two_pi = 6.28318530717959, ClipperLib.ClipperOffset.def_arc_tolerance = 0.25, ClipperLib.ClipperOffset.prototype.Clear = function() {
        ClipperLib.Clear(this.m_polyNodes.Childs()), this.m_lowest.X = -1;
      }, ClipperLib.ClipperOffset.Round = ClipperLib.Clipper.Round, ClipperLib.ClipperOffset.prototype.AddPath = function(path, joinType, endType) {
        var highI = path.length - 1;
        if (!(highI < 0)) {
          var newNode = new ClipperLib.PolyNode();
          if (newNode.m_jointype = joinType, newNode.m_endtype = endType, endType === ClipperLib.EndType.etClosedLine || endType === ClipperLib.EndType.etClosedPolygon)
            for (; highI > 0 && ClipperLib.IntPoint.op_Equality(path[0], path[highI]); )
              highI--;
          newNode.m_polygon.push(path[0]);
          for (var j = 0, k = 0, i = 1; i <= highI; i++)
            ClipperLib.IntPoint.op_Inequality(newNode.m_polygon[j], path[i]) && (j++, newNode.m_polygon.push(path[i]), (path[i].Y > newNode.m_polygon[k].Y || path[i].Y === newNode.m_polygon[k].Y && path[i].X < newNode.m_polygon[k].X) && (k = j));
          if (!(endType === ClipperLib.EndType.etClosedPolygon && j < 2) && (this.m_polyNodes.AddChild(newNode), endType === ClipperLib.EndType.etClosedPolygon))
            if (this.m_lowest.X < 0)
              this.m_lowest = new ClipperLib.IntPoint2(this.m_polyNodes.ChildCount() - 1, k);
            else {
              var ip = this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];
              (newNode.m_polygon[k].Y > ip.Y || newNode.m_polygon[k].Y === ip.Y && newNode.m_polygon[k].X < ip.X) && (this.m_lowest = new ClipperLib.IntPoint2(this.m_polyNodes.ChildCount() - 1, k));
            }
        }
      }, ClipperLib.ClipperOffset.prototype.AddPaths = function(paths, joinType, endType) {
        for (var i = 0, ilen = paths.length; i < ilen; i++)
          this.AddPath(paths[i], joinType, endType);
      }, ClipperLib.ClipperOffset.prototype.FixOrientations = function() {
        if (this.m_lowest.X >= 0 && !ClipperLib.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))
          for (var i = 0; i < this.m_polyNodes.ChildCount(); i++) {
            var node = this.m_polyNodes.Childs()[i];
            (node.m_endtype === ClipperLib.EndType.etClosedPolygon || node.m_endtype === ClipperLib.EndType.etClosedLine && ClipperLib.Clipper.Orientation(node.m_polygon)) && node.m_polygon.reverse();
          }
        else
          for (var i = 0; i < this.m_polyNodes.ChildCount(); i++) {
            var node = this.m_polyNodes.Childs()[i];
            node.m_endtype === ClipperLib.EndType.etClosedLine && !ClipperLib.Clipper.Orientation(node.m_polygon) && node.m_polygon.reverse();
          }
      }, ClipperLib.ClipperOffset.GetUnitNormal = function(pt1, pt2) {
        var dx = pt2.X - pt1.X, dy = pt2.Y - pt1.Y;
        if (dx === 0 && dy === 0)
          return new ClipperLib.DoublePoint2(0, 0);
        var f = 1 / Math.sqrt(dx * dx + dy * dy);
        return dx *= f, dy *= f, new ClipperLib.DoublePoint2(dy, -dx);
      }, ClipperLib.ClipperOffset.prototype.DoOffset = function(delta) {
        if (this.m_destPolys = new Array(), this.m_delta = delta, ClipperLib.ClipperBase.near_zero(delta)) {
          for (var i = 0; i < this.m_polyNodes.ChildCount(); i++) {
            var node = this.m_polyNodes.Childs()[i];
            node.m_endtype === ClipperLib.EndType.etClosedPolygon && this.m_destPolys.push(node.m_polygon);
          }
          return;
        }
        this.MiterLimit > 2 ? this.m_miterLim = 2 / (this.MiterLimit * this.MiterLimit) : this.m_miterLim = 0.5;
        var y;
        this.ArcTolerance <= 0 ? y = ClipperLib.ClipperOffset.def_arc_tolerance : this.ArcTolerance > Math.abs(delta) * ClipperLib.ClipperOffset.def_arc_tolerance ? y = Math.abs(delta) * ClipperLib.ClipperOffset.def_arc_tolerance : y = this.ArcTolerance;
        var steps = 3.14159265358979 / Math.acos(1 - y / Math.abs(delta));
        this.m_sin = Math.sin(ClipperLib.ClipperOffset.two_pi / steps), this.m_cos = Math.cos(ClipperLib.ClipperOffset.two_pi / steps), this.m_StepsPerRad = steps / ClipperLib.ClipperOffset.two_pi, delta < 0 && (this.m_sin = -this.m_sin);
        for (var i = 0; i < this.m_polyNodes.ChildCount(); i++) {
          var node = this.m_polyNodes.Childs()[i];
          this.m_srcPoly = node.m_polygon;
          var len = this.m_srcPoly.length;
          if (!(len === 0 || delta <= 0 && (len < 3 || node.m_endtype !== ClipperLib.EndType.etClosedPolygon))) {
            if (this.m_destPoly = new Array(), len === 1) {
              if (node.m_jointype === ClipperLib.JoinType.jtRound)
                for (var X = 1, Y = 0, j = 1; j <= steps; j++) {
                  this.m_destPoly.push(new ClipperLib.IntPoint2(ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].X + X * delta), ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].Y + Y * delta)));
                  var X2 = X;
                  X = X * this.m_cos - this.m_sin * Y, Y = X2 * this.m_sin + Y * this.m_cos;
                }
              else
                for (var X = -1, Y = -1, j = 0; j < 4; ++j)
                  this.m_destPoly.push(new ClipperLib.IntPoint2(ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].X + X * delta), ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].Y + Y * delta))), X < 0 ? X = 1 : Y < 0 ? Y = 1 : X = -1;
              this.m_destPolys.push(this.m_destPoly);
              continue;
            }
            this.m_normals.length = 0;
            for (var j = 0; j < len - 1; j++)
              this.m_normals.push(ClipperLib.ClipperOffset.GetUnitNormal(this.m_srcPoly[j], this.m_srcPoly[j + 1]));
            if (node.m_endtype === ClipperLib.EndType.etClosedLine || node.m_endtype === ClipperLib.EndType.etClosedPolygon ? this.m_normals.push(ClipperLib.ClipperOffset.GetUnitNormal(this.m_srcPoly[len - 1], this.m_srcPoly[0])) : this.m_normals.push(new ClipperLib.DoublePoint1(this.m_normals[len - 2])), node.m_endtype === ClipperLib.EndType.etClosedPolygon) {
              for (var k = len - 1, j = 0; j < len; j++)
                k = this.OffsetPoint(j, k, node.m_jointype);
              this.m_destPolys.push(this.m_destPoly);
            } else if (node.m_endtype === ClipperLib.EndType.etClosedLine) {
              for (var k = len - 1, j = 0; j < len; j++)
                k = this.OffsetPoint(j, k, node.m_jointype);
              this.m_destPolys.push(this.m_destPoly), this.m_destPoly = new Array();
              for (var n = this.m_normals[len - 1], j = len - 1; j > 0; j--)
                this.m_normals[j] = new ClipperLib.DoublePoint2(-this.m_normals[j - 1].X, -this.m_normals[j - 1].Y);
              this.m_normals[0] = new ClipperLib.DoublePoint2(-n.X, -n.Y), k = 0;
              for (var j = len - 1; j >= 0; j--)
                k = this.OffsetPoint(j, k, node.m_jointype);
              this.m_destPolys.push(this.m_destPoly);
            } else {
              for (var k = 0, j = 1; j < len - 1; ++j)
                k = this.OffsetPoint(j, k, node.m_jointype);
              var pt1;
              if (node.m_endtype === ClipperLib.EndType.etOpenButt) {
                var j = len - 1;
                pt1 = new ClipperLib.IntPoint2(ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_normals[j].X * delta), ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_normals[j].Y * delta)), this.m_destPoly.push(pt1), pt1 = new ClipperLib.IntPoint2(ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X - this.m_normals[j].X * delta), ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y - this.m_normals[j].Y * delta)), this.m_destPoly.push(pt1);
              } else {
                var j = len - 1;
                k = len - 2, this.m_sinA = 0, this.m_normals[j] = new ClipperLib.DoublePoint2(-this.m_normals[j].X, -this.m_normals[j].Y), node.m_endtype === ClipperLib.EndType.etOpenSquare ? this.DoSquare(j, k) : this.DoRound(j, k);
              }
              for (var j = len - 1; j > 0; j--)
                this.m_normals[j] = new ClipperLib.DoublePoint2(-this.m_normals[j - 1].X, -this.m_normals[j - 1].Y);
              this.m_normals[0] = new ClipperLib.DoublePoint2(-this.m_normals[1].X, -this.m_normals[1].Y), k = len - 1;
              for (var j = k - 1; j > 0; --j)
                k = this.OffsetPoint(j, k, node.m_jointype);
              node.m_endtype === ClipperLib.EndType.etOpenButt ? (pt1 = new ClipperLib.IntPoint2(ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].X - this.m_normals[0].X * delta), ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].Y - this.m_normals[0].Y * delta)), this.m_destPoly.push(pt1), pt1 = new ClipperLib.IntPoint2(ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].X + this.m_normals[0].X * delta), ClipperLib.ClipperOffset.Round(this.m_srcPoly[0].Y + this.m_normals[0].Y * delta)), this.m_destPoly.push(pt1)) : (k = 1, this.m_sinA = 0, node.m_endtype === ClipperLib.EndType.etOpenSquare ? this.DoSquare(0, 1) : this.DoRound(0, 1)), this.m_destPolys.push(this.m_destPoly);
            }
          }
        }
      }, ClipperLib.ClipperOffset.prototype.Execute = function() {
        var a = arguments, ispolytree = a[0] instanceof ClipperLib.PolyTree;
        if (ispolytree) {
          var solution = a[0], delta = a[1];
          solution.Clear(), this.FixOrientations(), this.DoOffset(delta);
          var clpr = new ClipperLib.Clipper(0);
          if (clpr.AddPaths(this.m_destPolys, ClipperLib.PolyType.ptSubject, !0), delta > 0)
            clpr.Execute(ClipperLib.ClipType.ctUnion, solution, ClipperLib.PolyFillType.pftPositive, ClipperLib.PolyFillType.pftPositive);
          else {
            var r = ClipperLib.Clipper.GetBounds(this.m_destPolys), outer = new ClipperLib.Path();
            if (outer.push(new ClipperLib.IntPoint2(r.left - 10, r.bottom + 10)), outer.push(new ClipperLib.IntPoint2(r.right + 10, r.bottom + 10)), outer.push(new ClipperLib.IntPoint2(r.right + 10, r.top - 10)), outer.push(new ClipperLib.IntPoint2(r.left - 10, r.top - 10)), clpr.AddPath(outer, ClipperLib.PolyType.ptSubject, !0), clpr.ReverseSolution = !0, clpr.Execute(ClipperLib.ClipType.ctUnion, solution, ClipperLib.PolyFillType.pftNegative, ClipperLib.PolyFillType.pftNegative), solution.ChildCount() === 1 && solution.Childs()[0].ChildCount() > 0) {
              var outerNode = solution.Childs()[0];
              solution.Childs()[0] = outerNode.Childs()[0], solution.Childs()[0].m_Parent = solution;
              for (var i = 1; i < outerNode.ChildCount(); i++)
                solution.AddChild(outerNode.Childs()[i]);
            } else
              solution.Clear();
          }
        } else {
          var solution = a[0], delta = a[1];
          ClipperLib.Clear(solution), this.FixOrientations(), this.DoOffset(delta);
          var clpr = new ClipperLib.Clipper(0);
          if (clpr.AddPaths(this.m_destPolys, ClipperLib.PolyType.ptSubject, !0), delta > 0)
            clpr.Execute(ClipperLib.ClipType.ctUnion, solution, ClipperLib.PolyFillType.pftPositive, ClipperLib.PolyFillType.pftPositive);
          else {
            var r = ClipperLib.Clipper.GetBounds(this.m_destPolys), outer = new ClipperLib.Path();
            outer.push(new ClipperLib.IntPoint2(r.left - 10, r.bottom + 10)), outer.push(new ClipperLib.IntPoint2(r.right + 10, r.bottom + 10)), outer.push(new ClipperLib.IntPoint2(r.right + 10, r.top - 10)), outer.push(new ClipperLib.IntPoint2(r.left - 10, r.top - 10)), clpr.AddPath(outer, ClipperLib.PolyType.ptSubject, !0), clpr.ReverseSolution = !0, clpr.Execute(ClipperLib.ClipType.ctUnion, solution, ClipperLib.PolyFillType.pftNegative, ClipperLib.PolyFillType.pftNegative), solution.length > 0 && solution.splice(0, 1);
          }
        }
      }, ClipperLib.ClipperOffset.prototype.OffsetPoint = function(j, k, jointype) {
        if (this.m_sinA = this.m_normals[k].X * this.m_normals[j].Y - this.m_normals[j].X * this.m_normals[k].Y, Math.abs(this.m_sinA * this.m_delta) < 1) {
          var cosA = this.m_normals[k].X * this.m_normals[j].X + this.m_normals[j].Y * this.m_normals[k].Y;
          if (cosA > 0)
            return this.m_destPoly.push(new ClipperLib.IntPoint2(
              ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_normals[k].X * this.m_delta),
              ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_normals[k].Y * this.m_delta)
            )), k;
        } else this.m_sinA > 1 ? this.m_sinA = 1 : this.m_sinA < -1 && (this.m_sinA = -1);
        if (this.m_sinA * this.m_delta < 0)
          this.m_destPoly.push(new ClipperLib.IntPoint2(
            ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_normals[k].X * this.m_delta),
            ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_normals[k].Y * this.m_delta)
          )), this.m_destPoly.push(new ClipperLib.IntPoint1(this.m_srcPoly[j])), this.m_destPoly.push(new ClipperLib.IntPoint2(
            ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_normals[j].X * this.m_delta),
            ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_normals[j].Y * this.m_delta)
          ));
        else
          switch (jointype) {
            case ClipperLib.JoinType.jtMiter: {
              var r = 1 + (this.m_normals[j].X * this.m_normals[k].X + this.m_normals[j].Y * this.m_normals[k].Y);
              r >= this.m_miterLim ? this.DoMiter(j, k, r) : this.DoSquare(j, k);
              break;
            }
            case ClipperLib.JoinType.jtSquare:
              this.DoSquare(j, k);
              break;
            case ClipperLib.JoinType.jtRound:
              this.DoRound(j, k);
              break;
          }
        return k = j, k;
      }, ClipperLib.ClipperOffset.prototype.DoSquare = function(j, k) {
        var dx = Math.tan(Math.atan2(
          this.m_sinA,
          this.m_normals[k].X * this.m_normals[j].X + this.m_normals[k].Y * this.m_normals[j].Y
        ) / 4);
        this.m_destPoly.push(new ClipperLib.IntPoint2(
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_delta * (this.m_normals[k].X - this.m_normals[k].Y * dx)),
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_delta * (this.m_normals[k].Y + this.m_normals[k].X * dx))
        )), this.m_destPoly.push(new ClipperLib.IntPoint2(
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_delta * (this.m_normals[j].X + this.m_normals[j].Y * dx)),
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_delta * (this.m_normals[j].Y - this.m_normals[j].X * dx))
        ));
      }, ClipperLib.ClipperOffset.prototype.DoMiter = function(j, k, r) {
        var q = this.m_delta / r;
        this.m_destPoly.push(new ClipperLib.IntPoint2(
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + (this.m_normals[k].X + this.m_normals[j].X) * q),
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + (this.m_normals[k].Y + this.m_normals[j].Y) * q)
        ));
      }, ClipperLib.ClipperOffset.prototype.DoRound = function(j, k) {
        for (var a = Math.atan2(
          this.m_sinA,
          this.m_normals[k].X * this.m_normals[j].X + this.m_normals[k].Y * this.m_normals[j].Y
        ), steps = Math.max(ClipperLib.Cast_Int32(ClipperLib.ClipperOffset.Round(this.m_StepsPerRad * Math.abs(a))), 1), X = this.m_normals[k].X, Y = this.m_normals[k].Y, X2, i = 0; i < steps; ++i)
          this.m_destPoly.push(new ClipperLib.IntPoint2(
            ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + X * this.m_delta),
            ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + Y * this.m_delta)
          )), X2 = X, X = X * this.m_cos - this.m_sin * Y, Y = X2 * this.m_sin + Y * this.m_cos;
        this.m_destPoly.push(new ClipperLib.IntPoint2(
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].X + this.m_normals[j].X * this.m_delta),
          ClipperLib.ClipperOffset.Round(this.m_srcPoly[j].Y + this.m_normals[j].Y * this.m_delta)
        ));
      }, ClipperLib.Error = function(message) {
        try {
          throw new Error(message);
        } catch (err) {
          alert(err.message);
        }
      }, ClipperLib.JS = {}, ClipperLib.JS.AreaOfPolygon = function(poly, scale) {
        return scale || (scale = 1), ClipperLib.Clipper.Area(poly) / (scale * scale);
      }, ClipperLib.JS.AreaOfPolygons = function(poly, scale) {
        scale || (scale = 1);
        for (var area3 = 0, i = 0; i < poly.length; i++)
          area3 += ClipperLib.Clipper.Area(poly[i]);
        return area3 / (scale * scale);
      }, ClipperLib.JS.BoundsOfPath = function(path, scale) {
        return ClipperLib.JS.BoundsOfPaths([path], scale);
      }, ClipperLib.JS.BoundsOfPaths = function(paths, scale) {
        scale || (scale = 1);
        var bounds = ClipperLib.Clipper.GetBounds(paths);
        return bounds.left /= scale, bounds.bottom /= scale, bounds.right /= scale, bounds.top /= scale, bounds;
      }, ClipperLib.JS.Clean = function(polygon, delta) {
        if (!(polygon instanceof Array)) return [];
        var isPolygons = polygon[0] instanceof Array, polygon = ClipperLib.JS.Clone(polygon);
        if (typeof delta != "number" || delta === null)
          return ClipperLib.Error("Delta is not a number in Clean()."), polygon;
        if (polygon.length === 0 || polygon.length === 1 && polygon[0].length === 0 || delta < 0) return polygon;
        isPolygons || (polygon = [polygon]);
        for (var k_length = polygon.length, len, poly, result, d, p, j, i, results = [], k = 0; k < k_length; k++)
          if (poly = polygon[k], len = poly.length, len !== 0) {
            if (len < 3) {
              result = poly, results.push(result);
              continue;
            }
            for (result = poly, d = delta * delta, p = poly[0], j = 1, i = 1; i < len; i++)
              (poly[i].X - p.X) * (poly[i].X - p.X) + (poly[i].Y - p.Y) * (poly[i].Y - p.Y) <= d || (result[j] = poly[i], p = poly[i], j++);
            p = poly[j - 1], (poly[0].X - p.X) * (poly[0].X - p.X) + (poly[0].Y - p.Y) * (poly[0].Y - p.Y) <= d && j--, j < len && result.splice(j, len - j), result.length && results.push(result);
          }
        return !isPolygons && results.length ? results = results[0] : !isPolygons && results.length === 0 ? results = [] : isPolygons && results.length === 0 && (results = [
          []
        ]), results;
      }, ClipperLib.JS.Clone = function(polygon) {
        if (!(polygon instanceof Array)) return [];
        if (polygon.length === 0) return [];
        if (polygon.length === 1 && polygon[0].length === 0) return [
          []
        ];
        var isPolygons = polygon[0] instanceof Array;
        isPolygons || (polygon = [polygon]);
        var len = polygon.length, plen, i, j, result, results = new Array(len);
        for (i = 0; i < len; i++) {
          for (plen = polygon[i].length, result = new Array(plen), j = 0; j < plen; j++)
            result[j] = {
              X: polygon[i][j].X,
              Y: polygon[i][j].Y
            };
          results[i] = result;
        }
        return isPolygons || (results = results[0]), results;
      }, ClipperLib.JS.Lighten = function(polygon, tolerance) {
        if (!(polygon instanceof Array)) return [];
        if (typeof tolerance != "number" || tolerance === null)
          return ClipperLib.Error("Tolerance is not a number in Lighten()."), ClipperLib.JS.Clone(polygon);
        if (polygon.length === 0 || polygon.length === 1 && polygon[0].length === 0 || tolerance < 0)
          return ClipperLib.JS.Clone(polygon);
        var isPolygons = polygon[0] instanceof Array;
        isPolygons || (polygon = [polygon]);
        var i, j, poly, k, poly2, plen, A, B, P, d, rem, addlast, bxax, byay, l, ax, ay, len = polygon.length, toleranceSq = tolerance * tolerance, results = [];
        for (i = 0; i < len; i++)
          if (poly = polygon[i], plen = poly.length, plen !== 0) {
            for (k = 0; k < 1e6; k++) {
              for (poly2 = [], plen = poly.length, poly[plen - 1].X !== poly[0].X || poly[plen - 1].Y !== poly[0].Y ? (addlast = 1, poly.push(
                {
                  X: poly[0].X,
                  Y: poly[0].Y
                }
              ), plen = poly.length) : addlast = 0, rem = [], j = 0; j < plen - 2; j++)
                A = poly[j], P = poly[j + 1], B = poly[j + 2], ax = A.X, ay = A.Y, bxax = B.X - ax, byay = B.Y - ay, (bxax !== 0 || byay !== 0) && (l = ((P.X - ax) * bxax + (P.Y - ay) * byay) / (bxax * bxax + byay * byay), l > 1 ? (ax = B.X, ay = B.Y) : l > 0 && (ax += bxax * l, ay += byay * l)), bxax = P.X - ax, byay = P.Y - ay, d = bxax * bxax + byay * byay, d <= toleranceSq && (rem[j + 1] = 1, j++);
              for (poly2.push(
                {
                  X: poly[0].X,
                  Y: poly[0].Y
                }
              ), j = 1; j < plen - 1; j++)
                rem[j] || poly2.push(
                  {
                    X: poly[j].X,
                    Y: poly[j].Y
                  }
                );
              if (poly2.push(
                {
                  X: poly[plen - 1].X,
                  Y: poly[plen - 1].Y
                }
              ), addlast && poly.pop(), rem.length) poly = poly2;
              else break;
            }
            plen = poly2.length, poly2[plen - 1].X === poly2[0].X && poly2[plen - 1].Y === poly2[0].Y && poly2.pop(), poly2.length > 2 && results.push(poly2);
          }
        return isPolygons || (results = results[0]), typeof results > "u" && (results = []), results;
      }, ClipperLib.JS.PerimeterOfPath = function(path, closed, scale) {
        if (typeof path > "u") return 0;
        var sqrt = Math.sqrt, perimeter = 0, p1, p2, p1x = 0, p1y = 0, p2x = 0, p2y = 0, j = path.length;
        if (j < 2) return 0;
        for (closed && (path[j] = path[0], j++); --j; )
          p1 = path[j], p1x = p1.X, p1y = p1.Y, p2 = path[j - 1], p2x = p2.X, p2y = p2.Y, perimeter += sqrt((p1x - p2x) * (p1x - p2x) + (p1y - p2y) * (p1y - p2y));
        return closed && path.pop(), perimeter / scale;
      }, ClipperLib.JS.PerimeterOfPaths = function(paths, closed, scale) {
        scale || (scale = 1);
        for (var perimeter = 0, i = 0; i < paths.length; i++)
          perimeter += ClipperLib.JS.PerimeterOfPath(paths[i], closed, scale);
        return perimeter;
      }, ClipperLib.JS.ScaleDownPath = function(path, scale) {
        var i, p;
        for (scale || (scale = 1), i = path.length; i--; )
          p = path[i], p.X = p.X / scale, p.Y = p.Y / scale;
      }, ClipperLib.JS.ScaleDownPaths = function(paths, scale) {
        var i, j, p;
        for (scale || (scale = 1), i = paths.length; i--; )
          for (j = paths[i].length; j--; )
            p = paths[i][j], p.X = p.X / scale, p.Y = p.Y / scale;
      }, ClipperLib.JS.ScaleUpPath = function(path, scale) {
        var i, p, round = Math.round;
        for (scale || (scale = 1), i = path.length; i--; )
          p = path[i], p.X = round(p.X * scale), p.Y = round(p.Y * scale);
      }, ClipperLib.JS.ScaleUpPaths = function(paths, scale) {
        var i, j, p, round = Math.round;
        for (scale || (scale = 1), i = paths.length; i--; )
          for (j = paths[i].length; j--; )
            p = paths[i][j], p.X = round(p.X * scale), p.Y = round(p.Y * scale);
      }, ClipperLib.ExPolygons = function() {
        return [];
      }, ClipperLib.ExPolygon = function() {
        this.outer = null, this.holes = null;
      }, ClipperLib.JS.AddOuterPolyNodeToExPolygons = function(polynode, expolygons) {
        var ep = new ClipperLib.ExPolygon();
        ep.outer = polynode.Contour();
        var childs = polynode.Childs(), ilen = childs.length;
        ep.holes = new Array(ilen);
        var node, n, i, j, childs2, jlen;
        for (i = 0; i < ilen; i++)
          for (node = childs[i], ep.holes[i] = node.Contour(), j = 0, childs2 = node.Childs(), jlen = childs2.length; j < jlen; j++)
            n = childs2[j], ClipperLib.JS.AddOuterPolyNodeToExPolygons(n, expolygons);
        expolygons.push(ep);
      }, ClipperLib.JS.ExPolygonsToPaths = function(expolygons) {
        var a, i, alen, ilen, paths = new ClipperLib.Paths();
        for (a = 0, alen = expolygons.length; a < alen; a++)
          for (paths.push(expolygons[a].outer), i = 0, ilen = expolygons[a].holes.length; i < ilen; i++)
            paths.push(expolygons[a].holes[i]);
        return paths;
      }, ClipperLib.JS.PolyTreeToExPolygons = function(polytree) {
        var expolygons = new ClipperLib.ExPolygons(), node, i, childs, ilen;
        for (i = 0, childs = polytree.Childs(), ilen = childs.length; i < ilen; i++)
          node = childs[i], ClipperLib.JS.AddOuterPolyNodeToExPolygons(node, expolygons);
        return expolygons;
      };
    })();
  }
});

// ../work/lab/node_modules/@mapbox/point-geometry/index.js
function Point(x, y) {
  this.x = x, this.y = y;
}
Point.prototype = {
  /**
   * Clone this point, returning a new point that can be modified
   * without affecting the old one.
   * @return {Point} the clone
   */
  clone() {
    return new Point(this.x, this.y);
  },
  /**
   * Add this point's x & y coordinates to another point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  add(p) {
    return this.clone()._add(p);
  },
  /**
   * Subtract this point's x & y coordinates to from point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  sub(p) {
    return this.clone()._sub(p);
  },
  /**
   * Multiply this point's x & y coordinates by point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  multByPoint(p) {
    return this.clone()._multByPoint(p);
  },
  /**
   * Divide this point's x & y coordinates by point,
   * yielding a new point.
   * @param {Point} p the other point
   * @return {Point} output point
   */
  divByPoint(p) {
    return this.clone()._divByPoint(p);
  },
  /**
   * Multiply this point's x & y coordinates by a factor,
   * yielding a new point.
   * @param {number} k factor
   * @return {Point} output point
   */
  mult(k) {
    return this.clone()._mult(k);
  },
  /**
   * Divide this point's x & y coordinates by a factor,
   * yielding a new point.
   * @param {number} k factor
   * @return {Point} output point
   */
  div(k) {
    return this.clone()._div(k);
  },
  /**
   * Rotate this point around the 0, 0 origin by an angle a,
   * given in radians
   * @param {number} a angle to rotate around, in radians
   * @return {Point} output point
   */
  rotate(a) {
    return this.clone()._rotate(a);
  },
  /**
   * Rotate this point around p point by an angle a,
   * given in radians
   * @param {number} a angle to rotate around, in radians
   * @param {Point} p Point to rotate around
   * @return {Point} output point
   */
  rotateAround(a, p) {
    return this.clone()._rotateAround(a, p);
  },
  /**
   * Multiply this point by a 4x1 transformation matrix
   * @param {[number, number, number, number]} m transformation matrix
   * @return {Point} output point
   */
  matMult(m) {
    return this.clone()._matMult(m);
  },
  /**
   * Calculate this point but as a unit vector from 0, 0, meaning
   * that the distance from the resulting point to the 0, 0
   * coordinate will be equal to 1 and the angle from the resulting
   * point to the 0, 0 coordinate will be the same as before.
   * @return {Point} unit vector point
   */
  unit() {
    return this.clone()._unit();
  },
  /**
   * Compute a perpendicular point, where the new y coordinate
   * is the old x coordinate and the new x coordinate is the old y
   * coordinate multiplied by -1
   * @return {Point} perpendicular point
   */
  perp() {
    return this.clone()._perp();
  },
  /**
   * Return a version of this point with the x & y coordinates
   * rounded to integers.
   * @return {Point} rounded point
   */
  round() {
    return this.clone()._round();
  },
  /**
   * Return the magnitude of this point: this is the Euclidean
   * distance from the 0, 0 coordinate to this point's x and y
   * coordinates.
   * @return {number} magnitude
   */
  mag() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  },
  /**
   * Judge whether this point is equal to another point, returning
   * true or false.
   * @param {Point} other the other point
   * @return {boolean} whether the points are equal
   */
  equals(other) {
    return this.x === other.x && this.y === other.y;
  },
  /**
   * Calculate the distance from this point to another point
   * @param {Point} p the other point
   * @return {number} distance
   */
  dist(p) {
    return Math.sqrt(this.distSqr(p));
  },
  /**
   * Calculate the distance from this point to another point,
   * without the square root step. Useful if you're comparing
   * relative distances.
   * @param {Point} p the other point
   * @return {number} distance
   */
  distSqr(p) {
    let dx = p.x - this.x, dy = p.y - this.y;
    return dx * dx + dy * dy;
  },
  /**
   * Get the angle from the 0, 0 coordinate to this point, in radians
   * coordinates.
   * @return {number} angle
   */
  angle() {
    return Math.atan2(this.y, this.x);
  },
  /**
   * Get the angle from this point to another point, in radians
   * @param {Point} b the other point
   * @return {number} angle
   */
  angleTo(b) {
    return Math.atan2(this.y - b.y, this.x - b.x);
  },
  /**
   * Get the angle between this point and another point, in radians
   * @param {Point} b the other point
   * @return {number} angle
   */
  angleWith(b) {
    return this.angleWithSep(b.x, b.y);
  },
  /**
   * Find the angle of the two vectors, solving the formula for
   * the cross product a x b = |a||b|sin(θ) for θ.
   * @param {number} x the x-coordinate
   * @param {number} y the y-coordinate
   * @return {number} the angle in radians
   */
  angleWithSep(x, y) {
    return Math.atan2(
      this.x * y - this.y * x,
      this.x * x + this.y * y
    );
  },
  /** @param {[number, number, number, number]} m */
  _matMult(m) {
    let x = m[0] * this.x + m[1] * this.y, y = m[2] * this.x + m[3] * this.y;
    return this.x = x, this.y = y, this;
  },
  /** @param {Point} p */
  _add(p) {
    return this.x += p.x, this.y += p.y, this;
  },
  /** @param {Point} p */
  _sub(p) {
    return this.x -= p.x, this.y -= p.y, this;
  },
  /** @param {number} k */
  _mult(k) {
    return this.x *= k, this.y *= k, this;
  },
  /** @param {number} k */
  _div(k) {
    return this.x /= k, this.y /= k, this;
  },
  /** @param {Point} p */
  _multByPoint(p) {
    return this.x *= p.x, this.y *= p.y, this;
  },
  /** @param {Point} p */
  _divByPoint(p) {
    return this.x /= p.x, this.y /= p.y, this;
  },
  _unit() {
    return this._div(this.mag()), this;
  },
  _perp() {
    let y = this.y;
    return this.y = this.x, this.x = -y, this;
  },
  /** @param {number} angle */
  _rotate(angle) {
    let cos = Math.cos(angle), sin = Math.sin(angle), x = cos * this.x - sin * this.y, y = sin * this.x + cos * this.y;
    return this.x = x, this.y = y, this;
  },
  /**
   * @param {number} angle
   * @param {Point} p
   */
  _rotateAround(angle, p) {
    let cos = Math.cos(angle), sin = Math.sin(angle), x = p.x + cos * (this.x - p.x) - sin * (this.y - p.y), y = p.y + sin * (this.x - p.x) + cos * (this.y - p.y);
    return this.x = x, this.y = y, this;
  },
  _round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  },
  constructor: Point
};
Point.convert = function(p) {
  if (p instanceof Point)
    return (
      /** @type {Point} */
      p
    );
  if (Array.isArray(p))
    return new Point(+p[0], +p[1]);
  if (p.x !== void 0 && p.y !== void 0)
    return new Point(+p.x, +p.y);
  throw new Error("Expected [x, y] or {x, y} point format");
};

// ../work/lab/node_modules/@mapbox/vector-tile/index.js
var VectorTileFeature = class {
  /**
   * @param {PbfReader} pbf
   * @param {number} end
   * @param {number} extent
   * @param {string[]} keys
   * @param {(number | string | boolean)[]} values
   */
  constructor(pbf, end, extent, keys, values) {
    for (this.properties = /* @__PURE__ */ Object.create(null), this.extent = extent, this.type = 0, this.id = void 0, this._pbf = pbf, this._geometry = -1, this._keys = keys, this._values = values; pbf.pos < end; ) {
      let tag = pbf.readVarint();
      if (tag === 8) this.id = pbf.readVarint();
      else if (tag === 18) {
        let tagsEnd = pbf.readVarint() + pbf.pos;
        for (; pbf.pos < tagsEnd; ) {
          let key = keys[pbf.readVarint()], value = values[pbf.readVarint()];
          this.properties[key] = value;
        }
      } else tag === 24 ? this.type = /** @type {0 | 1 | 2 | 3} */
      pbf.readVarint() : (tag === 34 && (this._geometry = pbf.pos), pbf.skip(tag));
    }
  }
  loadGeometry() {
    if (this._geometry < 0) throw new Error("feature has no geometry");
    let pbf = this._pbf;
    pbf.pos = this._geometry;
    let end = pbf.readVarint() + pbf.pos, lines = [], line, cmd = 1, length = 0, x = 0, y = 0;
    for (; pbf.pos < end; ) {
      if (length <= 0) {
        let cmdLen = pbf.readVarint();
        if (cmd = cmdLen & 7, length = cmdLen >> 3, length === 0) continue;
      }
      if (length--, cmd === 1)
        x += pbf.readSVarint(), y += pbf.readSVarint(), line && lines.push(line), line = [new Point(x, y)];
      else if (cmd === 2)
        x += pbf.readSVarint(), y += pbf.readSVarint(), line && line.push(new Point(x, y));
      else if (cmd === 7)
        line && line.push(line[0].clone());
      else
        throw new Error(`unknown command ${cmd}`);
    }
    return line && lines.push(line), lines;
  }
  bbox() {
    if (this._geometry < 0) throw new Error("feature has no geometry");
    let pbf = this._pbf;
    pbf.pos = this._geometry;
    let end = pbf.readVarint() + pbf.pos, cmd = 1, length = 0, x = 0, y = 0, x1 = 1 / 0, x2 = -1 / 0, y1 = 1 / 0, y2 = -1 / 0;
    for (; pbf.pos < end; ) {
      if (length <= 0) {
        let cmdLen = pbf.readVarint();
        if (cmd = cmdLen & 7, length = cmdLen >> 3, length === 0) continue;
      }
      if (length--, cmd === 1 || cmd === 2)
        x += pbf.readSVarint(), y += pbf.readSVarint(), x < x1 && (x1 = x), x > x2 && (x2 = x), y < y1 && (y1 = y), y > y2 && (y2 = y);
      else if (cmd !== 7)
        throw new Error(`unknown command ${cmd}`);
    }
    return [x1, y1, x2, y2];
  }
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} z
   * @return {Feature}
   */
  toGeoJSON(x, y, z) {
    let size = this.extent * Math.pow(2, z), x0 = this.extent * x, y0 = this.extent * y, vtCoords = this.loadGeometry();
    function projectPoint(p) {
      return [
        (p.x + x0) * 360 / size - 180,
        360 / Math.PI * Math.atan(Math.exp((1 - (p.y + y0) * 2 / size) * Math.PI)) - 90
      ];
    }
    function projectLine(line) {
      return line.map(projectPoint);
    }
    let geometry;
    if (this.type === 1) {
      let points = [];
      for (let line of vtCoords)
        points.push(line[0]);
      let coordinates = projectLine(points);
      geometry = points.length === 1 ? { type: "Point", coordinates: coordinates[0] } : { type: "MultiPoint", coordinates };
    } else if (this.type === 2) {
      let coordinates = vtCoords.map(projectLine);
      geometry = coordinates.length === 1 ? { type: "LineString", coordinates: coordinates[0] } : { type: "MultiLineString", coordinates };
    } else if (this.type === 3) {
      let polygons = classifyRings(vtCoords), coordinates = [];
      for (let polygon of polygons)
        coordinates.push(polygon.map(projectLine));
      geometry = coordinates.length === 1 ? { type: "Polygon", coordinates: coordinates[0] } : { type: "MultiPolygon", coordinates };
    } else
      throw new Error("unknown feature type");
    let result = {
      type: "Feature",
      geometry,
      properties: this.properties
    };
    return this.id != null && (result.id = this.id), result;
  }
};
VectorTileFeature.types = ["Unknown", "Point", "LineString", "Polygon"];
function classifyRings(rings) {
  let len = rings.length;
  if (len <= 1) return [rings];
  let polygons = [], polygon, ccw;
  for (let i = 0; i < len; i++) {
    let area3 = signedArea(rings[i]);
    area3 !== 0 && (ccw === void 0 && (ccw = area3 < 0), ccw === area3 < 0 ? (polygon && polygons.push(polygon), polygon = [rings[i]]) : polygon && polygon.push(rings[i]));
  }
  return polygon && polygons.push(polygon), polygons;
}
function signedArea(ring) {
  let sum = 0;
  for (let i = 0, len = ring.length, j = len - 1, p1, p2; i < len; j = i++)
    p1 = ring[i], p2 = ring[j], sum += (p2.x - p1.x) * (p1.y + p2.y);
  return sum;
}
var VectorTileLayer = class {
  /**
   * @param {PbfReader} pbf
   * @param {number} [end]
   */
  constructor(pbf, end) {
    for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = pbf, this._keys = [], this._values = [], this._features = [], end === void 0 && (end = pbf.length); pbf.pos < end; ) {
      let tag = pbf.readVarint();
      tag === 10 ? this.name = pbf.readString() : tag === 18 ? (this._features.push(pbf.pos), pbf.skip(tag)) : tag === 26 ? this._keys.push(pbf.readString()) : tag === 34 ? this._values.push(readValueMessage(pbf)) : tag === 40 ? this.extent = pbf.readVarint() : tag === 120 ? this.version = pbf.readVarint() : pbf.skip(tag);
    }
    this.length = this._features.length;
  }
  /** return feature `i` from this layer as a `VectorTileFeature`
   * @param {number} i
   */
  feature(i) {
    if (i < 0 || i >= this._features.length) throw new Error("feature index out of bounds");
    this._pbf.pos = this._features[i];
    let end = this._pbf.readVarint() + this._pbf.pos;
    return new VectorTileFeature(this._pbf, end, this.extent, this._keys, this._values);
  }
};
function readValueMessage(pbf) {
  let value = null, end = pbf.readVarint() + pbf.pos;
  for (; pbf.pos < end; ) {
    let tag = pbf.readVarint();
    value = tag === 10 ? pbf.readString() : tag === 21 ? pbf.readFloat() : tag === 25 ? pbf.readDouble() : tag === 32 ? pbf.readVarint(!0) : tag === 40 ? pbf.readVarint() : tag === 48 ? pbf.readSVarint() : tag === 56 ? pbf.readBoolean() : (pbf.skip(tag), null);
  }
  if (value == null)
    throw new Error("unknown feature value");
  return value;
}
var VectorTile = class {
  /**
   * @param {PbfReader} pbf
   * @param {number} [end]
   */
  constructor(pbf, end = pbf.length) {
    let layers = /* @__PURE__ */ Object.create(null);
    for (; pbf.pos < end; ) {
      let tag = pbf.readVarint();
      if (tag === 26) {
        let layer = new VectorTileLayer(pbf, pbf.readVarint() + pbf.pos);
        layer.length && (layers[layer.name] = layer);
      } else pbf.skip(tag);
    }
    this.layers = layers;
  }
};

// ../work/lab/node_modules/pbf/index.js
var TEXT_DECODER_MIN_LENGTH = 12, TEXT_DECODER_MIN_LENGTH_NON_ASCII = 32, utf8TextDecoder = new TextDecoder(), PBF_VARINT = 0, PBF_FIXED64 = 1, PBF_BYTES = 2, PBF_FIXED32 = 5, PbfReader = class {
  /**
   * @param {Uint8Array | ArrayBuffer} buf
   */
  constructor(buf) {
    this.buf = ArrayBuffer.isView(buf) ? buf : new Uint8Array(buf), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
  }
  /**
   * @template T
   * @param {(tag: number, result: T, pbf: PbfReader) => void} readField
   * @param {T} result
   * @param {number} [end]
   */
  readFields(readField, result, end = this.length) {
    let field;
    for (; field = this.nextField(end); )
      readField(field, result, this);
    return result;
  }
  /**
   * @template T
   * @param {(tag: number, result: T, pbf: PbfReader) => void} readField
   * @param {T} result
   */
  readMessage(readField, result) {
    return this.readFields(readField, result, this.readVarint() + this.pos);
  }
  readFixed32() {
    let val = this.dataView.getUint32(this.pos, !0);
    return this.pos += 4, val;
  }
  readSFixed32() {
    let val = this.dataView.getInt32(this.pos, !0);
    return this.pos += 4, val;
  }
  // 64-bit int handling is based on github.com/dpw/node-buffer-more-ints (MIT-licensed)
  readFixed64() {
    let val = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * 4294967296;
    return this.pos += 8, val;
  }
  readSFixed64() {
    let val = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * 4294967296;
    return this.pos += 8, val;
  }
  readFloat() {
    let val = this.dataView.getFloat32(this.pos, !0);
    return this.pos += 4, val;
  }
  readDouble() {
    let val = this.dataView.getFloat64(this.pos, !0);
    return this.pos += 8, val;
  }
  /**
   * @param {boolean} [isSigned]
   */
  readVarint(isSigned) {
    let buf = this.buf, b0 = buf[this.pos++];
    if (b0 < 128) return b0;
    let val = b0 & 127, b;
    return b = buf[this.pos++], val |= (b & 127) << 7, b < 128 || (b = buf[this.pos++], val |= (b & 127) << 14, b < 128) || (b = buf[this.pos++], val |= (b & 127) << 21, b < 128) ? val : (b = buf[this.pos], val |= (b & 15) << 28, readVarintRemainder(val, isSigned, this));
  }
  readSVarint() {
    let num = this.readVarint();
    return num < 4294967296 ? num >>> 1 ^ -(num & 1) : num % 2 === 1 ? (num + 1) / -2 : num / 2;
  }
  readBoolean() {
    return !!this.readVarint();
  }
  readString() {
    let end = this.readVarint() + this.pos, pos = this.pos;
    return this.pos = end, end - pos >= (this.buf[pos] < 128 ? TEXT_DECODER_MIN_LENGTH : TEXT_DECODER_MIN_LENGTH_NON_ASCII) ? utf8TextDecoder.decode(this.buf.subarray(pos, end)) : readUtf8(this.buf, pos, end);
  }
  readBytes() {
    let end = this.readVarint() + this.pos, buffer = this.buf.subarray(this.pos, end);
    return this.pos = end, buffer;
  }
  // verbose for performance reasons; doesn't affect gzipped size
  /**
   * @param {number[]} [arr]
   * @param {boolean} [isSigned]
   */
  readPackedVarint(arr = [], isSigned) {
    let end = this.readPackedEnd(), buf = this.buf, pos = this.pos;
    for (; pos < end; ) {
      let b0 = buf[pos];
      if (b0 < 128) {
        arr.push(b0), pos++;
        continue;
      }
      let b1 = buf[pos + 1];
      if (b1 < 128) {
        arr.push(b0 & 127 | b1 << 7), pos += 2;
        continue;
      }
      this.pos = pos, arr.push(this.readVarint(isSigned)), pos = this.pos;
    }
    return this.pos = pos, arr;
  }
  /** @param {number[]} [arr] */
  readPackedSVarint(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readSVarint());
    return arr;
  }
  /** @param {boolean[]} [arr] */
  readPackedBoolean(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readBoolean());
    return arr;
  }
  /** @param {number[]} [arr] */
  readPackedFloat(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readFloat());
    return arr;
  }
  /** @param {number[]} [arr] */
  readPackedDouble(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readDouble());
    return arr;
  }
  /** @param {number[]} [arr] */
  readPackedFixed32(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readFixed32());
    return arr;
  }
  /** @param {number[]} [arr] */
  readPackedSFixed32(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readSFixed32());
    return arr;
  }
  /** @param {number[]} [arr] */
  readPackedFixed64(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readFixed64());
    return arr;
  }
  /** @param {number[]} [arr] */
  readPackedSFixed64(arr = []) {
    let end = this.readPackedEnd();
    for (; this.pos < end; ) arr.push(this.readSFixed64());
    return arr;
  }
  readPackedEnd() {
    return this.type === PBF_BYTES ? this.readVarint() + this.pos : this.pos + 1;
  }
  /**
   * Advance to the next field. Returns the field number, or 0 at end-of-message.
   * @param {number} [end]
   */
  nextField(end = this.length) {
    if (this.pos === this._valueStart && this.skip(this.type), this.pos >= end) return 0;
    let tag = this.readVarint();
    return this.type = tag & 7, this._valueStart = this.pos, tag >>> 3;
  }
  /** @param {number} val */
  skip(val) {
    let type = val & 7;
    if (type === PBF_VARINT) for (; this.buf[this.pos++] > 127; )
      ;
    else if (type === PBF_BYTES) this.pos = this.readVarint() + this.pos;
    else if (type === PBF_FIXED32) this.pos += 4;
    else if (type === PBF_FIXED64) this.pos += 8;
    else throw new Error(`Unimplemented type: ${type}`);
  }
};
function readVarintRemainder(l, s, p) {
  let buf = p.buf, h, b;
  if (b = buf[p.pos++], h = (b & 112) >> 4, b < 128 || (b = buf[p.pos++], h |= (b & 127) << 3, b < 128) || (b = buf[p.pos++], h |= (b & 127) << 10, b < 128) || (b = buf[p.pos++], h |= (b & 127) << 17, b < 128) || (b = buf[p.pos++], h |= (b & 127) << 24, b < 128) || (b = buf[p.pos++], h |= (b & 1) << 31, b < 128)) return toNum(l, h, s);
  throw new Error("Expected varint not more than 10 bytes");
}
function toNum(low, high, isSigned) {
  return isSigned ? high * 4294967296 + (low >>> 0) : (high >>> 0) * 4294967296 + (low >>> 0);
}
function readUtf8(buf, pos, end) {
  let str = "";
  for (let i = pos; i < end; i++) {
    let c = buf[i];
    if (c > 127) {
      let b1 = buf[i + 1] ^ 128, b2 = buf[i + 2] ^ 128;
      if (c >= 194 && c < 224 && b1 < 64 && i + 1 < end)
        c = (c & 31) << 6 | b1, i++;
      else if ((c & 240) === 224 && b1 < 64 && b2 < 64 && i + 2 < end && (c = (c & 15) << 12 | b1 << 6 | b2) >= 2048 && (c < 55296 || c > 57343))
        i += 2;
      else
        return utf8TextDecoder.decode(buf.subarray(pos, end));
    }
    str += String.fromCharCode(c);
  }
  return str;
}

// ../work/lab/node_modules/earcut/src/earcut.js
var steiners = /* @__PURE__ */ new Set(), splitStack = [], filteredOut = !1, ringsArea = 0, earsArea = 0;
function earcut(data, holeIndices, dim = 2) {
  let hasHoles = holeIndices && holeIndices.length, outerLen = hasHoles ? holeIndices[0] * dim : data.length;
  steiners.size && steiners.clear(), ringsArea = earsArea = 0;
  let outerNode = linkedList(data, 0, outerLen, dim, !0), triangles = [];
  if (!outerNode || outerNode.next === outerNode.prev) return triangles;
  let minX = 0, minY = 0, invSize = 0;
  if (hasHoles && (outerNode = eliminateHoles(data, holeIndices, outerNode, dim)), data.length > 80 * dim) {
    minX = data[0], minY = data[1];
    let maxX = minX, maxY = minY;
    for (let i = dim; i < outerLen; i += dim) {
      let x = data[i], y = data[i + 1];
      x < minX && (minX = x), y < minY && (minY = y), x > maxX && (maxX = x), y > maxY && (maxY = y);
    }
    invSize = Math.max(maxX - minX, maxY - minY), invSize = invSize !== 0 ? 32767 / invSize : 0;
  }
  for (earcutLinked(outerNode, triangles, minX, minY, invSize); splitStack.length; ) earcutLinked(
    /** @type {Node} */
    splitStack.pop(),
    triangles,
    minX,
    minY,
    invSize
  );
  return triangles;
}
function linkedList(data, start, end, dim, clockwise) {
  let last = null, sum = signedArea2(data, start, end, dim);
  if (ringsArea += clockwise ? Math.abs(sum) : -Math.abs(sum), clockwise === sum > 0)
    for (let i = start; i < end; i += dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
  else
    for (let i = end - dim; i >= start; i -= dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
  return last && equals(last, last.next) && (removeNode(last), last = last.next), last;
}
function filterPoints(start, end = start) {
  let full = end === start, p = start, again;
  do
    again = !1, p !== p.next && (steiners.size === 0 || !steiners.has(p)) && (equals(p, p.next) || area(p.prev, p, p.next) === 0) ? ((full || p === end) && (end = p.prev), filteredOut = !0, removeNode(p), p = p.prev, again = !0) : (full || p !== end) && (p = p.next, again = !full);
  while (again || p !== end);
  return end;
}
function earcutLinked(ear, triangles, minX, minY, invSize) {
  invSize && indexCurve(ear, minX, minY, invSize);
  let stop = ear, cured = !1, convex = invSize ? isConvex(ear) : !1, sum = 0;
  for (; ear.prev !== ear.next; ) {
    let prev = ear.prev, next = ear.next, earArea = area(prev, ear, next);
    if (earArea < 0 && (convex || (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)))) {
      triangles.push(prev.i, ear.i, next.i), sum -= earArea, removeNode(ear), ear = next, stop = next;
      continue;
    }
    if (convex = !1, ear = next, ear === stop) {
      if (filteredOut = !1, ear = filterPoints(ear), filteredOut) {
        stop = ear;
        continue;
      }
      if (!cured) {
        ear = cureLocalIntersections(ear, triangles), stop = ear, cured = !0;
        continue;
      }
      splitEarcut(ear);
      break;
    }
  }
  earsArea += sum;
}
function isConvex(start) {
  let p = start;
  do {
    if (area(p.prev, p, p.next) >= 0) return !1;
    p = p.next;
  } while (p !== start);
  return !0;
}
function isEar(ear) {
  let a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy), p = c.next;
  for (; p !== a; ) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return !1;
    p = p.next;
  }
  return !0;
}
function isEarHashed(ear, minX, minY, invSize) {
  let a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy), minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize), p = ear.prevZ;
  for (; p && p.z >= minZ; ) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== c && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return !1;
    p = p.prevZ;
  }
  let n = ear.nextZ;
  for (; n && n.z <= maxZ; ) {
    if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== c && !(ax === n.x && ay === n.y) && pointInTriangle(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return !1;
    n = n.nextZ;
  }
  return !0;
}
function cureLocalIntersections(start, triangles) {
  let p = start, cured = !1;
  do {
    let a = p.prev, b = p.next.next;
    intersects(a, p, p.next, b, !1) && locallyInside(a, b) && locallyInside(b, a) && (triangles.push(a.i, p.i, b.i), earsArea += Math.abs(area(a, p, b)), removeNode(p), removeNode(p.next), p = start = b, cured = !0), p = p.next;
  } while (p !== start);
  return cured ? filterPoints(p) : p;
}
function splitEarcut(start) {
  let a = start;
  do {
    let b = a.next.next;
    for (; b !== a.prev; ) {
      if (a.i !== b.i && isValidDiagonal(a, b)) {
        let c = splitPolygon(a, b);
        a = filterPoints(a, a.next), c = filterPoints(c, c.next), splitStack.push(c, a);
        return;
      }
      b = b.next;
    }
    a = a.next;
  } while (a !== start);
}
var indexActive = !1;
function eliminateHoles(data, holeIndices, outerNode, dim) {
  let queue2 = [];
  for (let i = 0, len = holeIndices.length; i < len; i++) {
    let start = holeIndices[i] * dim, end = i < len - 1 ? holeIndices[i + 1] * dim : data.length, list = (
      /** @type {Node} */
      linkedList(data, start, end, dim, !1)
    );
    list === list.next && steiners.add(list), queue2.push(getLeftmost(list));
  }
  queue2.sort(compareXYSlope), buildBlockIndex(data.length / dim, holeIndices.length), indexSegment(outerNode, outerNode), indexActive = !0;
  for (let i = 0; i < queue2.length; i++)
    outerNode = eliminateHole(queue2[i], outerNode);
  return indexActive = !1, filterPoints(outerNode);
}
function compareXYSlope(a, b) {
  return a.x - b.x || a.y - b.y || (a.next.y - a.y) / (a.next.x - a.x) - (b.next.y - b.y) / (b.next.x - b.x);
}
function eliminateHole(hole, outerNode) {
  let bridge = findHoleBridge(hole, outerNode);
  if (!bridge)
    return outerNode;
  let bridgeReverse = splitPolygon(bridge, hole), bridge2 = bridgeReverse.next;
  indexSegment(bridge, bridge2.next), filterPoints(bridgeReverse.prev, bridgeReverse);
  let a = bridge.prev;
  return area(a, bridge, hole) === 0 && (a.x - bridge.x) * (hole.x - bridge.x) + (a.y - bridge.y) * (hole.y - bridge.y) < 0 ? bridge : filterPoints(bridge, bridge.next);
}
var K = 16, blockBBox = new Float64Array(0), numBlocks = 0, blockHead = [], blockStop = [];
function buildBlockIndex(maxNodes, numHoles) {
  let maxBlocks = Math.ceil((maxNodes + 2 * numHoles) / K) + numHoles + 2;
  blockBBox.length < maxBlocks * 4 && (blockBBox = new Float64Array(maxBlocks * 4)), numBlocks = 0;
}
function indexSegment(head, stop) {
  let p = head;
  do {
    let b = numBlocks++;
    blockHead[b] = p;
    let minX = p.x, minY = p.y, maxX = p.x, maxY = p.y, k = 0;
    do {
      let c = p.next;
      p.z = b, c.x < minX && (minX = c.x), c.x > maxX && (maxX = c.x), c.y < minY && (minY = c.y), c.y > maxY && (maxY = c.y), p = c;
    } while (++k < K && p !== stop);
    blockStop[b] = p;
    let g = b * 4;
    blockBBox[g] = minX, blockBBox[g + 1] = minY, blockBBox[g + 2] = maxX, blockBBox[g + 3] = maxY;
  } while (p !== stop);
}
function growBlock(head, tail) {
  let g = head.z * 4;
  tail.x < blockBBox[g] && (blockBBox[g] = tail.x), tail.y < blockBBox[g + 1] && (blockBBox[g + 1] = tail.y), tail.x > blockBBox[g + 2] && (blockBBox[g + 2] = tail.x), tail.y > blockBBox[g + 3] && (blockBBox[g + 3] = tail.y);
}
function liveBlockStop(b) {
  let stop = blockStop[b];
  for (; stop.prev.next !== stop; ) stop = stop.next;
  return blockStop[b] = stop, stop;
}
function liveBlockHead(b) {
  let head = blockHead[b];
  for (; head.prev.next !== head; ) head = head.next;
  return blockHead[b] = head, head;
}
function findHoleBridge(hole, outerNode) {
  let p = outerNode, hx = hole.x, hy = hole.y, qx = -1 / 0, m;
  if (equals(hole, p)) return p;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (hy < blockBBox[g + 1] || hy > blockBBox[g + 3] || blockBBox[g] > hx || blockBBox[g + 2] <= qx) continue;
    let stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (equals(hole, p.next)) return p.next;
      if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
        let x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
        if (x <= hx && x > qx && (qx = x, m = p.x < p.next.x ? p : p.next, x === hx))
          return m;
      }
      p = p.next;
    } while (p !== stop);
  }
  if (!m) return null;
  let mx = m.x, my = m.y, tminY = Math.min(hy, my), tmaxY = Math.max(hy, my), tanMin = 1 / 0;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (blockBBox[g + 2] < mx || blockBBox[g] > hx || blockBBox[g + 3] < tminY || blockBBox[g + 1] > tmaxY) continue;
    let stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (hx >= p.x && p.x >= mx && hx !== p.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
        let tan = Math.abs(hy - p.y) / (hx - p.x);
        (locallyInside(p, hole) || p.y === hy && p.next.y === hy && p.next.x > hx) && (tan < tanMin || tan === tanMin && (p.x > m.x || p.x === m.x && sectorContainsSector(m, p))) && (m = p, tanMin = tan);
      }
      p = p.next;
    } while (p !== stop);
  }
  return m;
}
function sectorContainsSector(m, p) {
  return area(m.prev, m, p.prev) < 0 && area(p.next, m, m.next) < 0;
}
var sortArr = [], sortBuf = [], zArr = new Uint32Array(0), zBuf = new Uint32Array(0), counts = new Uint32Array(256);
function indexCurve(start, minX, minY, invSize) {
  let p = start, n = 0;
  do
    p.z = zOrder(p.x, p.y, minX, minY, invSize), sortArr[n++] = p, p = p.next;
  while (p !== start);
  sortNodes(n);
  let prev = null;
  for (let i = 0; i < n; i++) {
    let node = sortArr[i];
    node.prevZ = prev, prev && (prev.nextZ = node), prev = node;
  }
  prev.nextZ = null, sortArr.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  ), sortBuf.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
}
function sortNodes(n) {
  if (n <= 32) {
    for (let i = 1; i < n; i++) {
      let node = sortArr[i], z = node.z, j = i - 1;
      for (; j >= 0 && sortArr[j].z > z; )
        sortArr[j + 1] = sortArr[j], j--;
      sortArr[j + 1] = node;
    }
    return;
  }
  zArr.length < n && (zArr = new Uint32Array(n), zBuf = new Uint32Array(n), sortBuf = new Array(n));
  for (let i = 0; i < n; i++) zArr[i] = sortArr[i].z;
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 0), radixPass(n, sortBuf, zBuf, sortArr, zArr, 8), radixPass(n, sortArr, zArr, sortBuf, zBuf, 16), radixPass(n, sortBuf, zBuf, sortArr, zArr, 24);
}
function radixPass(n, src, srcZ, dst, dstZ, shift) {
  counts.fill(0);
  for (let i = 0; i < n; i++) counts[srcZ[i] >>> shift & 255]++;
  let sum = 0;
  for (let b = 0; b < 256; b++) {
    let c = counts[b];
    counts[b] = sum, sum += c;
  }
  for (let i = 0; i < n; i++) {
    let z = srcZ[i], pos = counts[z >>> shift & 255]++;
    dst[pos] = src[i], dstZ[pos] = z;
  }
}
function zOrder(x, y, minX, minY, invSize) {
  return x = (x - minX) * invSize | 0, y = (y - minY) * invSize | 0, x = (x | x << 8) & 16711935, x = (x | x << 4) & 252645135, x = (x | x << 2) & 858993459, x = (x | x << 1) & 1431655765, y = (y | y << 8) & 16711935, y = (y | y << 4) & 252645135, y = (y | y << 2) & 858993459, y = (y | y << 1) & 1431655765, x | y << 1;
}
function getLeftmost(start) {
  let p = start, leftmost = start;
  do
    (p.x < leftmost.x || p.x === leftmost.x && p.y < leftmost.y) && (leftmost = p), p = p.next;
  while (p !== start);
  return leftmost;
}
function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
  return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
}
function isValidDiagonal(a, b) {
  let zeroLength = equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0;
  return a.next.i !== b.i && (zeroLength || locallyInside(a, b) && locallyInside(b, a) && // // locally visible
  (area(a.prev, a, b.prev) !== 0 || area(a, b.prev, b) !== 0)) && // no opposite-facing sectors
  !intersectsPolygon(a, b) && (zeroLength || middleInside(a, b));
}
function area(p, q, r) {
  return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
}
function equals(p1, p2) {
  return p1.x === p2.x && p1.y === p2.y;
}
function intersects(p1, q1, p2, q2, includeBoundary = !0) {
  let o1 = area(p1, q1, p2), o2 = area(p1, q1, q2), o3 = area(p2, q2, p1), o4 = area(p2, q2, q1);
  return (o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0) ? !0 : includeBoundary ? !!(o1 === 0 && onSegment(p1, p2, q1) || o2 === 0 && onSegment(p1, q2, q1) || o3 === 0 && onSegment(p2, p1, q2) || o4 === 0 && onSegment(p2, q1, q2)) : !1;
}
function onSegment(p, q, r) {
  return q.x <= Math.max(p.x, r.x) && q.x >= Math.min(p.x, r.x) && q.y <= Math.max(p.y, r.y) && q.y >= Math.min(p.y, r.y);
}
function intersectsPolygon(a, b) {
  let minX = Math.min(a.x, b.x), maxX = Math.max(a.x, b.x), minY = Math.min(a.y, b.y), maxY = Math.max(a.y, b.y), p = a;
  do {
    let n = p.next;
    if (p.x > maxX && n.x > maxX || p.x < minX && n.x < minX || p.y > maxY && n.y > maxY || p.y < minY && n.y < minY) {
      p = n;
      continue;
    }
    if (p.i !== a.i && n.i !== a.i && p.i !== b.i && n.i !== b.i && intersects(p, n, a, b)) return !0;
    p = n;
  } while (p !== a);
  return !1;
}
function locallyInside(a, b) {
  return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
}
function middleInside(a, b) {
  let p = a, inside = !1, px = (a.x + b.x) / 2, py = (a.y + b.y) / 2;
  do {
    let n = p.next;
    p.y > py != n.y > py && px < (n.x - p.x) * (py - p.y) / (n.y - p.y) + p.x && (inside = !inside), p = n;
  } while (p !== a);
  return inside;
}
function splitPolygon(a, b) {
  let a2 = createNode(a.i, a.x, a.y), b2 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
  return a.next = b, b.prev = a, a2.next = an, an.prev = a2, b2.next = a2, a2.prev = b2, bp.next = b2, b2.prev = bp, b2;
}
function insertNode(i, x, y, last) {
  let p = createNode(i, x, y);
  return last ? (p.next = last.next, p.prev = last, last.next.prev = p, last.next = p) : (p.prev = p, p.next = p), p;
}
function removeNode(p) {
  p.next.prev = p.prev, p.prev.next = p.next, p.prevZ && (p.prevZ.nextZ = p.nextZ), p.nextZ && (p.nextZ.prevZ = p.prevZ), indexActive && growBlock(p.prev, p.next);
}
function createNode(i, x, y) {
  return (
    /** @type {Node} */
    /** @type {unknown} */
    {
      i,
      // vertex index in coordinates array
      x,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value; doubles as owning block in the hole-bridge index during eliminateHoles
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null
    }
  );
}
function signedArea2(data, start, end, dim) {
  let y0 = data[start + 1], sum = 0;
  for (let i = start, j = end - dim; i < end; i += dim)
    sum += (data[j] - data[i]) * (data[i + 1] - y0 + (data[j + 1] - y0)), j = i;
  return sum;
}

// src/world.worker.src.js
var import_clipper_lib = __toESM(require_clipper());

// js/geo.js
var D2R = Math.PI / 180, R2D = 180 / Math.PI, WORLD = 2 * Math.PI * 6378137, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, v) => (v = clamp((v - a) / (b - a)), v * v * (3 - 2 * v));
function hash2(x, y = 0, s = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1274126177) | 0;
  return h = Math.imul(h ^ h >>> 13, 1274126177), h ^= h >>> 16, (h >>> 0) / 4294967296;
}
function strHash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++)
    h ^= s.charCodeAt(i), h = Math.imul(h, 16777619);
  return h >>> 0;
}
var Frame = class _Frame {
  constructor(lat0, lon0) {
    this.lat0 = lat0, this.lon0 = lon0, this.k = Math.cos(lat0 * D2R), this.u0 = lon0 / 360 + 0.5, this.v0 = _Frame.v(lat0), this.S = WORLD * this.k;
  }
  static v(lat) {
    let s = Math.sin(clamp(lat, -85, 85) * D2R);
    return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
  }
  toXZ(lat, lon) {
    return [(lon / 360 + 0.5 - this.u0) * this.S, (_Frame.v(lat) - this.v0) * this.S];
  }
  toLL(x, z) {
    let u = this.u0 + x / this.S, v = this.v0 + z / this.S;
    return [R2D * (2 * Math.atan(Math.exp(Math.PI * (1 - 2 * v))) - Math.PI / 2), (u - 0.5) * 360];
  }
  tileSize(z) {
    return this.S / 2 ** z;
  }
  tileAt(x, z, zoom) {
    let n = 2 ** zoom;
    return [Math.floor((this.u0 + x / this.S) * n), Math.floor((this.v0 + z / this.S) * n)];
  }
  tileOrigin(tx, ty, zoom) {
    let n = 2 ** zoom;
    return [(tx / n - this.u0) * this.S, (ty / n - this.v0) * this.S];
  }
}, EZ = 12, Elev = class {
  constructor(frame2) {
    this.f = frame2, this.t = /* @__PURE__ */ new Map(), this.px = frame2.tileSize(EZ) / 256, this.last = null;
  }
  add(tx, ty, ground, water) {
    this.t.set(tx + "," + ty, { ground, water }), this.last = null;
  }
  has(tx, ty) {
    return this.t.has(tx + "," + ty);
  }
  at(gx, gy, k) {
    let tx = gx >> 8, ty = gy >> 8, L = this.last;
    if (!L || L.tx !== tx || L.ty !== ty) {
      let d = this.t.get(tx + "," + ty);
      if (!d) return this.fallback ?? 0;
      L = this.last = { tx, ty, d };
    }
    return L.d[k][(gy & 255) << 8 | gx & 255];
  }
  sample(x, z, k = "ground") {
    let n = 2 ** EZ * 256, X = (this.f.u0 + x / this.f.S) * n - 0.5, Y = (this.f.v0 + z / this.f.S) * n - 0.5, ix = Math.floor(X), iy = Math.floor(Y), fx = X - ix, fy = Y - iy, c = (a, b, c2, d, t) => b + 0.5 * t * (c2 - a + t * (2 * a - 5 * b + 4 * c2 - d + t * (3 * (b - c2) + d - a)));
    if (k === "water") {
      let a = this.at(ix, iy, k), b = this.at(ix + 1, iy, k), e = this.at(ix, iy + 1, k), g = this.at(ix + 1, iy + 1, k);
      return lerp(lerp(a, b, fx), lerp(e, g, fx), fy);
    }
    let r = [0, 0, 0, 0];
    for (let j = -1; j < 3; j++) r[j + 1] = c(this.at(ix - 1, iy + j, k), this.at(ix, iy + j, k), this.at(ix + 1, iy + j, k), this.at(ix + 2, iy + j, k), fx);
    return c(r[0], r[1], r[2], r[3], fy);
  }
};

// src/world.worker.src.js
var cfg, frame, elev;
var gen = 0, VZ = 14, CZ = 17, vt = /* @__PURE__ */ new Map(), raw = /* @__PURE__ */ new Map(), proc = /* @__PURE__ */ new Map(), post = (m, t) => self.postMessage(m, t || []), active = 0, wait = [];
async function get(url, type) {
  active >= 8 && await new Promise((r) => wait.push(r)), active++;
  try {
    for (let k = 0; ; k++)
      try {
        let c = new AbortController(), to = setTimeout(() => c.abort(), 2e4), r = await fetch(url, { signal: c.signal, mode: "cors" });
        if (clearTimeout(to), r.status === 404 || r.status === 204) return null;
        if (!r.ok) throw new Error("HTTP " + r.status);
        return type === "blob" ? await r.blob() : type === "json" ? await r.json() : await r.arrayBuffer();
      } catch (e) {
        if (k >= 3) throw e;
        await new Promise((r) => setTimeout(r, 600 * 2 ** k));
      }
  } finally {
    active--, wait.shift()?.();
  }
}
var tj, tileTemplate = () => tj ??= (async () => {
  for (let u of cfg.vectorTileJSON)
    try {
      let j = await get(u, "json");
      if (j?.tiles?.[0]) return j.tiles[0];
    } catch (e) {
      post({ t: "net", what: "\uC9C0\uB3C4", err: String(e.message || e) });
    }
  throw tj = null, new Error("\uC9C0\uB3C4 \uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4");
})(), rawTile = (x, y) => {
  let k = x + "," + y;
  return raw.has(k) || raw.set(k, (async () => {
    let o = new Float32Array(65536);
    try {
      let b = await get(cfg.elevation.replace("{z}", EZ).replace("{x}", x).replace("{y}", y), "blob");
      if (!b) return o;
      let im = await createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" }), c = new OffscreenCanvas(256, 256), g = c.getContext("2d", { willReadFrequently: !0 });
      g.drawImage(im, 0, 0);
      let d = g.getImageData(0, 0, 256, 256).data;
      for (let i = 0; i < 65536; i++) o[i] = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
    } catch (e) {
      throw raw.delete(k), e;
    }
    return o;
  })()), raw.get(k);
};
function filt(a, w, r, max) {
  let t = new Float32Array(a.length), o = new Float32Array(a.length), f = max ? Math.max : Math.min;
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    let v = a[y * w + x];
    for (let k = -r; k <= r; k++) v = f(v, a[y * w + clamp(x + k, 0, w - 1)]);
    t[y * w + x] = v;
  }
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    let v = t[y * w + x];
    for (let k = -r; k <= r; k++) v = f(v, t[clamp(y + k, 0, w - 1) * w + x]);
    o[y * w + x] = v;
  }
  return o;
}
function gauss(a, w, s) {
  let r = Math.ceil(s * 2.5), K2 = [], sum = 0;
  for (let i = -r; i <= r; i++) {
    let v = Math.exp(-i * i / (2 * s * s));
    K2.push(v), sum += v;
  }
  let t = new Float32Array(a.length), o = new Float32Array(a.length);
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    let v = 0;
    for (let k = -r; k <= r; k++) v += K2[k + r] * a[y * w + clamp(x + k, 0, w - 1)];
    t[y * w + x] = v / sum;
  }
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    let v = 0;
    for (let k = -r; k <= r; k++) v += K2[k + r] * t[clamp(y + k, 0, w - 1) * w + x];
    o[y * w + x] = v / sum;
  }
  return o;
}
var procTile = (x, y) => {
  let k = x + "," + y;
  return proc.has(k) || proc.set(k, (async () => {
    let g0 = gen, P = 24, w = 256 + 2 * P, m = new Float32Array(w * w), T = await Promise.all([-1, 0, 1].flatMap((j) => [-1, 0, 1].map((i) => rawTile(x + i, y + j))));
    if (g0 !== gen) return;
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
      let X = i - P + 256, Y = j - P + 256;
      m[j * w + i] = Math.max(-5, T[(Y >> 8) * 3 + (X >> 8)][(Y & 255) << 8 | X & 255]);
    }
    let mn = filt(m, w, 3, !1), op = gauss(filt(mn, w, 3, !0), w, 1.6), rel = gauss(m.map((v, i) => v - op[i]), w, 2), sm = gauss(m, w, 0.8), wl = gauss(mn, w, 3.2), G = new Float32Array(65536), W = new Float32Array(65536);
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
      let q = (j + P) * w + i + P, o = j * 256 + i;
      W[o] = Math.max(0, wl[q] - 0.3), G[o] = Math.max(W[o] + 0.9, lerp(op[q], sm[q], sstep(12, 30, rel[q])));
    }
    elev.add(x, y, G, W);
    let a = G.slice(), b = W.slice();
    post({ t: "elev", x, y, g: a, w: b, gen: g0 }, [a.buffer, b.buffer]);
  })().catch((e) => {
    throw proc.delete(k), e;
  })), proc.get(k);
}, HW = { motorway: 7.2, trunk: 7, primary: 10, secondary: 7.5, tertiary: 5.2, minor: 3.1, service: 2, track: 1.6, busway: 3.4, raceway: 4 }, HWO = { motorway: 7.2, trunk: 7, primary: 6.6, secondary: 5.2, tertiary: 3.6, minor: 2.4, service: 1.8 }, SW = { trunk: 3, primary: 4, secondary: 3.4, tertiary: 2.4 }, SPEED = { motorway: 25, trunk: 19, primary: 14, secondary: 13, tertiary: 11, minor: 7, service: 4 };
function clipPoly(p, x0, y0, x1, y1) {
  let E = [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]];
  for (let [a, v, s] of E) {
    let o = [];
    for (let i = 0; i < p.length; i++) {
      let A = p[i], B = p[(i + 1) % p.length], da = (A[a] - v) * s, db = (B[a] - v) * s;
      if (da >= 0 && o.push(A), da >= 0 != db >= 0) {
        let t = da / (da - db);
        o.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
      }
    }
    if (p = o, p.length < 3) return [];
  }
  return p;
}
function clipLine(p, x0, y0, x1, y1) {
  let out = [], cur = null;
  for (let i = 0; i + 1 < p.length; i++) {
    let [ax, ay] = p[i], [bx, by] = p[i + 1], t0 = 0, t1 = 1, dx = bx - ax, dy = by - ay, ok = !0;
    for (let [q, r] of [[-dx, ax - x0], [dx, x1 - ax], [-dy, ay - y0], [dy, y1 - ay]])
      if (q === 0)
        r < 0 && (ok = !1);
      else {
        let t = r / q;
        q < 0 ? t0 = Math.max(t0, t) : t1 = Math.min(t1, t);
      }
    if (!ok || t0 > t1) {
      cur = null;
      continue;
    }
    let A = [ax + dx * t0, ay + dy * t0], B = [ax + dx * t1, ay + dy * t1];
    cur || (cur = [A], out.push(cur)), cur.push(B), t1 < 1 && (cur = null);
  }
  return out.filter((l) => l.length > 1);
}
var area2 = (r) => {
  let a = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
  return a / 2;
}, bbox = (p) => {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (let q of p)
    q[0] < a && (a = q[0]), q[1] < b && (b = q[1]), q[0] > c && (c = q[0]), q[1] > d && (d = q[1]);
  return [a, b, c, d];
}, inPoly = (x, z, r) => {
  let c = !1;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) r[i][1] > z != r[j][1] > z && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0] && (c = !c);
  return c;
}, nameOf = (p) => p["name:ko"] || p["name:nonlatin"] || p.name || p["name:latin"] || p["name:en"] || "", vecTile = (x, y) => {
  let k = x + "," + y;
  return vt.has(k) || vt.set(k, (async () => {
    let T = await tileTemplate(), buf = await get(T.replace("{z}", VZ).replace("{x}", x).replace("{y}", y)), d = { bld: [], roads: [], water: [], wway: [], land: [], poi: [], rail: [], names: [], aero: [] };
    if (!buf) return d;
    let v = new VectorTile(new PbfReader(new Uint8Array(buf))), [ox, oz] = frame.tileOrigin(x, y, VZ), TS = frame.tileSize(VZ), L = (n) => v.layers[n], each = (n, f) => {
      let l = L(n);
      if (l) for (let i = 0; i < l.length; i++) {
        let q = l.feature(i);
        f(q, q.properties, TS / l.extent, l.extent);
      }
    }, polys = (q, s, e, cl) => classifyRings(q.loadGeometry()).map((pg) => pg.map((r) => {
      let p = r.map((a) => [a.x, a.y]);
      return p.length > 1 && p[0][0] === p.at(-1)[0] && p[0][1] === p.at(-1)[1] && p.pop(), cl && (p = clipPoly(p, 0, 0, e, e)), p.map((a) => [ox + a[0] * s, oz + a[1] * s]);
    }).filter((r) => r.length > 2)).filter((p) => p.length);
    each("building", (q, p, s, e) => {
      if (p.hide_3d) return;
      let lim = e / 64 - 2;
      for (let g of classifyRings(q.loadGeometry())) {
        let rs = g.map((r) => {
          let z = r.map((a) => [a.x, a.y]);
          return z.length > 1 && z[0][0] === z.at(-1)[0] && z[0][1] === z.at(-1)[1] && z.pop(), z;
        }), bb = bbox(rs[0]);
        if ((bb[0] <= -lim || bb[1] <= -lim || bb[2] >= e + lim || bb[3] >= e + lim) && (rs = rs.map((r) => clipPoly(r, 0, 0, e, e)).filter((r) => r.length > 2)), !rs.length || rs[0].length < 3) continue;
        {
          let mx = 0, my = 0;
          for (let a of rs[0])
            mx += a[0], my += a[1];
          if (mx /= rs[0].length, my /= rs[0].length, mx < 0 || my < 0 || mx >= e || my >= e) continue;
        }
        let ring = rs.map((r) => r.map((a) => [ox + a[0] * s, oz + a[1] * s])), A = Math.abs(area2(ring[0]));
        if (A < 6) continue;
        let cx = 0, cz = 0;
        for (let a of ring[0])
          cx += a[0], cz += a[1];
        cx /= ring[0].length, cz /= ring[0].length, d.bld.push({ r: ring, A, cx, cz, h: +p.render_height || 5, h0: +p.render_min_height || 0, col: p.colour, id: strHash(Math.round((cx - ox) * 2) + "_" + Math.round((cz - oz) * 2) + "_" + x + "_" + y) });
      }
    }), each("transportation", (q, p, s, e) => {
      if (q.type !== 2) {
        if (q.type === 3 && (p.class === "path" || p.class === "pier")) for (let g of polys(q, s, e, 1)) d.land.push({ c: "plaza", r: g });
        return;
      }
      let rail = p.class === "rail" || p.class === "transit";
      for (let ln of q.loadGeometry()) for (let c of clipLine(ln.map((a) => [a.x, a.y]), 0, 0, e, e)) {
        let pts = c.map((a) => [ox + a[0] * s, oz + a[1] * s]), o = { c: p.class, s: p.subclass, br: p.brunnel, one: p.oneway === 1 || p.oneway === !0 ? 1 : p.oneway === -1 ? -1 : 0, ramp: p.ramp ? 1 : 0, p: pts, edge: [c[0], c.at(-1)].map((a) => a[0] <= 0.5 || a[1] <= 0.5 || a[0] >= e - 0.5 || a[1] >= e - 0.5) };
        rail ? o.br !== "tunnel" && d.rail.push(o) : o.br !== "tunnel" && (o.hw = o.ramp ? 2.7 : (o.one ? HWO[o.c] : HW[o.c]) ?? (o.c === "path" ? p.subclass === "pedestrian" ? 3 : 1.1 : 0), o.hw && d.roads.push(o));
      }
    }), each("water", (q, p, s, e) => {
      if (p.brunnel !== "tunnel")
        for (let g of polys(q, s, e, 1)) d.water.push({ r: g, c: p.class });
    }), each("waterway", (q, p, s, e) => {
      if (q.type !== 2 || p.brunnel === "tunnel") return;
      let w = { river: 9, canal: 5, stream: 2.2, ditch: 1, drain: 1 }[p.class] || 1.5;
      for (let ln of q.loadGeometry()) for (let c of clipLine(ln.map((a) => [a.x, a.y]), 0, 0, e, e)) d.wway.push({ p: c.map((a) => [ox + a[0] * s, oz + a[1] * s]), hw: w });
    }), each("landcover", (q, p, s, e) => {
      for (let g of polys(q, s, e, 1)) d.land.push({ c: p.class, s: p.subclass, r: g });
    }), each("landuse", (q, p, s, e) => {
      for (let g of polys(q, s, e, 1)) d.land.push({ c: "u_" + p.class, r: g });
    }), each("park", (q, p, s, e) => {
      if (q.type === 3) for (let g of polys(q, s, e, 1)) d.land.push({ c: "park", r: g });
    });
    let pt = (n, f) => each(n, (q, p, s, e) => {
      if (q.type !== 1) return;
      let a = q.loadGeometry()[0][0];
      a.x < 0 || a.y < 0 || a.x >= e || a.y >= e || f(ox + a.x * s, oz + a.y * s, p);
    });
    pt("poi", (X, Z, p) => d.poi.push({ x: X, z: Z, n: nameOf(p), c: p.class, s: p.subclass, lv: p.level, in: p.indoor })), pt("place", (X, Z, p) => d.names.push({ x: X, z: Z, n: nameOf(p), c: p.class, rk: p.rank })), pt("mountain_peak", (X, Z, p) => d.names.push({ x: X, z: Z, n: nameOf(p), c: "peak", ele: p.ele })), each("transportation_name", (q, p, s) => {
      if (q.type !== 2 || !nameOf(p)) return;
      let g = q.loadGeometry()[0], a = g[g.length >> 1];
      d.names.push({ x: ox + a.x * s, z: oz + a.y * s, n: nameOf(p), c: "road" });
    }), classify(d);
    let rp = d.roads.map((r) => ({ c: r.c, one: r.one, hw: r.hw, br: r.br === "bridge" ? 1 : 0, ramp: r.ramp, sp: r.ramp ? 9 : SPEED[r.c] || 0, p: new Float32Array(r.p.flat()) }));
    return post({ t: "vt", x, y, gen, roads: rp, poi: d.poi, names: d.names, bld: d.bld.length }), d;
  })().catch((e) => {
    throw vt.delete(k), e;
  })), vt.get(k);
};
function classify(d) {
  let lu = d.land.filter((l) => l.c.startsWith("u_")).map((l) => ({ c: l.c.slice(2), r: l.r[0], b: bbox(l.r[0]) })), big = d.roads.filter((r) => SW[r.c]), cell = /* @__PURE__ */ new Map(), CS2 = 60, key = (x, z) => Math.floor(x / CS2) + "," + Math.floor(z / CS2);
  for (let r of big) for (let i = 0; i + 1 < r.p.length; i++) {
    let [a, b] = [r.p[i], r.p[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20) || 1;
    for (let j = 0; j <= n; j++) {
      let x = lerp(a[0], b[0], j / n), z = lerp(a[1], b[1], j / n), k = key(x, z);
      (cell.get(k) || cell.set(k, []).get(k)).push([x, z, r.hw]);
    }
  }
  let dist = (x, z) => {
    let m = 1e9;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let q of cell.get(key(x + i * CS2, z + j * CS2)) || []) m = Math.min(m, Math.hypot(q[0] - x, q[1] - z) - q[2]);
    return m;
  };
  for (let b of d.bld) {
    let h = hash2(b.id, 1), h2 = hash2(b.id, 2), z = "";
    for (let l of lu) if (b.cx > l.b[0] && b.cx < l.b[2] && b.cz > l.b[1] && b.cz < l.b[3] && inPoly(b.cx, b.cz, l.r) && (z = l.c, z !== "residential"))
      break;
    let best = 0, ang = 0, R = b.r[0];
    for (let i = 0; i < R.length; i++) {
      let a = R[i], c = R[(i + 1) % R.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]);
      l > best && (best = l, ang = Math.atan2(c[1] - a[1], c[0] - a[0]));
    }
    let u0 = 1e9, u1 = -1e9, w0 = 1e9, w1 = -1e9;
    for (let p of R) {
      let u = p[0] * Math.cos(ang) + p[1] * Math.sin(ang), w = -p[0] * Math.sin(ang) + p[1] * Math.cos(ang);
      u0 = Math.min(u0, u), u1 = Math.max(u1, u), w0 = Math.min(w0, w), w1 = Math.max(w1, w);
    }
    let L = Math.max(u1 - u0, w1 - w0), W = Math.min(u1 - u0, w1 - w0), as = L / Math.max(1, W);
    b.L = L, b.W = W, b.ang = ang, b.z = z, b.road = dist(b.cx, b.cz) - W / 2;
    let known = Math.abs(b.h - 5) > 0.02 || b.h0 > 0;
    b.known = known;
    let apt = W > 8 && W < 19 && L > 26 && as > 1.9 && b.A > 330 && z !== "industrial" && z !== "school" && z !== "hospital";
    if (!known) {
      let f2;
      z === "industrial" ? f2 = 1 + (h * 2 | 0) : z === "school" || z === "university" || z === "college" ? f2 = 4 + (h * 2 | 0) : z === "hospital" ? f2 = 7 + (h * 5 | 0) : apt ? f2 = 12 + Math.floor(h * 14) : b.A < 45 ? f2 = 1 : b.A < 95 ? f2 = 1 + (h * 2.6 | 0) : b.A < 260 ? f2 = b.road < 14 ? 3 + (h * 4 | 0) : 2 + (h * 3.4 | 0) : b.A < 700 ? f2 = b.road < 18 ? 5 + (h * 7 | 0) : 3 + (h * 3 | 0) : b.A < 2600 ? f2 = b.road < 26 ? 8 + (h * 10 | 0) : 4 + (h * 5 | 0) : f2 = 3 + (h * 5 | 0), b.h = f2 * (apt ? 2.85 : 3.4) + 0.8;
    }
    let f = b.h / 3.3;
    z === "industrial" && f < 6 ? b.st = 6 : z === "school" || z === "university" || z === "college" ? b.st = 8 : apt && b.h > 26 ? b.st = 2 : b.h > 60 && W > 18 ? b.st = h < 0.72 ? 4 : 5 : z === "hospital" ? b.st = 5 : b.road < 20 && (f > 7 || b.A > 700) ? b.st = h < 0.36 ? 4 : h < 0.7 ? 5 : 3 : b.road < 20 && b.A > 60 ? b.st = 3 : b.A < 95 && f < 3 ? b.st = 7 : f > 9 ? b.st = apt ? 2 : 5 : b.st = h2 < 0.45 ? 0 : h2 < 0.82 ? 1 : 3, b.fh = b.st === 2 ? 2.85 : b.st === 4 || b.st === 5 ? 3.8 : b.st === 6 ? 5 : b.st === 7 ? 2.8 : b.st === 8 ? 3.5 : 3.2, b.nf = Math.max(1, Math.round((b.h - b.h0) / b.fh)), b.fh = (b.h - b.h0) / b.nf;
  }
}
var CS = 100, toC = (r) => r.map((p) => ({ X: Math.round(p[0] * CS), Y: Math.round(p[1] * CS) }));
function offsetLines(lines, extra, only) {
  let co = new import_clipper_lib.default.ClipperOffset(2, 8), out = new import_clipper_lib.default.Paths(), by = /* @__PURE__ */ new Map();
  for (let l of lines) {
    let w = l.hw + (typeof extra == "function" ? extra(l) : extra);
    if (only && !only(l)) continue;
    let k = w.toFixed(2);
    (by.get(k) || by.set(k, []).get(k)).push(l);
  }
  for (let [w, ls] of by) {
    co.Clear();
    for (let l of ls) co.AddPath(toC(l.p), import_clipper_lib.default.JoinType.jtRound, import_clipper_lib.default.EndType.etOpenRound);
    let s = new import_clipper_lib.default.Paths();
    co.Execute(s, +w * CS);
    for (let q of s) out.push(q);
  }
  return out;
}
function boolOp(type, A, B, tree) {
  let c = new import_clipper_lib.default.Clipper();
  c.AddPaths(A, import_clipper_lib.default.PolyType.ptSubject, !0), B?.length && c.AddPaths(B, import_clipper_lib.default.PolyType.ptClip, !0);
  let s = tree ? new import_clipper_lib.default.PolyTree() : new import_clipper_lib.default.Paths();
  return c.Execute(type, s, import_clipper_lib.default.PolyFillType.pftNonZero, import_clipper_lib.default.PolyFillType.pftNonZero), s;
}
var Buf = class {
  constructor() {
    this.p = [], this.n = [], this.a = [], this.b = [], this.uv = [], this.i = [];
  }
  get v() {
    return this.p.length / 3;
  }
};
async function build({ key, cx, cy, lod, g }) {
  let [ox, oz] = frame.tileOrigin(cx, cy, CZ), S = frame.tileSize(CZ), x1 = ox + S, z1 = oz + S, M = 40, [a0, b0] = frame.tileAt(ox - M, oz - M, VZ), [a1, b1] = frame.tileAt(x1 + M, z1 + M, VZ), [e0, f0] = frame.tileAt(ox - 130, oz - 130, EZ), [e1, f1] = frame.tileAt(x1 + 130, z1 + 130, EZ), js = [];
  for (let i = e0; i <= e1; i++) for (let j = f0; j <= f1; j++) js.push(procTile(i, j));
  let vs = [];
  for (let i = a0; i <= a1; i++) for (let j = b0; j <= b1; j++) vs.push(vecTile(i, j));
  await Promise.all(js);
  let V = await Promise.all(vs);
  if (g !== gen) return;
  let H = (x, z) => elev.sample(x, z), WL = (x, z) => elev.sample(x, z, "water"), hit = (b, m = 0) => b[0] < x1 + m && b[2] > ox - m && b[1] < z1 + m && b[3] > oz - m, T = [], F = (a) => {
    let f = new Float32Array(a);
    return T.push(f.buffer), f;
  }, U8 = (a) => {
    let f = new Uint8Array(a);
    return T.push(f.buffer), f;
  }, I8 = (a) => {
    let f = new Int8Array(a);
    return T.push(f.buffer), f;
  }, U32 = (a) => {
    let f = new Uint32Array(a);
    return T.push(f.buffer), f;
  }, near = lod === 0, out = { t: "chunk", key, lod, g, ox, oz, S }, all = (f) => V.flatMap(f), roads = all((v) => v.roads).filter((r) => (r.b ??= bbox(r.p), hit(r.b, 24))), ground = roads.filter((r) => r.br !== "bridge"), cars = ground.filter((r) => r.c !== "path"), water = all((v) => v.water).filter((w) => (w.b ??= bbox(w.r[0]), hit(w.b, 4))), wway = all((v) => v.wway).filter((w) => (w.b ??= bbox(w.p), hit(w.b, 12))), land = all((v) => v.land).filter((w) => (w.b ??= bbox(w.r[0]), hit(w.b))), rail = all((v) => v.rail).filter((r) => (r.b ??= bbox(r.p), hit(r.b, 8))), blds = all((v) => v.bld).filter((b) => b.cx >= ox && b.cx < x1 && b.cz >= oz && b.cz < z1), bldNear = near ? all((v) => v.bld).filter((b) => (b.b ??= bbox(b.r[0]), hit(b.b, 14))) : blds, MS = near ? cfg.mask : 256, PXM = MS / S, can = new OffscreenCanvas(MS, MS), c = can.getContext("2d", { willReadFrequently: !0 }), PX = (x) => (x - ox) * PXM, PZ = (z) => (z - oz) * PXM, path = (rs) => {
    c.beginPath();
    for (let r of rs)
      r.forEach((p, i) => i ? c.lineTo(PX(p[0]), PZ(p[1])) : c.moveTo(PX(p[0]), PZ(p[1]))), c.closePath();
  }, line = (p, w) => {
    c.lineWidth = w * PXM, c.beginPath(), p.forEach((q, i) => i ? c.lineTo(PX(q[0]), PZ(q[1])) : c.moveTo(PX(q[0]), PZ(q[1]))), c.stroke();
  };
  c.fillStyle = "#000", c.fillRect(0, 0, MS, MS), c.lineJoin = c.lineCap = "round";
  let LC = { wood: 255, forest: 255, grass: 150, park: 140, farmland: 90, wetland: 150, rock: 40, u_cemetery: 150, u_pitch: 130, u_stadium: 120, u_playground: 30, u_park: 140, u_garden: 150, u_recreation_ground: 140, u_zoo: 140, u_military: 100 }, ord = land.filter((l) => LC[l.c] !== void 0).sort((a, b) => (a.c === "park" ? -1 : 0) - (b.c === "park" ? -1 : 0));
  for (let l of ord)
    path(l.r), c.fillStyle = `rgb(0,0,${LC[l.c]})`, c.fill("evenodd");
  for (let l of land) ["plaza", "u_school", "u_railway", "u_bus_station", "u_commercial", "u_retail"].includes(l.c) && (path(l.r), c.fillStyle = l.c === "plaza" ? "#0f0" : l.c === "u_school" ? "rgb(0,60,0)" : "rgb(0,120,0)", c.fill("evenodd"));
  if (near) for (let b of bldNear)
    path(b.r), c.strokeStyle = "rgb(0,130,0)", c.lineWidth = 2.6 * PXM, c.stroke();
  c.strokeStyle = "rgb(0,90,0)";
  for (let r of rail) r.br !== "bridge" && line(r.p, 4.4);
  for (let r of ground) SW[r.c] && (c.strokeStyle = "#0f0", line(r.p, (r.hw + SW[r.c]) * 2));
  for (let r of ground) r.c === "path" && (c.strokeStyle = r.hw > 2 ? "#0f0" : "rgb(0,150,0)", line(r.p, r.hw * 2));
  for (let r of cars)
    c.strokeStyle = r.c === "track" ? "rgb(60,40,0)" : "#f00", line(r.p, r.hw * 2);
  let mk = c.getImageData(0, 0, MS, MS).data, sandR = land.filter((l) => l.c === "sand"), farmR = land.filter((l) => l.c === "farmland"), rockR = land.filter((l) => l.c === "rock"), WS = near ? 256 : 128, wc = new OffscreenCanvas(WS, WS), w2 = wc.getContext("2d", { willReadFrequently: !0 }), k2 = WS / S;
  w2.fillStyle = "#000", w2.fillRect(0, 0, WS, WS), w2.fillStyle = w2.strokeStyle = "#fff", w2.lineCap = w2.lineJoin = "round";
  for (let w of water) {
    w2.beginPath();
    for (let r of w.r)
      r.forEach((p, i) => i ? w2.lineTo((p[0] - ox) * k2, (p[1] - oz) * k2) : w2.moveTo((p[0] - ox) * k2, (p[1] - oz) * k2)), w2.closePath();
    w2.fill("evenodd");
  }
  for (let w of wway)
    w2.lineWidth = w.hw * 2 * k2, w2.beginPath(), w.p.forEach((p, i) => i ? w2.lineTo((p[0] - ox) * k2, (p[1] - oz) * k2) : w2.moveTo((p[0] - ox) * k2, (p[1] - oz) * k2)), w2.stroke();
  let wm = w2.getImageData(0, 0, WS, WS).data, hasW = water.length || wway.length, wAt = (x, z) => {
    if (!hasW) return 0;
    let X = clamp((x - ox) * k2 - 0.5, 0, WS - 1.001), Y = clamp((z - oz) * k2 - 0.5, 0, WS - 1.001), i = X | 0, j = Y | 0, u = X - i, v = Y - j, q = (a, b) => wm[(b * WS + a) * 4];
    return lerp(lerp(q(i, j), q(i + 1, j), u), lerp(q(i, j + 1), q(i + 1, j + 1), u), v) / 255;
  }, depth = new Float32Array(WS * WS);
  if (hasW) {
    for (let i = 0; i < WS * WS; i++) depth[i] = wm[i * 4] / 255;
    let D = gauss(depth, WS, near ? 3.2 : 2);
    depth.set(D);
  }
  let dAt = (x, z) => {
    if (!hasW) return 0;
    let X = clamp((x - ox) * k2 - 0.5, 0, WS - 1.001), Y = clamp((z - oz) * k2 - 0.5, 0, WS - 1.001), i = X | 0, j = Y | 0, u = X - i, v = Y - j, q = (a, b) => depth[b * WS + a];
    return lerp(lerp(q(i, j), q(i + 1, j), u), lerp(q(i, j + 1), q(i + 1, j + 1), u), v);
  }, GH = (x, z) => {
    let h = H(x, z);
    if (!hasW) return h;
    let d = dAt(x, z);
    if (d < 0.02) return h;
    let w = WL(x, z);
    return lerp(h, Math.min(h, w + 0.5), sstep(0.02, 0.45, d)) - sstep(0.42, 1, d) * 3.2 - (d > 0.42 ? 0.6 * sstep(0.42, 0.5, d) : 0);
  }, N = near ? cfg.grid : lod === 1 ? 16 : 8, st = S / N, gp = [], gn = [], ga = [], gi = [];
  for (let j = -1; j <= N + 1; j++) for (let i = -1; i <= N + 1; i++) {
    let sk = i < 0 || j < 0 || i > N || j > N, x = ox + clamp(i, 0, N) * st, z = oz + clamp(j, 0, N) * st, y = GH(x, z);
    gp.push(x - ox, sk ? y - (near ? 1.5 : 7) : y, z - oz);
    let e = near ? 2 : 6, nx = GH(x - e, z) - GH(x + e, z), nz = GH(x, z - e) - GH(x, z + e), l = Math.hypot(nx, 2 * e, nz);
    gn.push(nx / l * 127, 2 * e / l * 127, nz / l * 127, 0);
    let sa = 0, fa = 0, ro = 0;
    if (sandR.length) for (let q of sandR) inPoly(x, z, q.r[0]) && (sa = 255);
    if (farmR.length) for (let q of farmR) inPoly(x, z, q.r[0]) && (fa = 255);
    if (rockR.length) for (let q of rockR) inPoly(x, z, q.r[0]) && (ro = 255);
    ga.push(sa, fa, ro, clamp(dAt(x, z), 0, 1) * 255);
  }
  let Q = N + 3;
  for (let j = 0; j < Q - 1; j++) for (let i = 0; i < Q - 1; i++) {
    let a = j * Q + i;
    i + j & 1 ? gi.push(a, a + Q, a + 1, a + 1, a + Q, a + Q + 1) : gi.push(a, a + Q, a + Q + 1, a, a + Q + 1, a + 1);
  }
  out.ground = { p: F(gp), n: I8(gn), a: U8(ga), i: U32(gi) };
  let mk8 = new Uint8Array(mk.buffer);
  if (out.mask = { s: MS, d: mk8 }, T.push(mk8.buffer), hasW) {
    let w8 = new Uint8Array(WS * WS);
    for (let i = 0; i < WS * WS; i++) w8[i] = clamp(depth[i]) * 255;
    out.wmask = { s: WS, d: w8 }, T.push(w8.buffer);
  }
  if (hasW) {
    let wp = [], wi = [], n = near ? 24 : 10, s2 = S / n, any = !1, id = new Int32Array((n + 1) * (n + 1)).fill(-1), V2 = (i, j) => {
      let q = j * (n + 1) + i;
      if (id[q] < 0) {
        let x = ox + i * s2, z = oz + j * s2;
        id[q] = wp.length / 3, wp.push(x - ox, WL(x, z), z - oz);
      }
      return id[q];
    };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      let m = 0;
      for (let a2 = 0; a2 <= 4 && !m; a2++) for (let b2 = 0; b2 <= 4; b2++) if (dAt(ox + (i + a2 / 4) * s2, oz + (j + b2 / 4) * s2) > 0.06) {
        m = 1;
        break;
      }
      if (!m) continue;
      any = !0;
      let a = V2(i, j), b = V2(i + 1, j), d = V2(i, j + 1), e = V2(i + 1, j + 1);
      wi.push(a, d, b, b, d, e);
    }
    any && (out.water = { p: F(wp), i: U32(wi) });
  }
  let bw = new Buf(), deckSeg = [], pushQuad = (B2, a, b, c2, d, n, kind, uv) => {
    let o = B2.v;
    for (let p of [a, b, c2, d])
      B2.p.push(p[0] - ox, p[1], p[2] - oz), B2.n.push(n[0] * 127, n[1] * 127, n[2] * 127, 0), B2.b.push(kind, 0, 0, 0);
    B2.uv.push(...uv || [0, 0, 1, 0, 0, 1, 1, 1]), B2.i.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
  }, br = all((v) => v.roads.filter((r) => r.br === "bridge"));
  if (br.length) {
    let chains = stitch(br);
    for (let ch of chains) {
      let b = bbox(ch.p);
      if (!hit(b, 20)) continue;
      let P = resample(ch.p, 6), n = P.length;
      if (n < 2) continue;
      let L = 0, D = [0];
      for (let i = 1; i < n; i++) D.push(L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      let wl = P.map((p) => WL(p[0], p[1])), gh = P.map((p) => H(p[0], p[1])), over = P.some((p, i) => gh[i] - wl[i] < 3.5) && L > 60 ? 11 : 5.6, hs = ch.open0 ? Math.max(...wl) + over : gh[0], he = ch.open1 ? Math.max(...wl) + over : gh[n - 1], Y = P.map((p, i) => {
        let s = D[i] / (L || 1), base = lerp(hs, he, s), up = Math.min(over, ch.open0 ? 99 : D[i] * 0.055, ch.open1 ? 99 : (L - D[i]) * 0.055);
        return Math.max(base + 0.02, ch.open0 || ch.open1 ? base : Math.max(base, Math.min(gh[i] + up, base + up)));
      });
      for (let k = 0; k < 2; k++) for (let i = 1; i < n - 1; i++) Y[i] = (Y[i - 1] + 2 * Y[i] + Y[i + 1]) / 4;
      let w = ch.hw + (ch.c === "path" ? 0 : 0.9), nrm = (i) => {
        let a = P[Math.max(0, i - 1)], b2 = P[Math.min(n - 1, i + 1)], l = Math.hypot(b2[0] - a[0], b2[1] - a[1]) || 1;
        return [-(b2[1] - a[1]) / l, (b2[0] - a[0]) / l];
      };
      for (let i = 0; i + 1 < n; i++) {
        let mx = (P[i][0] + P[i + 1][0]) / 2, mz = (P[i][1] + P[i + 1][1]) / 2;
        if (mx < ox || mx >= x1 || mz < oz || mz >= z1) continue;
        let a = nrm(i), b2 = nrm(i + 1), A = P[i], B2 = P[i + 1], pt = (p, q, s, y) => [p[0] + q[0] * s, y, p[1] + q[1] * s], th = 1.1, L0 = pt(A, a, -w, Y[i]), R0 = pt(A, a, w, Y[i]), L1 = pt(B2, b2, -w, Y[i + 1]), R1 = pt(B2, b2, w, Y[i + 1]), dn = (p) => [p[0], p[1] - th, p[2]], up = (p) => [p[0], p[1] + 1, p[2]];
        if (pushQuad(bw, L0, R0, L1, R1, [0, 1, 0], ch.c === "path" ? 1 : 0, [-w, D[i], w, D[i], -w, D[i + 1], w, D[i + 1]]), pushQuad(bw, R0.slice(), dn(R0), R1, dn(R1), [a[0], 0, a[1]], 2), pushQuad(bw, dn(L0), L0, dn(L1), L1, [-a[0], 0, -a[1]], 2), pushQuad(bw, dn(R0), dn(L0), dn(R1), dn(L1), [0, -1, 0], 2), lod < 2) {
          let lr = [[L0, L1, a, 1], [R0, R1, a, -1]];
          for (let [p, q, nn, s] of lr)
            pushQuad(bw, p, up(p), q, up(q), [nn[0] * s, 0, nn[1] * s], 3, [D[i], 0, D[i], 1, D[i + 1], 0, D[i + 1], 1]), pushQuad(bw, up(p), p, up(q), q, [-nn[0] * s, 0, -nn[1] * s], 3, [D[i], 1, D[i], 0, D[i + 1], 1, D[i + 1], 0]);
        }
        if (deckSeg.push(A[0], A[1], B2[0], B2[1], w, Y[i], Y[i + 1]), i % 7 === 3 && Y[i] - Math.min(gh[i], wl[i]) > 4) {
          let pw = Math.min(1.1, w * 0.3), yb = Math.min(gh[i], wl[i]) - 4;
          for (let s of w > 6 ? [-0.55, 0.55] : [0]) {
            let px = A[0] + a[0] * w * s, pz = A[1] + a[1] * w * s, C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((q) => [px + q[0] * pw, pz + q[1] * pw]);
            for (let k = 0; k < 4; k++) {
              let p = C[k], q = C[(k + 1) % 4], nn = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]][k];
              pushQuad(bw, [q[0], Y[i] - th, q[1]], [p[0], Y[i] - th, p[1]], [q[0], yb, q[1]], [p[0], yb, p[1]], nn, 2);
            }
          }
        }
      }
    }
  }
  for (let r of rail) {
    if (r.br === "bridge" || !near) continue;
    let P = resample(r.p, 6);
    for (let s of [-0.72, 0.72]) for (let i = 0; i + 1 < P.length; i++) {
      let A = P[i], B2 = P[i + 1];
      if (A[0] < ox || A[0] >= x1 || A[1] < oz || A[1] >= z1) continue;
      let l = Math.hypot(B2[0] - A[0], B2[1] - A[1]) || 1, nx = -(B2[1] - A[1]) / l, nz = (B2[0] - A[0]) / l, ya = H(A[0], A[1]) + 0.17, yb = H(B2[0], B2[1]) + 0.17, q = (p, e, y) => [p[0] + nx * (s + e), y, p[1] + nz * (s + e)];
      pushQuad(bw, q(A, -0.04, ya), q(A, 0.04, ya), q(B2, -0.04, yb), q(B2, 0.04, yb), [0, 1, 0], 4);
    }
  }
  bw.v && (out.bridge = { p: F(bw.p), n: I8(bw.n), b: U8(bw.b), uv: F(bw.uv), i: U32(bw.i) }), deckSeg.length && (out.deck = F(deckSeg));
  let seg = [], inst = { tree: [], lamp: [], pole: [], drain: [], ac: [], tank: [], tl: [], wire: [], bench: [], bollard: [], manhole: [] }, inC = (x, z) => x >= ox && x < x1 && z >= oz && z < z1, shops = [], boards = [], signs = [], RG = /* @__PURE__ */ new Map(), RC = 16;
  for (let r of cars) for (let i = 0; i + 1 < r.p.length; i++) {
    let a = r.p[i], b = r.p[i + 1], m = r.hw + 6;
    for (let gx = Math.floor((Math.min(a[0], b[0]) - m) / RC); gx <= Math.floor((Math.max(a[0], b[0]) + m) / RC); gx++) for (let gz = Math.floor((Math.min(a[1], b[1]) - m) / RC); gz <= Math.floor((Math.max(a[1], b[1]) + m) / RC); gz++) {
      let k = gx * 73856093 ^ gz * 19349663;
      (RG.get(k) || RG.set(k, []).get(k)).push([a[0], a[1], b[0], b[1], r.hw, r]);
    }
  }
  let roadNear = (x, z, self2, dx, dz) => {
    let best = 1e9, br2 = null;
    for (let s of RG.get(Math.floor(x / RC) * 73856093 ^ Math.floor(z / RC) * 19349663) || []) {
      if (s[5] === self2) continue;
      let ex = s[2] - s[0], ez = s[3] - s[1], L = ex * ex + ez * ez, t = L ? clamp(((x - s[0]) * ex + (z - s[1]) * ez) / L) : 0, d = Math.hypot(x - s[0] - ex * t, z - s[1] - ez * t);
      if (self2) {
        let l = Math.sqrt(L) || 1;
        if (Math.abs((dx * ex + dz * ez) / l) > 0.92 && d < Math.max(1.5, 1e-3)) continue;
      }
      d - s[4] < best && (best = d - s[4], br2 = s[5]);
    }
    return [best, br2];
  }, BG = /* @__PURE__ */ new Map(), BCs = 24;
  if (near) for (let b of bldNear)
    for (let gx = Math.floor(b.b[0] / BCs); gx <= Math.floor(b.b[2] / BCs); gx++) for (let gz = Math.floor(b.b[1] / BCs); gz <= Math.floor(b.b[3] / BCs); gz++) {
      let k = gx + "," + gz;
      (BG.get(k) || BG.set(k, []).get(k)).push(b);
    }
  let inBld = (x, z) => {
    for (let b of BG.get(Math.floor(x / BCs) + "," + Math.floor(z / BCs)) || []) if (inPoly(x, z, b.r[0])) return b;
    return null;
  };
  if (near) {
    let swB = new Buf(), mkB = new Buf(), rect = [[{ X: ox * CS, Y: oz * CS }, { X: x1 * CS, Y: oz * CS }, { X: x1 * CS, Y: z1 * CS }, { X: ox * CS, Y: z1 * CS }]].map((r) => r.map((p) => ({ X: Math.round(p.X), Y: Math.round(p.Y) }))), major = ground.filter((r) => SW[r.c] && !r.ramp);
    if (major.length) {
      let A = offsetLines(major, (r) => SW[r.c]), Rr = offsetLines(cars, 0), D = boolOp(import_clipper_lib.default.ClipType.ctDifference, A, Rr);
      hasW && (D = boolOp(import_clipper_lib.default.ClipType.ctDifference, D, water.filter((w) => w.r[0].length < 4e3).map((w) => toC(w.r[0]))));
      let tree = boolOp(import_clipper_lib.default.ClipType.ctIntersection, D, rect, !0), clean = (p) => import_clipper_lib.default.Clipper.CleanPolygon(p, 8);
      for (let ex of import_clipper_lib.default.JS.PolyTreeToExPolygons(tree)) {
        let o = clean(ex.outer);
        if (o.length < 3 || Math.abs(import_clipper_lib.default.Clipper.Area(o)) < 9e3) continue;
        let rings = [o, ...ex.holes.map(clean).filter((h) => h.length > 2)].map((r) => densify(r.map((p) => [p.X / CS, p.Y / CS]), 5)), flat = [], hi = [];
        rings.forEach((r, k) => {
          k && hi.push(flat.length / 2);
          for (let p of r) flat.push(p[0], p[1]);
        });
        let tri = earcut(flat, hi), base = swB.v;
        subdivide(flat, tri, 7);
        for (let i = 0; i < flat.length; i += 2)
          swB.p.push(flat[i] - ox, GH(flat[i], flat[i + 1]) + 0.15, flat[i + 1] - oz), swB.n.push(0, 127, 0, 0), swB.b.push(0, 0, 0, 0);
        for (let i = 0; i < tri.length; i += 3) {
          let [p, q, r] = [tri[i], tri[i + 1], tri[i + 2]];
          (flat[q * 2] - flat[p * 2]) * (flat[r * 2 + 1] - flat[p * 2 + 1]) - (flat[q * 2 + 1] - flat[p * 2 + 1]) * (flat[r * 2] - flat[p * 2]) > 0 ? swB.i.push(base + p, base + r, base + q) : swB.i.push(base + p, base + q, base + r);
        }
        for (let r of rings) {
          let ccw = area2(r) > 0;
          for (let i = 0; i < r.length; i++) {
            let a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (l < 0.02) continue;
            let onE = (p) => Math.abs(p[0] - ox) < 0.03 || Math.abs(p[0] - x1) < 0.03 || Math.abs(p[1] - oz) < 0.03 || Math.abs(p[1] - z1) < 0.03;
            if (onE(a) && onE(b) && (Math.abs(a[0] - b[0]) < 0.03 || Math.abs(a[1] - b[1]) < 0.03)) continue;
            let nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l, mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
            inPoly(mx + nx * 0.05, mz + nz * 0.05, r) === (r === rings[0]) && (nx = -nx, nz = -nz);
            let road = roadNear(mx, mz)[0] < 0.4, ya = GH(a[0], a[1]), yb = GH(b[0], b[1]), top = road ? 0.165 : 0.15, iw = road ? 0.16 : 0, pA = [a[0], ya + top, a[1]], pB = [b[0], yb + top, b[1]], lA = [a[0], ya - 0.25, a[1]], lB = [b[0], yb - 0.25, b[1]], fl = (b[0] - a[0]) * nz - (b[1] - a[1]) * nx > 0, face = (p, q, s, t, n, k) => {
              fl ? pushQuad(swB, p, q, s, t, n, k) : pushQuad(swB, q, p, t, s, n, k);
            };
            if (face(lA, lB, pA, pB, [nx, 0, nz], 1), iw) {
              let iA = [a[0] - nx * iw, ya + top, a[1] - nz * iw], iB = [b[0] - nx * iw, yb + top, b[1] - nz * iw];
              face(pA, pB, iA, iB, [0, 1, 0], 1);
            }
          }
        }
      }
    }
    swB.v && (out.side = { p: F(swB.p), n: I8(swB.n), b: U8(swB.b), i: U32(swB.i) });
    let strip = (x, z, dx, dz, w, l, kind, y = 0.025) => {
      let hx = -dz * w / 2, hz = dx * w / 2, ex = dx * l / 2, ez = dz * l / 2, q = (sx, sl) => {
        let X = x + hx * sx + ex * sl, Z = z + hz * sx + ez * sl;
        return [X, GH(X, Z) + y, Z];
      };
      pushQuad(mkB, q(-1, -1), q(1, -1), q(-1, 1), q(1, 1), [0, 1, 0], kind, [0, 0, w, 0, 0, l, w, l]);
    }, lanesOf = (r) => Math.max(1, Math.round((r.one ? r.hw * 2 : r.hw) / 3.2));
    for (let r of cars) {
      let big = SW[r.c] || r.c === "motorway";
      if (r.c === "track" || r.ramp && r.c !== "motorway") continue;
      let P = resample(r.p, 1), n = P.length;
      if (n < 6) continue;
      let prev = null, nl = lanesOf(r), lw = (r.one ? r.hw * 2 : r.hw) / nl, s = 0, free = new Uint8Array(n), jr = new Array(n);
      for (let i = 0; i < n; i++) {
        let a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = roadNear(P[i][0], P[i][1], r, (b[0] - a[0]) / l, (b[1] - a[1]) / l);
        free[i] = q[0] > (big ? 1.2 : 0.3) ? 1 : 0, jr[i] = q[1];
      }
      let stops = [];
      if (big) {
        for (let i = 1; i < n - 1; i++) if (free[i] !== free[i - 1]) {
          let o = free[i] ? jr[i - 1] : jr[i];
          o && (SW[o.c] || o.c === "motorway") && !o.ramp && stops.push([i, free[i] ? 1 : -1]);
        }
      }
      let no = new Uint8Array(n);
      for (let [i, d] of stops) for (let k = -1; k < 11; k++) i + d * k >= 0 && i + d * k < n && (no[i + d * k] = 1);
      for (let i = 0; i < n - 1; i++) {
        let a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l;
        if (s += l, !inC(a[0], a[1])) continue;
        let X = (o) => a[0] - dz * o + dx * l / 2, Z = (o) => a[1] + dx * o + dz * l / 2;
        if (i % 22 === 5 && free[i] && big) for (let q of [-1, 1]) {
          let o = q * (r.hw - 0.28), wx = X(o), wz = Z(o);
          roadNear(wx, wz, r, dx, dz)[0] > 0.5 && inst.drain.push(wx, GH(wx, wz) + 0.012, wz, Math.atan2(dx, dz));
        }
        if (i % 61 === 30) {
          let o = (hash2(i, r.hw * 10) - 0.5) * r.hw;
          inst.manhole.push(X(o), GH(X(o), Z(o)) + 0.012, Z(o), 0);
        }
        if (!(!free[i] || no[i]) && (!r.one && (big || r.c === "minor" && r.hw > 3.4) && (strip(X(-0.11), Z(-0.11), dx, dz, 0.12, l + 0.02, 1), strip(X(0.11), Z(0.11), dx, dz, 0.12, l + 0.02, 1)), big)) {
          let dash = Math.floor(s) % 8 < 3;
          for (let k = 1; k < nl; k++) if (dash)
            if (r.one) strip(X(-r.hw + k * lw), Z(-r.hw + k * lw), dx, dz, 0.12, l + 0.02, 0);
            else for (let q of [-1, 1]) strip(X(q * k * lw), Z(q * k * lw), dx, dz, 0.12, l + 0.02, 0);
          for (let q of [-1, 1]) strip(X(q * (r.hw - 0.5)), Z(q * (r.hw - 0.5)), dx, dz, 0.12, l + 0.02, r.one && q < 0 ? 1 : r.c === "motorway" ? 0 : 1);
        }
      }
      for (let [i, d] of stops) {
        let c0 = i + d * 4;
        if (c0 < 1 || c0 >= n - 1) continue;
        let a = P[c0], b = P[c0 + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l;
        if (!inC(a[0], a[1])) continue;
        for (let o = -r.hw + 0.5; o < r.hw - 0.3; o += 0.95) strip(a[0] - dz * o, a[1] + dx * o, dx, dz, 0.48, 4, 2);
        let e = i + d * 8;
        if (e < 1 || e >= n) continue;
        let q = P[e], side = r.one ? 0 : -d, w = r.one ? r.hw * 2 - 0.8 : r.hw - 0.6, off = r.one ? 0 : side * (r.hw / 2) * -1;
        if (r.one ? r.one === 1 ? d === -1 : d === 1 : !0) {
          let o = r.one ? 0 : (d === -1 ? 1 : -1) * r.hw / 2;
          strip(q[0] - dz * o, q[1] + dx * o, dz, -dx, 0.4, w, 2);
          let jx = P[clamp(i - d * 3, 0, n - 1)], sd = d === -1 ? 1 : -1, oo = sd * (r.hw + 0.7), far = clamp(i + d * 3, 0, n - 1), lx = P[far][0] - dz * oo, lz = P[far][1] + dx * oo;
          inst.tl.push(lx, GH(lx, lz) + 0.15, lz, Math.atan2(-d * dx, -d * dz), Math.min(r.hw * 0.9, 7), strHash(Math.round(jx[0] / 30) + "_" + Math.round(jx[1] / 30)) % 1e3, Math.abs(dx) > Math.abs(dz) ? 0 : 1);
        }
      }
      if (big && !r.ramp && r.c !== "motorway") {
        let q = 0;
        for (let i = 3; i < n - 3; i++) {
          if (!free[i] || no[i] || !inC(P[i][0], P[i][1])) continue;
          let a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l;
          for (let sd of [-1, 1]) {
            let o = sd * (r.hw + 0.95), x = a[0] - dz * o, z = a[1] + dx * o;
            if (i % 8 === 4 || i % 30 === 15) {
              if (roadNear(x, z, r, dx, dz)[0] < 1.4 || inBld(x, z)) continue;
              let y = GH(x, z) + 0.15;
              i % 30 === 15 && (sd > 0 || r.hw > 6) ? inst.lamp.push(x, y, z, Math.atan2(dz * sd, -dx * sd), r.hw > 7 ? 1.15 : 0.9) : i % 8 === 4 && inst.tree.push(x, y, z, 0.8 + hash2(x * 10, z * 10) * 0.45, [10, 11, 13][strHash(r.c + Math.round(r.hw * 10) + Math.round(ox / 700)) % 3]);
            }
            i % 46 === 20 && sd > 0 && hash2(i, r.b[0]) < 0.6 && inst.bench.push(a[0] - dz * sd * (r.hw + 2.1), GH(x, z) + 0.15, a[1] + dx * sd * (r.hw + 2.1), Math.atan2(dz * sd, -dx * sd));
          }
        }
      }
      if (r.c === "minor" && r.hw < 5) {
        let last = null;
        for (let i = 6; i < n; i += 31) {
          let a = P[i], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, o = r.hw + 0.35, x = a[0] - dz * o, z = a[1] + dx * o;
          if (roadNear(x, z, r, dx, dz)[0] < 0.4 || inBld(x, z)) {
            last = null;
            continue;
          }
          let y = GH(x, z);
          inC(x, z) && inst.pole.push(x, y, z, Math.atan2(dx, dz), 0.9 + hash2(x * 7, z * 7) * 0.2), last && inC(x, z) && inst.wire.push(...last, x, y + 9.2, z), last = [x, y + 9.2, z];
        }
      }
    }
    mkB.v && (out.mark = { p: F(mkB.p), b: U8(mkB.b.filter((_, i) => i % 4 === 0)), uv: F(mkB.uv), i: U32(mkB.i) });
  }
  let B = new Buf(), D2 = [], POI = near ? all((v) => v.poi).filter((p) => p.x > ox - 30 && p.x < x1 + 30 && p.z > oz - 30 && p.z < z1 + 30) : [], byB = /* @__PURE__ */ new Map();
  if (near) for (let p of POI) {
    if (!p.n || !SHOP[p.c] && !SHOP[p.s]) continue;
    let b = inBld(p.x, p.z);
    if (!b) {
      let m = 9;
      for (let q of bldNear) for (let i = 0; i < q.r[0].length; i++) {
        let a = q.r[0][i], e = q.r[0][(i + 1) % q.r[0].length], dd = dSeg(p.x, p.z, a, e);
        dd < m && (m = dd, b = q);
      }
    }
    b && b.cx >= ox && b.cx < x1 && b.cz >= oz && b.cz < z1 && (byB.get(b) || byB.set(b, []).get(b)).push(p);
  }
  let wall = (a, b, y0, y1, nx, nz, u0, u1, v0, v1, bw2, fh, st2, sd, nf, fl) => {
    let o = B.v;
    for (let [p, y, u, v] of [[a, y0, u0, v0], [b, y0, u1, v0], [a, y1, u0, v1], [b, y1, u1, v1]])
      B.p.push(p[0] - ox, y, p[1] - oz), B.n.push(nx * 127, 0, nz * 127, 0), B.uv.push(u, v), D2.push(bw2, fh), B.b.push(st2, sd, Math.min(255, nf), fl);
    B.i.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
  };
  for (let b of blds) {
    let R = b.r[0].slice(), y0 = 1e9, y1g = -1e9;
    for (let p of R) {
      let h = GH(p[0], p[1]);
      y0 = Math.min(y0, h), y1g = Math.max(y1g, h);
    }
    b.y = y0;
    let sd = hash2(b.id, 3) * 255 | 0, seed2 = hash2(b.id, 4) * 255 | 0, base = (y1g - y0 > 2.2 ? y0 + (y1g - y0) * 0.5 : y1g) + (near ? 0.02 : 0), top = base + b.h, bot = b.h0 > 0 ? base + b.h0 : y0 - 1;
    b.base = base, b.top = top;
    let nf = b.nf, bays0 = { 0: 3.4, 1: 3.4, 2: 4.2, 3: 3.6, 4: 1.6, 5: 3.2, 6: 5, 7: 3.2, 8: 3.4 }[b.st];
    area2(R) > 0 && R.reverse();
    let n = R.length, shopWalls = near && b.h0 < 1 ? placeShops(b, R, byB.get(b) || [], base, roadNear, GH) : null, pil = (b.st === 0 || b.st === 1) && sd > 120 && !shopWalls?.length && nf > 2;
    for (let i = 0; i < n; i++) {
      let a = R[i], c2 = R[(i + 1) % n], l = Math.hypot(c2[0] - a[0], c2[1] - a[1]);
      if (l < 0.05) continue;
      let dx = (c2[0] - a[0]) / l, dz = (c2[1] - a[1]) / l, _ = 0, NX = -dz, NZ = dx, bays = Math.max(1, Math.round(l / bays0)), bwid = l / bays, blank = l < 1.6 ? 1 : 0, fl = blank | (pil ? 2 : 0) | (near ? 4 : 0) | (b.road < 20 ? 8 : 0), at = (t) => [a[0] + dx * t, a[1] + dz * t], S0 = shopWalls?.filter((s) => s.w === i).sort((p, q) => p.t0 - q.t0);
      if (S0?.length) {
        let t = 0, y2 = base + b.fh;
        for (let s of S0) {
          s.t0 > t + 0.02 && wall(at(t), at(s.t0), bot, y2, NX, NZ, t / bwid, s.t0 / bwid, (bot - base) / b.fh, 1, bwid, b.fh, b.st, sd, nf, fl);
          let dh = base + Math.min(3.05, b.fh - 0.1);
          dh < y2 - 0.02 && wall(at(s.t0), at(s.t1), dh, y2, NX, NZ, 0, 0.2, 0, 0.1, bwid, b.fh, b.st, sd, nf, fl | 1), bot < base - 0.01 && wall(at(s.t0), at(s.t1), bot, base, NX, NZ, 0, 0.2, 0, 0.1, bwid, b.fh, b.st, sd, nf, fl | 1), t = s.t1;
        }
        t < l - 0.02 && wall(at(t), c2, bot, y2, NX, NZ, t / bwid, l / bwid, (bot - base) / b.fh, 1, bwid, b.fh, b.st, sd, nf, fl), wall(a, c2, y2, top, NX, NZ, 0, bays, 1, nf, bwid, b.fh, b.st, sd, nf, fl);
      } else wall(a, c2, bot, top, NX, NZ, 0, bays, (bot - (b.h0 > 0 ? bot : base)) / b.fh, nf, bwid, b.fh, b.st, sd, nf, fl);
      if (near) {
        if (b.h0 < 2.4)
          if (S0?.length) {
            let t = 0;
            for (let s of S0)
              seg.push(...at(t), ...at(s.d0), bot, top), t = s.d1;
            seg.push(...at(t), ...c2, bot, top);
          } else seg.push(a[0], a[1], c2[0], c2[1], bot, top);
        if (b.st !== 7 && l > 1) {
          let ph = b.st === 6 ? 0.4 : 1.05, ins = 0.22;
          wall(a, c2, top, top + ph, NX, NZ, 0, l / 3, 0, ph / 3, 3, 3, b.st, sd, nf, fl | 1 | 16);
          let pa = [a[0] - NX * ins, a[1] - NZ * ins], pb = [c2[0] - NX * ins, c2[1] - NZ * ins];
          wall(pb, pa, top, top + ph, -NX, -NZ, 0, l / 3, 0, ph / 3, 3, 3, b.st, sd, nf, fl | 1 | 16);
          let o2 = B.v;
          for (let p of [a, c2, pa, pb])
            B.p.push(p[0] - ox, top + ph, p[1] - oz), B.n.push(0, 127, 0, 0), B.uv.push(0, 0), D2.push(3, 3), B.b.push(b.st, sd, nf, fl | 1 | 16);
          B.i.push(o2, o2 + 1, o2 + 2, o2 + 1, o2 + 3, o2 + 2);
        }
        if ((b.st === 0 || b.st === 1 || b.st === 3 || b.st === 7) && l > 3) {
          for (let f = shopWalls?.length ? 2 : 1; f < nf; f++) for (let k = 0; k < bays; k++) if (hash2(b.id + f * 31, i * 17 + k) < 0.2) {
            let t = (k + 0.82) * bwid;
            if (t > l - 0.5) continue;
            let p = at(t);
            inst.ac.push(p[0] + NX * 0.2, base + f * b.fh + 0.35, p[1] + NZ * 0.2, Math.atan2(NX, NZ));
          }
        }
        if (b.road < 34 && l > 9 && b.h > 17 && b.st !== 2 && b.st !== 8 && hash2(b.id, 40 + i) < 0.42) {
          let m = at(l / 2), q = roadNear(m[0] + NX * 9, m[1] + NZ * 9);
          if ((() => {
            for (let e = 4; e < 44; e += 4) {
              let rr = roadNear(m[0] + NX * e, m[1] + NZ * e);
              if (rr[0] < 1 && rr[1] && SW[rr[1].c]) return !0;
              if (inBld(m[0] + NX * e, m[1] + NZ * e)) return !1;
            }
            return !1;
          })()) {
            let w = Math.min(l * 0.86, 5 + hash2(b.id, 41) * 11), h = w * 9 / 16, y = clamp(top - h / 2 - 1.5 - hash2(b.id, 42) * 6, base + 8 + h / 2, top - h / 2 - 0.4);
            y - h / 2 > base + 5 && boards.push(m[0] + NX * 0.32, y, m[1] + NZ * 0.32, NX, NZ, w, h, b.id % 1e5);
          }
        }
      }
    }
    let fp = [], hl = [];
    b.r.forEach((r, k) => {
      k && hl.push(fp.length / 2);
      for (let p of k ? r : R) fp.push(p[0], p[1]);
    });
    let tr = earcut(fp, hl), o = B.v;
    if (b.st === 7 && n === 4 && b.L < 16) {
      let e = (i) => [R[i % 4][0], R[i % 4][1]], l0 = Math.hypot(R[1][0] - R[0][0], R[1][1] - R[0][1]), l1 = Math.hypot(R[2][0] - R[1][0], R[2][1] - R[1][1]), s = l0 >= l1 ? 0 : 1, rh = Math.min(l0, l1) * 0.28, m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], A0 = m(e(s + 1), e(s + 2)), A1 = m(e(s + 3), e(s + 4)), tri = (P3, ns, k) => {
        let q = B.v;
        for (let p of P3)
          B.p.push(p[0] - ox, p[2], p[1] - oz), B.n.push(ns[0] * 127, ns[1] * 127, ns[2] * 127, 0), B.uv.push(0, 0), D2.push(3, 3), B.b.push(k, sd, nf, seed2 & 248 | 4);
        for (let i = 2; i < P3.length; i++) B.i.push(q, q + i - 1, q + i);
      }, face = (p, q, r, t, k) => {
        let X = q[0] - p[0], Y2 = q[2] - p[2], Z = q[1] - p[1], X2 = r[0] - p[0], Y22 = r[2] - p[2], Z2 = r[1] - p[1], nn = [Y2 * Z2 - Z * Y22, Z * X2 - X * Z2, X * Y22 - Y2 * X2], l = Math.hypot(...nn) || 1;
        nn = nn.map((v) => v / l);
        let c3 = [(p[0] + r[0]) / 2 - b.cx, (p[1] + r[1]) / 2 - b.cz], ok = k === 101 ? nn[1] > 0 : nn[0] * c3[0] + nn[2] * c3[1] > 0;
        tri(ok ? t ? [p, q, r, t] : [p, q, r] : t ? [t, r, q, p] : [r, q, p], ok ? nn : nn.map((v) => -v), k);
      }, y = top, Y = top + rh, h = (p, v) => [p[0], p[1], v];
      face(h(e(s), y), h(e(s + 1), y), h(A0, Y), h(A1, Y), 101), face(h(e(s + 2), y), h(e(s + 3), y), h(A1, Y), h(A0, Y), 101), face(h(e(s + 1), y), h(e(s + 2), y), h(A0, Y), null, b.st), face(h(e(s + 3), y), h(e(s), y), h(A1, Y), null, b.st);
    } else {
      for (let i = 0; i < fp.length; i += 2)
        B.p.push(fp[i] - ox, top, fp[i + 1] - oz), B.n.push(0, 127, 0, 0), B.uv.push(fp[i], fp[i + 1]), D2.push(3, 3), B.b.push(100, sd, nf, b.st << 3 | (near ? 4 : 0));
      for (let i = 0; i < tr.length; i += 3) {
        let [p, q, r] = [tr[i], tr[i + 1], tr[i + 2]];
        (fp[q * 2] - fp[p * 2]) * (fp[r * 2 + 1] - fp[p * 2 + 1]) - (fp[q * 2 + 1] - fp[p * 2 + 1]) * (fp[r * 2] - fp[p * 2]) > 0 ? B.i.push(o + p, o + r, o + q) : B.i.push(o + p, o + q, o + r);
      }
      if (b.h0 > 0) {
        let o2 = B.v;
        for (let i = 0; i < fp.length; i += 2)
          B.p.push(fp[i] - ox, bot, fp[i + 1] - oz), B.n.push(0, -127, 0, 0), B.uv.push(fp[i], fp[i + 1]), D2.push(3, 3), B.b.push(100, sd, nf, 0);
        for (let i = 0; i < tr.length; i += 3) {
          let [p, q, r] = [tr[i], tr[i + 1], tr[i + 2]];
          (fp[q * 2] - fp[p * 2]) * (fp[r * 2 + 1] - fp[p * 2 + 1]) - (fp[q * 2 + 1] - fp[p * 2 + 1]) * (fp[r * 2] - fp[p * 2]) > 0 ? B.i.push(o2 + p, o2 + q, o2 + r) : B.i.push(o2 + p, o2 + r, o2 + q);
        }
      }
      if (lod < 2 && b.A > 60 && b.st !== 6 && b.h0 < 1 && inPoly(b.cx, b.cz, R)) {
        let w = Math.min(b.W * 0.32, 4.5), d = Math.min(b.L * 0.25, 6), ca = Math.cos(b.ang), sa = Math.sin(b.ang), h = 2.9, C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((q) => [b.cx + ca * q[0] * d / 2 - sa * q[1] * w / 2, b.cz + sa * q[0] * d / 2 + ca * q[1] * w / 2]);
        if (area2(C) > 0 && C.reverse(), C.every((p) => inPoly(p[0], p[1], R))) {
          for (let i = 0; i < 4; i++) {
            let p = C[i], q = C[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
            wall(p, q, top, top + h, -(q[1] - p[1]) / l, (q[0] - p[0]) / l, 0, 1, 0, 1, l, h, b.st, sd, nf, 1);
          }
          let o3 = B.v;
          for (let p of C)
            B.p.push(p[0] - ox, top + h, p[1] - oz), B.n.push(0, 127, 0, 0), B.uv.push(p[0], p[1]), D2.push(3, 3), B.b.push(100, sd, nf, b.st << 3);
          if (B.i.push(o3, o3 + 1, o3 + 2, o3, o3 + 2, o3 + 3), near && b.st !== 4 && b.nf < 12) {
            let tx = b.cx + ca * (d / 2 + 1.4), tz = b.cz + sa * (d / 2 + 1.4);
            inPoly(tx, tz, R) && inst.tank.push(tx, top, tz, 0, 0.8 + hash2(b.id, 9) * 0.5, hash2(b.id, 10) < 0.55 ? 0 : 1);
          }
        }
      }
    }
    if (shopWalls) for (let s of shopWalls) shops.push(s.o);
    if (near && byB.has(b))
      for (let s of b.upper || []) signs.push(s);
  }
  B.v && (out.bld = { p: F(B.p), n: I8(B.n), uv: F(B.uv), d: F(D2), b: U8(B.b), i: U32(B.i) });
  let forest = land.filter((l) => l.c === "wood" || l.c === "forest"), parks = land.filter((l) => ["park", "grass", "u_garden", "u_cemetery"].includes(l.c));
  if (lod < 2 && (forest.length || parks.length)) {
    let gs = near ? cfg.treeStep : cfg.treeStep * 2.1, n = Math.floor(S / gs);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      let gx = Math.round(ox / gs) + i, gz = Math.round(oz / gs) + j, x = ox + (i + 0.15 + hash2(gx, gz, 1) * 0.7) * gs, z = oz + (j + 0.15 + hash2(gx, gz, 2) * 0.7) * gs, m = (Math.floor((z - oz) * PXM) * MS + Math.floor((x - ox) * PXM)) * 4, veg = mk[m + 2];
      if (mk[m] + mk[m + 1] > 60 || veg < 120 || dAt(x, z) > 0.03) continue;
      let r = hash2(gx, gz, 3);
      if (veg < 200 && r > 0.2 || near && inBld(x, z)) continue;
      let e = H(x, z), t = hash2(gx, gz, 4);
      inst.tree.push(x, e - 0.1, z, (near ? 0.75 : 0.95) + hash2(gx, gz, 5) * 0.6, veg > 200 ? t < 0.46 ? 0 : t < 0.8 ? 1 : 2 : t < 0.3 ? 0 : t < 0.6 ? 11 : 12);
    }
  }
  for (let k in inst) inst[k].length && (out[k] = F(inst[k]));
  seg.length && (out.seg = F(seg)), boards.length && (out.boards = F(boards)), shops.length && (out.shops = shops), signs.length && (out.signs = signs), hasW && (out.hasWater = !0), g === gen && post(out, [...new Set(T)]);
}
var dSeg = (x, z, a, b) => {
  let ex = b[0] - a[0], ez = b[1] - a[1], L = ex * ex + ez * ez, t = L ? clamp(((x - a[0]) * ex + (z - a[1]) * ez) / L) : 0;
  return Math.hypot(x - a[0] - ex * t, z - a[1] - ez * t);
};
function densify(r, m) {
  let o = [];
  for (let i = 0; i < r.length; i++) {
    let a = r[i], b = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / m));
    for (let k = 0; k < n; k++) o.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]);
  }
  return o;
}
function subdivide(flat, tri, m) {
  for (let pass = 0; pass < 5; pass++) {
    let mid = /* @__PURE__ */ new Map(), out = [], ch = !1, M = (a, b) => {
      if (Math.hypot(flat[a * 2] - flat[b * 2], flat[a * 2 + 1] - flat[b * 2 + 1]) <= m) return -1;
      let k = a < b ? a * 1e6 + b : b * 1e6 + a, q = mid.get(k);
      return q === void 0 && (q = flat.length / 2, flat.push((flat[a * 2] + flat[b * 2]) / 2, (flat[a * 2 + 1] + flat[b * 2 + 1]) / 2), mid.set(k, q)), q;
    };
    for (let i = 0; i < tri.length; i += 3) {
      let [a, b, c] = [tri[i], tri[i + 1], tri[i + 2]], x = M(a, b), y = M(b, c), z = M(c, a), n = (x >= 0) + (y >= 0) + (z >= 0);
      if (!n) {
        out.push(a, b, c);
        continue;
      }
      ch = !0, n === 3 ? out.push(a, x, z, x, b, y, z, y, c, x, y, z) : n === 1 ? x >= 0 ? out.push(a, x, c, x, b, c) : y >= 0 ? out.push(b, y, a, y, c, a) : out.push(c, z, b, z, a, b) : x < 0 ? out.push(c, z, y, z, a, y, a, b, y) : y < 0 ? out.push(a, x, z, x, b, z, b, c, z) : out.push(b, y, x, y, c, x, c, a, x);
    }
    tri.length = 0;
    for (let v of out) tri.push(v);
    if (!ch) break;
  }
}
function resample(p, st) {
  let o = [p[0]], r = st;
  for (let i = 0; i + 1 < p.length; i++) {
    let a = p[i], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = r;
    for (; t < l; )
      o.push([lerp(a[0], b[0], t / l), lerp(a[1], b[1], t / l)]), t += st;
    r = t - l;
  }
  let e = p.at(-1), q = o.at(-1);
  return Math.hypot(e[0] - q[0], e[1] - q[1]) > st * 0.3 && o.push(e), o;
}
function stitch(rs) {
  let cs = rs.map((r) => ({ p: r.p.slice(), hw: r.hw, c: r.c, e: r.edge.slice() })), near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.2, ch = !0, gd = 0;
  for (; ch && gd++ < 60; ) {
    ch = !1;
    outer: for (let i = 0; i < cs.length; i++) for (let j = 0; j < cs.length; j++) {
      if (i === j || cs[i].c !== cs[j].c) continue;
      let A = cs[i], B = cs[j];
      if (near(A.p.at(-1), B.p[0]))
        A.p.push(...B.p.slice(1)), A.e[1] = B.e[1];
      else if (near(A.p.at(-1), B.p.at(-1)) && i < j)
        A.p.push(...B.p.slice(0, -1).reverse()), A.e[1] = B.e[0];
      else if (near(A.p[0], B.p[0]) && i < j)
        A.p.reverse(), A.e.reverse(), A.p.push(...B.p.slice(1)), A.e[1] = B.e[1];
      else continue;
      cs.splice(j, 1), ch = !0;
      break outer;
    }
  }
  return cs.map((c) => ({ ...c, open0: c.e[0], open1: c.e[1] }));
}
var SHOP = { shop: "general", grocery: "mart", convenience: "cvs", supermarket: "mart", restaurant: "restaurant", fast_food: "fastfood", cafe: "cafe", bar: "bar", pub: "bar", beer: "bar", bakery: "bakery", clothing_store: "clothes", clothes: "clothes", shoes: "clothes", pharmacy: "pharmacy", chemist: "cosmetics", cosmetics: "cosmetics", beauty: "cosmetics", hairdresser: "hair", bank: "bank", atm: 0, bookstore: "books", books: "books", library: "books", stationery: "books", mobile_phone: "phone", electronics: "phone", optician: "phone", laundry: "laundry", dry_cleaning: "laundry", florist: "florist", ice_cream: "cafe", confectionery: "bakery", butcher: "mart", greengrocer: "mart", alcohol_shop: "mart", art_gallery: "general", music: "general", bicycle: "general", furniture: "general", hardware: "general", gift: "general", jewelry: "phone", toys: "general", car: "general", car_repair: "general", doctors: "clinic", dentist: "clinic", clinic: "clinic", veterinary: "clinic", post: "bank", lodging: "lobby", hotel: "lobby", office: "office", estate_agent: "office", kiosk: "cvs", department_store: "clothes", mall: "clothes", karaoke: "bar", arcade: "phone", cinema: "lobby", theatre: "lobby" };
function placeShops(b, R, ps, base, roadNear, GH) {
  let n = R.length, W = [];
  if (b.upper = [], b.st === 2 || b.A < 28) return null;
  for (let i = 0; i < n; i++) {
    let a = R[i], c = R[(i + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]);
    if (l < 4.2) continue;
    let nx = -(c[1] - a[1]) / l, nz = (c[0] - a[0]) / l, mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2, d = 1e9;
    for (let e of [2, 5, 9, 14]) {
      let q = roadNear(mx + nx * e, mz + nz * e)[0];
      d = Math.min(d, Math.max(0, q) + e * 0.4);
    }
    let dep = Math.min(depthIn(mx - nx * 0.1, mz - nz * 0.1, -nx, -nz, R), 11);
    dep < 3.6 || W.push({ i, a, c, l, nx, nz, d, dep, used: 0 });
  }
  if (!W.length) return null;
  W.sort((p, q) => p.d - q.d);
  let g = [], up = [];
  for (let p of ps) {
    let lv = p.lv === void 0 ? null : +p.lv;
    (lv !== null && lv > 1 ? up : g).push(p);
  }
  let out = [], uniq = /* @__PURE__ */ new Set(), S = g.filter((p) => !uniq.has(p.n) && uniq.add(p.n)), cap = W.slice(0, 2).filter((w2) => w2.d < 16 || w2 === W[0]), slots = [];
  for (let w2 of cap) {
    let c = Math.max(1, Math.floor((w2.l - 0.5) / 6.2)), sw = (w2.l - 0.5) / c;
    for (let k = 0; k < c; k++) slots.push({ w: w2, t0: 0.25 + k * sw + 0.12, t1: 0.25 + (k + 1) * sw - 0.12, m: 0.25 + (k + 0.5) * sw });
  }
  let pick = (p) => {
    let best = null, m = 1e9;
    for (let s of slots) if (!s.u) {
      let w2 = s.w, dx = (w2.c[0] - w2.a[0]) / w2.l, dz = (w2.c[1] - w2.a[1]) / w2.l, d = Math.hypot(w2.a[0] + dx * s.m - p.x, w2.a[1] + dz * s.m - p.z);
      d < m && (m = d, best = s);
    }
    return best;
  };
  for (let p of S) {
    let s = pick(p);
    if (!s) {
      up.push(p);
      continue;
    }
    s.u = 1;
    let w2 = s.w, dx = (w2.c[0] - w2.a[0]) / w2.l, dz = (w2.c[1] - w2.a[1]) / w2.l, t0 = s.t0, t1 = s.t1;
    if (t1 - t0 > 13) {
      let m = (t0 + t1) / 2;
      t0 = m - 6.5, t1 = m + 6.5;
    }
    let mid = (t0 + t1) / 2, dl = Math.min(1.1, (t1 - t0) * 0.3), dc = hash2(b.id, 60 + out.length) < 0.5 ? mid : lerp(t0, t1, 0.72), X = w2.a[0] + dx * mid, Z = w2.a[1] + dz * mid, dp = w2.dep;
    for (let t of [t0 + 0.1, t1 - 0.1]) dp = Math.min(dp, depthIn(w2.a[0] + dx * t - w2.nx * 0.1, w2.a[1] + dz * t - w2.nz * 0.1, -w2.nx, -w2.nz, R));
    out.push({ w: w2.i, t0, t1, d0: dc - dl, d1: dc + dl, o: { n: p.n, k: SHOP[p.s] || SHOP[p.c] || "general", c: p.c, s: p.s, x: X, z: Z, y: base, gy: GH(X + w2.nx * 0.8, Z + w2.nz * 0.8), nx: w2.nx, nz: w2.nz, w: t1 - t0, d: Math.max(1.6, dp - 0.3), h: Math.min(b.fh, 3.6) - 0.12, fh: Math.min(3.05, b.fh - 0.1), door: dc - mid, dw: dl, id: strHash(p.n + Math.round(p.x) + "_" + Math.round(p.z)), st: b.st } });
  }
  let box = (o) => {
    let tx = -o.nz, tz = o.nx, h = o.w / 2;
    return [[-h, 0], [h, 0], [h, o.d], [-h, o.d]].map(([a, d]) => [o.x + tx * a - o.nx * d, o.z + tz * a - o.nz * d]);
  }, hit = (A, B) => {
    for (let P of [A, B]) for (let i = 0; i < 2; i++) {
      let ax = P[i + 1][0] - P[i][0], az = P[i + 1][1] - P[i][1], a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for (let q of A) {
        let v = q[0] * ax + q[1] * az;
        a0 = Math.min(a0, v), a1 = Math.max(a1, v);
      }
      for (let q of B) {
        let v = q[0] * ax + q[1] * az;
        b0 = Math.min(b0, v), b1 = Math.max(b1, v);
      }
      let e = 0.05 * Math.hypot(ax, az);
      if (a1 <= b0 + e || b1 <= a0 + e) return !1;
    }
    return !0;
  };
  for (let i = 1; i < out.length; i++) for (let j = 0; j < i; j++) {
    let A = out[i].o, B = out[j].o;
    for (let k = 0; k < 24 && hit(box(A), box(B)); k++) {
      let q = A.d >= B.d ? A : B;
      if (q.d < 2) break;
      q.d -= 0.6;
    }
  }
  let w = W[0];
  return up.slice(0, 14).forEach((p, k) => {
    let c = Math.max(1, Math.floor(w.l / 4.5)), f = 1 + Math.floor(k / c);
    if (f >= b.nf) return;
    let t = (k % c + 0.5) * w.l / c, dx = (w.c[0] - w.a[0]) / w.l, dz = (w.c[1] - w.a[1]) / w.l;
    b.upper.push({ n: p.n, c: p.c, x: w.a[0] + dx * t + w.nx * 0.1, z: w.a[1] + dz * t + w.nz * 0.1, y: base + (f + 0.06) * b.fh, nx: w.nx, nz: w.nz, w: Math.min(4, w.l / c * 0.86), id: strHash(p.n) });
  }), out;
}
function depthIn(x, z, dx, dz, R) {
  let m = 99;
  for (let i = 0; i < R.length; i++) {
    let a = R[i], b = R[(i + 1) % R.length], ex = b[0] - a[0], ez = b[1] - a[1], D = dx * ez - dz * ex;
    if (Math.abs(D) < 1e-6) continue;
    let t = ((a[0] - x) * ez - (a[1] - z) * ex) / D, u = ((a[0] - x) * dz - (a[1] - z) * dx) / D;
    t > 0.3 && u >= 0 && u <= 1 && (m = Math.min(m, t));
  }
  return m;
}
var queue = [], busy = 0;
async function pump() {
  for (; busy < 3 && queue.length; ) {
    let j = queue.shift();
    busy++, build(j).catch((e) => {
      j.g === gen && post({ t: "fail", key: j.key, lod: j.lod, g: j.g, err: String(e?.message || e), st: String(e?.stack || "").slice(0, 400) });
    }).finally(() => {
      busy--, pump();
    });
  }
}
self.onmessage = async ({ data: m }) => {
  if (m.t === "init") {
    cfg = m.cfg, gen = m.gen, frame = new Frame(m.lat, m.lon), elev = new Elev(frame), vt.clear(), raw.clear(), proc.clear(), queue.length = 0;
    let [ex, ey] = frame.tileAt(0, 0, EZ);
    try {
      await procTile(ex, ey), post({ t: "ready", gen });
    } catch (e) {
      post({ t: "net", what: "\uACE0\uB3C4", err: String(e.message || e), fatal: !0, gen });
    }
  }
  if (m.t === "chunks" && (queue.length = 0, queue.push(...m.list), pump()), m.t === "trim")
    for (let k of vt.keys()) m.keep.includes(k) || vt.delete(k);
};
