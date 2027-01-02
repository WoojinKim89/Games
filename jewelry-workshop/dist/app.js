(() => {
  // vendor/three.module.min.js
  var t = "170";
  var u = 0;
  var d = 1;
  var p = 2;
  var g = 2;
  var y = 100;
  var M = 101;
  var S = 102;
  var w = 200;
  var E = 201;
  var A = 202;
  var R = 203;
  var C = 204;
  var I = 205;
  var P = 206;
  var L = 207;
  var U = 208;
  var D = 209;
  var N = 210;
  var O = 211;
  var F = 212;
  var B = 213;
  var z = 214;
  var k = 0;
  var V = 1;
  var H = 2;
  var G = 3;
  var W = 4;
  var X = 5;
  var j = 6;
  var q = 7;
  var et = 4;
  var ot = 300;
  var lt = 301;
  var ct = 302;
  var ht = 303;
  var ut = 304;
  var dt = 306;
  var pt = 1e3;
  var mt = 1001;
  var ft = 1002;
  var gt = 1003;
  var vt = 1004;
  var xt = 1005;
  var Mt = 1006;
  var St = 1007;
  var Tt = 1008;
  var Et = 1009;
  var At = 1010;
  var Rt = 1011;
  var Ct = 1012;
  var It = 1013;
  var Pt = 1014;
  var Lt = 1015;
  var Ut = 1016;
  var Dt = 1017;
  var Nt = 1018;
  var Ot = 1020;
  var Ft = 35902;
  var Bt = 1021;
  var zt = 1022;
  var kt = 1023;
  var Vt = 1024;
  var Ht = 1025;
  var Gt = 1026;
  var Wt = 1027;
  var Xt = 1028;
  var jt = 1029;
  var qt = 1030;
  var Yt = 1031;
  var Jt = 1033;
  var Kt = 33776;
  var $t = 33777;
  var Qt = 33778;
  var te = 33779;
  var ee = 35840;
  var ne = 35841;
  var ie = 35842;
  var re = 35843;
  var se = 36196;
  var ae = 37492;
  var oe = 37496;
  var le = 37808;
  var ce = 37809;
  var he = 37810;
  var ue = 37811;
  var de = 37812;
  var pe = 37813;
  var me = 37814;
  var fe = 37815;
  var ge = 37816;
  var ve = 37817;
  var _e = 37818;
  var xe = 37819;
  var ye = 37820;
  var Me = 37821;
  var Se = 36492;
  var be = 36494;
  var Te = 36495;
  var we = 36283;
  var Ee = 36284;
  var Ae = 36285;
  var Re = 36286;
  var Le = 2300;
  var Ue = 2301;
  var De = 2302;
  var Ne = 2400;
  var Oe = 2401;
  var Fe = 2402;
  var Ze = "";
  var Je = "srgb";
  var Ke = "srgb-linear";
  var $e = "linear";
  var Qe = "srgb";
  var en = 7680;
  var vn = 512;
  var _n = 513;
  var xn = 514;
  var yn = 515;
  var Mn = 516;
  var Sn = 517;
  var bn = 518;
  var Tn = 519;
  var wn = 35044;
  var Nn = "300 es";
  var On = 2e3;
  var Fn = 2001;
  var Bn = class {
    addEventListener(t3, e2) {
      void 0 === this._listeners && (this._listeners = {});
      const n2 = this._listeners;
      void 0 === n2[t3] && (n2[t3] = []), -1 === n2[t3].indexOf(e2) && n2[t3].push(e2);
    }
    hasEventListener(t3, e2) {
      if (void 0 === this._listeners) return false;
      const n2 = this._listeners;
      return void 0 !== n2[t3] && -1 !== n2[t3].indexOf(e2);
    }
    removeEventListener(t3, e2) {
      if (void 0 === this._listeners) return;
      const n2 = this._listeners[t3];
      if (void 0 !== n2) {
        const t4 = n2.indexOf(e2);
        -1 !== t4 && n2.splice(t4, 1);
      }
    }
    dispatchEvent(t3) {
      if (void 0 === this._listeners) return;
      const e2 = this._listeners[t3.type];
      if (void 0 !== e2) {
        t3.target = this;
        const n2 = e2.slice(0);
        for (let e3 = 0, i2 = n2.length; e3 < i2; e3++) n2[e3].call(this, t3);
        t3.target = null;
      }
    }
  };
  var zn = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
  var Vn = Math.PI / 180;
  var Hn = 180 / Math.PI;
  function Gn() {
    const t3 = 4294967295 * Math.random() | 0, e2 = 4294967295 * Math.random() | 0, n2 = 4294967295 * Math.random() | 0, i2 = 4294967295 * Math.random() | 0;
    return (zn[255 & t3] + zn[t3 >> 8 & 255] + zn[t3 >> 16 & 255] + zn[t3 >> 24 & 255] + "-" + zn[255 & e2] + zn[e2 >> 8 & 255] + "-" + zn[e2 >> 16 & 15 | 64] + zn[e2 >> 24 & 255] + "-" + zn[63 & n2 | 128] + zn[n2 >> 8 & 255] + "-" + zn[n2 >> 16 & 255] + zn[n2 >> 24 & 255] + zn[255 & i2] + zn[i2 >> 8 & 255] + zn[i2 >> 16 & 255] + zn[i2 >> 24 & 255]).toLowerCase();
  }
  function Wn(t3, e2, n2) {
    return Math.max(e2, Math.min(n2, t3));
  }
  function Xn(t3, e2) {
    return (t3 % e2 + e2) % e2;
  }
  function jn(t3, e2, n2) {
    return (1 - n2) * t3 + n2 * e2;
  }
  function qn(t3, e2) {
    switch (e2.constructor) {
      case Float32Array:
        return t3;
      case Uint32Array:
        return t3 / 4294967295;
      case Uint16Array:
        return t3 / 65535;
      case Uint8Array:
        return t3 / 255;
      case Int32Array:
        return Math.max(t3 / 2147483647, -1);
      case Int16Array:
        return Math.max(t3 / 32767, -1);
      case Int8Array:
        return Math.max(t3 / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Yn(t3, e2) {
    switch (e2.constructor) {
      case Float32Array:
        return t3;
      case Uint32Array:
        return Math.round(4294967295 * t3);
      case Uint16Array:
        return Math.round(65535 * t3);
      case Uint8Array:
        return Math.round(255 * t3);
      case Int32Array:
        return Math.round(2147483647 * t3);
      case Int16Array:
        return Math.round(32767 * t3);
      case Int8Array:
        return Math.round(127 * t3);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var Jn = class _Jn {
    constructor(t3 = 0, e2 = 0) {
      _Jn.prototype.isVector2 = true, this.x = t3, this.y = e2;
    }
    get width() {
      return this.x;
    }
    set width(t3) {
      this.x = t3;
    }
    get height() {
      return this.y;
    }
    set height(t3) {
      this.y = t3;
    }
    set(t3, e2) {
      return this.x = t3, this.y = e2, this;
    }
    setScalar(t3) {
      return this.x = t3, this.y = t3, this;
    }
    setX(t3) {
      return this.x = t3, this;
    }
    setY(t3) {
      return this.y = t3, this;
    }
    setComponent(t3, e2) {
      switch (t3) {
        case 0:
          this.x = e2;
          break;
        case 1:
          this.y = e2;
          break;
        default:
          throw new Error("index is out of range: " + t3);
      }
      return this;
    }
    getComponent(t3) {
      switch (t3) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + t3);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(t3) {
      return this.x = t3.x, this.y = t3.y, this;
    }
    add(t3) {
      return this.x += t3.x, this.y += t3.y, this;
    }
    addScalar(t3) {
      return this.x += t3, this.y += t3, this;
    }
    addVectors(t3, e2) {
      return this.x = t3.x + e2.x, this.y = t3.y + e2.y, this;
    }
    addScaledVector(t3, e2) {
      return this.x += t3.x * e2, this.y += t3.y * e2, this;
    }
    sub(t3) {
      return this.x -= t3.x, this.y -= t3.y, this;
    }
    subScalar(t3) {
      return this.x -= t3, this.y -= t3, this;
    }
    subVectors(t3, e2) {
      return this.x = t3.x - e2.x, this.y = t3.y - e2.y, this;
    }
    multiply(t3) {
      return this.x *= t3.x, this.y *= t3.y, this;
    }
    multiplyScalar(t3) {
      return this.x *= t3, this.y *= t3, this;
    }
    divide(t3) {
      return this.x /= t3.x, this.y /= t3.y, this;
    }
    divideScalar(t3) {
      return this.multiplyScalar(1 / t3);
    }
    applyMatrix3(t3) {
      const e2 = this.x, n2 = this.y, i2 = t3.elements;
      return this.x = i2[0] * e2 + i2[3] * n2 + i2[6], this.y = i2[1] * e2 + i2[4] * n2 + i2[7], this;
    }
    min(t3) {
      return this.x = Math.min(this.x, t3.x), this.y = Math.min(this.y, t3.y), this;
    }
    max(t3) {
      return this.x = Math.max(this.x, t3.x), this.y = Math.max(this.y, t3.y), this;
    }
    clamp(t3, e2) {
      return this.x = Math.max(t3.x, Math.min(e2.x, this.x)), this.y = Math.max(t3.y, Math.min(e2.y, this.y)), this;
    }
    clampScalar(t3, e2) {
      return this.x = Math.max(t3, Math.min(e2, this.x)), this.y = Math.max(t3, Math.min(e2, this.y)), this;
    }
    clampLength(t3, e2) {
      const n2 = this.length();
      return this.divideScalar(n2 || 1).multiplyScalar(Math.max(t3, Math.min(e2, n2)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(t3) {
      return this.x * t3.x + this.y * t3.y;
    }
    cross(t3) {
      return this.x * t3.y - this.y * t3.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t3) {
      const e2 = Math.sqrt(this.lengthSq() * t3.lengthSq());
      if (0 === e2) return Math.PI / 2;
      const n2 = this.dot(t3) / e2;
      return Math.acos(Wn(n2, -1, 1));
    }
    distanceTo(t3) {
      return Math.sqrt(this.distanceToSquared(t3));
    }
    distanceToSquared(t3) {
      const e2 = this.x - t3.x, n2 = this.y - t3.y;
      return e2 * e2 + n2 * n2;
    }
    manhattanDistanceTo(t3) {
      return Math.abs(this.x - t3.x) + Math.abs(this.y - t3.y);
    }
    setLength(t3) {
      return this.normalize().multiplyScalar(t3);
    }
    lerp(t3, e2) {
      return this.x += (t3.x - this.x) * e2, this.y += (t3.y - this.y) * e2, this;
    }
    lerpVectors(t3, e2, n2) {
      return this.x = t3.x + (e2.x - t3.x) * n2, this.y = t3.y + (e2.y - t3.y) * n2, this;
    }
    equals(t3) {
      return t3.x === this.x && t3.y === this.y;
    }
    fromArray(t3, e2 = 0) {
      return this.x = t3[e2], this.y = t3[e2 + 1], this;
    }
    toArray(t3 = [], e2 = 0) {
      return t3[e2] = this.x, t3[e2 + 1] = this.y, t3;
    }
    fromBufferAttribute(t3, e2) {
      return this.x = t3.getX(e2), this.y = t3.getY(e2), this;
    }
    rotateAround(t3, e2) {
      const n2 = Math.cos(e2), i2 = Math.sin(e2), r2 = this.x - t3.x, s2 = this.y - t3.y;
      return this.x = r2 * n2 - s2 * i2 + t3.x, this.y = r2 * i2 + s2 * n2 + t3.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  };
  var Kn = class _Kn {
    constructor(t3, e2, n2, i2, r2, s2, a2, o2, l) {
      _Kn.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], void 0 !== t3 && this.set(t3, e2, n2, i2, r2, s2, a2, o2, l);
    }
    set(t3, e2, n2, i2, r2, s2, a2, o2, l) {
      const c2 = this.elements;
      return c2[0] = t3, c2[1] = i2, c2[2] = a2, c2[3] = e2, c2[4] = r2, c2[5] = o2, c2[6] = n2, c2[7] = s2, c2[8] = l, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(t3) {
      const e2 = this.elements, n2 = t3.elements;
      return e2[0] = n2[0], e2[1] = n2[1], e2[2] = n2[2], e2[3] = n2[3], e2[4] = n2[4], e2[5] = n2[5], e2[6] = n2[6], e2[7] = n2[7], e2[8] = n2[8], this;
    }
    extractBasis(t3, e2, n2) {
      return t3.setFromMatrix3Column(this, 0), e2.setFromMatrix3Column(this, 1), n2.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(t3) {
      const e2 = t3.elements;
      return this.set(e2[0], e2[4], e2[8], e2[1], e2[5], e2[9], e2[2], e2[6], e2[10]), this;
    }
    multiply(t3) {
      return this.multiplyMatrices(this, t3);
    }
    premultiply(t3) {
      return this.multiplyMatrices(t3, this);
    }
    multiplyMatrices(t3, e2) {
      const n2 = t3.elements, i2 = e2.elements, r2 = this.elements, s2 = n2[0], a2 = n2[3], o2 = n2[6], l = n2[1], c2 = n2[4], h2 = n2[7], u3 = n2[2], d2 = n2[5], p3 = n2[8], m2 = i2[0], f = i2[3], g3 = i2[6], v2 = i2[1], _2 = i2[4], x2 = i2[7], y3 = i2[2], M3 = i2[5], S4 = i2[8];
      return r2[0] = s2 * m2 + a2 * v2 + o2 * y3, r2[3] = s2 * f + a2 * _2 + o2 * M3, r2[6] = s2 * g3 + a2 * x2 + o2 * S4, r2[1] = l * m2 + c2 * v2 + h2 * y3, r2[4] = l * f + c2 * _2 + h2 * M3, r2[7] = l * g3 + c2 * x2 + h2 * S4, r2[2] = u3 * m2 + d2 * v2 + p3 * y3, r2[5] = u3 * f + d2 * _2 + p3 * M3, r2[8] = u3 * g3 + d2 * x2 + p3 * S4, this;
    }
    multiplyScalar(t3) {
      const e2 = this.elements;
      return e2[0] *= t3, e2[3] *= t3, e2[6] *= t3, e2[1] *= t3, e2[4] *= t3, e2[7] *= t3, e2[2] *= t3, e2[5] *= t3, e2[8] *= t3, this;
    }
    determinant() {
      const t3 = this.elements, e2 = t3[0], n2 = t3[1], i2 = t3[2], r2 = t3[3], s2 = t3[4], a2 = t3[5], o2 = t3[6], l = t3[7], c2 = t3[8];
      return e2 * s2 * c2 - e2 * a2 * l - n2 * r2 * c2 + n2 * a2 * o2 + i2 * r2 * l - i2 * s2 * o2;
    }
    invert() {
      const t3 = this.elements, e2 = t3[0], n2 = t3[1], i2 = t3[2], r2 = t3[3], s2 = t3[4], a2 = t3[5], o2 = t3[6], l = t3[7], c2 = t3[8], h2 = c2 * s2 - a2 * l, u3 = a2 * o2 - c2 * r2, d2 = l * r2 - s2 * o2, p3 = e2 * h2 + n2 * u3 + i2 * d2;
      if (0 === p3) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const m2 = 1 / p3;
      return t3[0] = h2 * m2, t3[1] = (i2 * l - c2 * n2) * m2, t3[2] = (a2 * n2 - i2 * s2) * m2, t3[3] = u3 * m2, t3[4] = (c2 * e2 - i2 * o2) * m2, t3[5] = (i2 * r2 - a2 * e2) * m2, t3[6] = d2 * m2, t3[7] = (n2 * o2 - l * e2) * m2, t3[8] = (s2 * e2 - n2 * r2) * m2, this;
    }
    transpose() {
      let t3;
      const e2 = this.elements;
      return t3 = e2[1], e2[1] = e2[3], e2[3] = t3, t3 = e2[2], e2[2] = e2[6], e2[6] = t3, t3 = e2[5], e2[5] = e2[7], e2[7] = t3, this;
    }
    getNormalMatrix(t3) {
      return this.setFromMatrix4(t3).invert().transpose();
    }
    transposeIntoArray(t3) {
      const e2 = this.elements;
      return t3[0] = e2[0], t3[1] = e2[3], t3[2] = e2[6], t3[3] = e2[1], t3[4] = e2[4], t3[5] = e2[7], t3[6] = e2[2], t3[7] = e2[5], t3[8] = e2[8], this;
    }
    setUvTransform(t3, e2, n2, i2, r2, s2, a2) {
      const o2 = Math.cos(r2), l = Math.sin(r2);
      return this.set(n2 * o2, n2 * l, -n2 * (o2 * s2 + l * a2) + s2 + t3, -i2 * l, i2 * o2, -i2 * (-l * s2 + o2 * a2) + a2 + e2, 0, 0, 1), this;
    }
    scale(t3, e2) {
      return this.premultiply($n.makeScale(t3, e2)), this;
    }
    rotate(t3) {
      return this.premultiply($n.makeRotation(-t3)), this;
    }
    translate(t3, e2) {
      return this.premultiply($n.makeTranslation(t3, e2)), this;
    }
    makeTranslation(t3, e2) {
      return t3.isVector2 ? this.set(1, 0, t3.x, 0, 1, t3.y, 0, 0, 1) : this.set(1, 0, t3, 0, 1, e2, 0, 0, 1), this;
    }
    makeRotation(t3) {
      const e2 = Math.cos(t3), n2 = Math.sin(t3);
      return this.set(e2, -n2, 0, n2, e2, 0, 0, 0, 1), this;
    }
    makeScale(t3, e2) {
      return this.set(t3, 0, 0, 0, e2, 0, 0, 0, 1), this;
    }
    equals(t3) {
      const e2 = this.elements, n2 = t3.elements;
      for (let t4 = 0; t4 < 9; t4++) if (e2[t4] !== n2[t4]) return false;
      return true;
    }
    fromArray(t3, e2 = 0) {
      for (let n2 = 0; n2 < 9; n2++) this.elements[n2] = t3[n2 + e2];
      return this;
    }
    toArray(t3 = [], e2 = 0) {
      const n2 = this.elements;
      return t3[e2] = n2[0], t3[e2 + 1] = n2[1], t3[e2 + 2] = n2[2], t3[e2 + 3] = n2[3], t3[e2 + 4] = n2[4], t3[e2 + 5] = n2[5], t3[e2 + 6] = n2[6], t3[e2 + 7] = n2[7], t3[e2 + 8] = n2[8], t3;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  };
  var $n = new Kn();
  function Qn(t3) {
    for (let e2 = t3.length - 1; e2 >= 0; --e2) if (t3[e2] >= 65535) return true;
    return false;
  }
  function ni(t3) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", t3);
  }
  function ii() {
    const t3 = ni("canvas");
    return t3.style.display = "block", t3;
  }
  var ri = {};
  function si(t3) {
    t3 in ri || (ri[t3] = true, console.warn(t3));
  }
  var ai = { enabled: true, workingColorSpace: Ke, spaces: {}, convert: function(t3, e2, n2) {
    return false !== this.enabled && e2 !== n2 && e2 && n2 ? (this.spaces[e2].transfer === Qe && (t3.r = oi(t3.r), t3.g = oi(t3.g), t3.b = oi(t3.b)), this.spaces[e2].primaries !== this.spaces[n2].primaries && (t3.applyMatrix3(this.spaces[e2].toXYZ), t3.applyMatrix3(this.spaces[n2].fromXYZ)), this.spaces[n2].transfer === Qe && (t3.r = li(t3.r), t3.g = li(t3.g), t3.b = li(t3.b)), t3) : t3;
  }, fromWorkingColorSpace: function(t3, e2) {
    return this.convert(t3, this.workingColorSpace, e2);
  }, toWorkingColorSpace: function(t3, e2) {
    return this.convert(t3, e2, this.workingColorSpace);
  }, getPrimaries: function(t3) {
    return this.spaces[t3].primaries;
  }, getTransfer: function(t3) {
    return t3 === Ze ? $e : this.spaces[t3].transfer;
  }, getLuminanceCoefficients: function(t3, e2 = this.workingColorSpace) {
    return t3.fromArray(this.spaces[e2].luminanceCoefficients);
  }, define: function(t3) {
    Object.assign(this.spaces, t3);
  }, _getMatrix: function(t3, e2, n2) {
    return t3.copy(this.spaces[e2].toXYZ).multiply(this.spaces[n2].fromXYZ);
  }, _getDrawingBufferColorSpace: function(t3) {
    return this.spaces[t3].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(t3 = this.workingColorSpace) {
    return this.spaces[t3].workingColorSpaceConfig.unpackColorSpace;
  } };
  function oi(t3) {
    return t3 < 0.04045 ? 0.0773993808 * t3 : Math.pow(0.9478672986 * t3 + 0.0521327014, 2.4);
  }
  function li(t3) {
    return t3 < 31308e-7 ? 12.92 * t3 : 1.055 * Math.pow(t3, 0.41666) - 0.055;
  }
  var ci = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06];
  var hi = [0.2126, 0.7152, 0.0722];
  var ui = [0.3127, 0.329];
  var di = new Kn().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322);
  var pi = new Kn().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
  var mi;
  ai.define({ [Ke]: { primaries: ci, whitePoint: ui, transfer: $e, toXYZ: di, fromXYZ: pi, luminanceCoefficients: hi, workingColorSpaceConfig: { unpackColorSpace: Je }, outputColorSpaceConfig: { drawingBufferColorSpace: Je } }, [Je]: { primaries: ci, whitePoint: ui, transfer: Qe, toXYZ: di, fromXYZ: pi, luminanceCoefficients: hi, outputColorSpaceConfig: { drawingBufferColorSpace: Je } } });
  var fi = class {
    static getDataURL(t3) {
      if (/^data:/i.test(t3.src)) return t3.src;
      if ("undefined" == typeof HTMLCanvasElement) return t3.src;
      let e2;
      if (t3 instanceof HTMLCanvasElement) e2 = t3;
      else {
        void 0 === mi && (mi = ni("canvas")), mi.width = t3.width, mi.height = t3.height;
        const n2 = mi.getContext("2d");
        t3 instanceof ImageData ? n2.putImageData(t3, 0, 0) : n2.drawImage(t3, 0, 0, t3.width, t3.height), e2 = mi;
      }
      return e2.width > 2048 || e2.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t3), e2.toDataURL("image/jpeg", 0.6)) : e2.toDataURL("image/png");
    }
    static sRGBToLinear(t3) {
      if ("undefined" != typeof HTMLImageElement && t3 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t3 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t3 instanceof ImageBitmap) {
        const e2 = ni("canvas");
        e2.width = t3.width, e2.height = t3.height;
        const n2 = e2.getContext("2d");
        n2.drawImage(t3, 0, 0, t3.width, t3.height);
        const i2 = n2.getImageData(0, 0, t3.width, t3.height), r2 = i2.data;
        for (let t4 = 0; t4 < r2.length; t4++) r2[t4] = 255 * oi(r2[t4] / 255);
        return n2.putImageData(i2, 0, 0), e2;
      }
      if (t3.data) {
        const e2 = t3.data.slice(0);
        for (let t4 = 0; t4 < e2.length; t4++) e2 instanceof Uint8Array || e2 instanceof Uint8ClampedArray ? e2[t4] = Math.floor(255 * oi(e2[t4] / 255)) : e2[t4] = oi(e2[t4]);
        return { data: e2, width: t3.width, height: t3.height };
      }
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t3;
    }
  };
  var gi = 0;
  var vi = class {
    constructor(t3 = null) {
      this.isSource = true, Object.defineProperty(this, "id", { value: gi++ }), this.uuid = Gn(), this.data = t3, this.dataReady = true, this.version = 0;
    }
    set needsUpdate(t3) {
      true === t3 && this.version++;
    }
    toJSON(t3) {
      const e2 = void 0 === t3 || "string" == typeof t3;
      if (!e2 && void 0 !== t3.images[this.uuid]) return t3.images[this.uuid];
      const n2 = { uuid: this.uuid, url: "" }, i2 = this.data;
      if (null !== i2) {
        let t4;
        if (Array.isArray(i2)) {
          t4 = [];
          for (let e3 = 0, n3 = i2.length; e3 < n3; e3++) i2[e3].isDataTexture ? t4.push(_i(i2[e3].image)) : t4.push(_i(i2[e3]));
        } else t4 = _i(i2);
        n2.url = t4;
      }
      return e2 || (t3.images[this.uuid] = n2), n2;
    }
  };
  function _i(t3) {
    return "undefined" != typeof HTMLImageElement && t3 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t3 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t3 instanceof ImageBitmap ? fi.getDataURL(t3) : t3.data ? { data: Array.from(t3.data), width: t3.width, height: t3.height, type: t3.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var xi = 0;
  var yi = class _yi extends Bn {
    constructor(t3 = _yi.DEFAULT_IMAGE, e2 = _yi.DEFAULT_MAPPING, n2 = 1001, i2 = 1001, r2 = 1006, s2 = 1008, a2 = 1023, o2 = 1009, l = _yi.DEFAULT_ANISOTROPY, c2 = "") {
      super(), this.isTexture = true, Object.defineProperty(this, "id", { value: xi++ }), this.uuid = Gn(), this.name = "", this.source = new vi(t3), this.mipmaps = [], this.mapping = e2, this.channel = 0, this.wrapS = n2, this.wrapT = i2, this.magFilter = r2, this.minFilter = s2, this.anisotropy = l, this.format = a2, this.internalFormat = null, this.type = o2, this.offset = new Jn(0, 0), this.repeat = new Jn(1, 1), this.center = new Jn(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Kn(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = c2, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
    }
    get image() {
      return this.source.data;
    }
    set image(t3 = null) {
      this.source.data = t3;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      return this.name = t3.name, this.source = t3.source, this.mipmaps = t3.mipmaps.slice(0), this.mapping = t3.mapping, this.channel = t3.channel, this.wrapS = t3.wrapS, this.wrapT = t3.wrapT, this.magFilter = t3.magFilter, this.minFilter = t3.minFilter, this.anisotropy = t3.anisotropy, this.format = t3.format, this.internalFormat = t3.internalFormat, this.type = t3.type, this.offset.copy(t3.offset), this.repeat.copy(t3.repeat), this.center.copy(t3.center), this.rotation = t3.rotation, this.matrixAutoUpdate = t3.matrixAutoUpdate, this.matrix.copy(t3.matrix), this.generateMipmaps = t3.generateMipmaps, this.premultiplyAlpha = t3.premultiplyAlpha, this.flipY = t3.flipY, this.unpackAlignment = t3.unpackAlignment, this.colorSpace = t3.colorSpace, this.userData = JSON.parse(JSON.stringify(t3.userData)), this.needsUpdate = true, this;
    }
    toJSON(t3) {
      const e2 = void 0 === t3 || "string" == typeof t3;
      if (!e2 && void 0 !== t3.textures[this.uuid]) return t3.textures[this.uuid];
      const n2 = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t3).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
      return Object.keys(this.userData).length > 0 && (n2.userData = this.userData), e2 || (t3.textures[this.uuid] = n2), n2;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(t3) {
      if (this.mapping !== ot) return t3;
      if (t3.applyMatrix3(this.matrix), t3.x < 0 || t3.x > 1) switch (this.wrapS) {
        case pt:
          t3.x = t3.x - Math.floor(t3.x);
          break;
        case mt:
          t3.x = t3.x < 0 ? 0 : 1;
          break;
        case ft:
          1 === Math.abs(Math.floor(t3.x) % 2) ? t3.x = Math.ceil(t3.x) - t3.x : t3.x = t3.x - Math.floor(t3.x);
      }
      if (t3.y < 0 || t3.y > 1) switch (this.wrapT) {
        case pt:
          t3.y = t3.y - Math.floor(t3.y);
          break;
        case mt:
          t3.y = t3.y < 0 ? 0 : 1;
          break;
        case ft:
          1 === Math.abs(Math.floor(t3.y) % 2) ? t3.y = Math.ceil(t3.y) - t3.y : t3.y = t3.y - Math.floor(t3.y);
      }
      return this.flipY && (t3.y = 1 - t3.y), t3;
    }
    set needsUpdate(t3) {
      true === t3 && (this.version++, this.source.needsUpdate = true);
    }
    set needsPMREMUpdate(t3) {
      true === t3 && this.pmremVersion++;
    }
  };
  yi.DEFAULT_IMAGE = null, yi.DEFAULT_MAPPING = ot, yi.DEFAULT_ANISOTROPY = 1;
  var Mi = class _Mi {
    constructor(t3 = 0, e2 = 0, n2 = 0, i2 = 1) {
      _Mi.prototype.isVector4 = true, this.x = t3, this.y = e2, this.z = n2, this.w = i2;
    }
    get width() {
      return this.z;
    }
    set width(t3) {
      this.z = t3;
    }
    get height() {
      return this.w;
    }
    set height(t3) {
      this.w = t3;
    }
    set(t3, e2, n2, i2) {
      return this.x = t3, this.y = e2, this.z = n2, this.w = i2, this;
    }
    setScalar(t3) {
      return this.x = t3, this.y = t3, this.z = t3, this.w = t3, this;
    }
    setX(t3) {
      return this.x = t3, this;
    }
    setY(t3) {
      return this.y = t3, this;
    }
    setZ(t3) {
      return this.z = t3, this;
    }
    setW(t3) {
      return this.w = t3, this;
    }
    setComponent(t3, e2) {
      switch (t3) {
        case 0:
          this.x = e2;
          break;
        case 1:
          this.y = e2;
          break;
        case 2:
          this.z = e2;
          break;
        case 3:
          this.w = e2;
          break;
        default:
          throw new Error("index is out of range: " + t3);
      }
      return this;
    }
    getComponent(t3) {
      switch (t3) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + t3);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t3) {
      return this.x = t3.x, this.y = t3.y, this.z = t3.z, this.w = void 0 !== t3.w ? t3.w : 1, this;
    }
    add(t3) {
      return this.x += t3.x, this.y += t3.y, this.z += t3.z, this.w += t3.w, this;
    }
    addScalar(t3) {
      return this.x += t3, this.y += t3, this.z += t3, this.w += t3, this;
    }
    addVectors(t3, e2) {
      return this.x = t3.x + e2.x, this.y = t3.y + e2.y, this.z = t3.z + e2.z, this.w = t3.w + e2.w, this;
    }
    addScaledVector(t3, e2) {
      return this.x += t3.x * e2, this.y += t3.y * e2, this.z += t3.z * e2, this.w += t3.w * e2, this;
    }
    sub(t3) {
      return this.x -= t3.x, this.y -= t3.y, this.z -= t3.z, this.w -= t3.w, this;
    }
    subScalar(t3) {
      return this.x -= t3, this.y -= t3, this.z -= t3, this.w -= t3, this;
    }
    subVectors(t3, e2) {
      return this.x = t3.x - e2.x, this.y = t3.y - e2.y, this.z = t3.z - e2.z, this.w = t3.w - e2.w, this;
    }
    multiply(t3) {
      return this.x *= t3.x, this.y *= t3.y, this.z *= t3.z, this.w *= t3.w, this;
    }
    multiplyScalar(t3) {
      return this.x *= t3, this.y *= t3, this.z *= t3, this.w *= t3, this;
    }
    applyMatrix4(t3) {
      const e2 = this.x, n2 = this.y, i2 = this.z, r2 = this.w, s2 = t3.elements;
      return this.x = s2[0] * e2 + s2[4] * n2 + s2[8] * i2 + s2[12] * r2, this.y = s2[1] * e2 + s2[5] * n2 + s2[9] * i2 + s2[13] * r2, this.z = s2[2] * e2 + s2[6] * n2 + s2[10] * i2 + s2[14] * r2, this.w = s2[3] * e2 + s2[7] * n2 + s2[11] * i2 + s2[15] * r2, this;
    }
    divide(t3) {
      return this.x /= t3.x, this.y /= t3.y, this.z /= t3.z, this.w /= t3.w, this;
    }
    divideScalar(t3) {
      return this.multiplyScalar(1 / t3);
    }
    setAxisAngleFromQuaternion(t3) {
      this.w = 2 * Math.acos(t3.w);
      const e2 = Math.sqrt(1 - t3.w * t3.w);
      return e2 < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t3.x / e2, this.y = t3.y / e2, this.z = t3.z / e2), this;
    }
    setAxisAngleFromRotationMatrix(t3) {
      let e2, n2, i2, r2;
      const s2 = 0.01, a2 = 0.1, o2 = t3.elements, l = o2[0], c2 = o2[4], h2 = o2[8], u3 = o2[1], d2 = o2[5], p3 = o2[9], m2 = o2[2], f = o2[6], g3 = o2[10];
      if (Math.abs(c2 - u3) < s2 && Math.abs(h2 - m2) < s2 && Math.abs(p3 - f) < s2) {
        if (Math.abs(c2 + u3) < a2 && Math.abs(h2 + m2) < a2 && Math.abs(p3 + f) < a2 && Math.abs(l + d2 + g3 - 3) < a2) return this.set(1, 0, 0, 0), this;
        e2 = Math.PI;
        const t4 = (l + 1) / 2, o3 = (d2 + 1) / 2, v3 = (g3 + 1) / 2, _2 = (c2 + u3) / 4, x2 = (h2 + m2) / 4, y3 = (p3 + f) / 4;
        return t4 > o3 && t4 > v3 ? t4 < s2 ? (n2 = 0, i2 = 0.707106781, r2 = 0.707106781) : (n2 = Math.sqrt(t4), i2 = _2 / n2, r2 = x2 / n2) : o3 > v3 ? o3 < s2 ? (n2 = 0.707106781, i2 = 0, r2 = 0.707106781) : (i2 = Math.sqrt(o3), n2 = _2 / i2, r2 = y3 / i2) : v3 < s2 ? (n2 = 0.707106781, i2 = 0.707106781, r2 = 0) : (r2 = Math.sqrt(v3), n2 = x2 / r2, i2 = y3 / r2), this.set(n2, i2, r2, e2), this;
      }
      let v2 = Math.sqrt((f - p3) * (f - p3) + (h2 - m2) * (h2 - m2) + (u3 - c2) * (u3 - c2));
      return Math.abs(v2) < 1e-3 && (v2 = 1), this.x = (f - p3) / v2, this.y = (h2 - m2) / v2, this.z = (u3 - c2) / v2, this.w = Math.acos((l + d2 + g3 - 1) / 2), this;
    }
    setFromMatrixPosition(t3) {
      const e2 = t3.elements;
      return this.x = e2[12], this.y = e2[13], this.z = e2[14], this.w = e2[15], this;
    }
    min(t3) {
      return this.x = Math.min(this.x, t3.x), this.y = Math.min(this.y, t3.y), this.z = Math.min(this.z, t3.z), this.w = Math.min(this.w, t3.w), this;
    }
    max(t3) {
      return this.x = Math.max(this.x, t3.x), this.y = Math.max(this.y, t3.y), this.z = Math.max(this.z, t3.z), this.w = Math.max(this.w, t3.w), this;
    }
    clamp(t3, e2) {
      return this.x = Math.max(t3.x, Math.min(e2.x, this.x)), this.y = Math.max(t3.y, Math.min(e2.y, this.y)), this.z = Math.max(t3.z, Math.min(e2.z, this.z)), this.w = Math.max(t3.w, Math.min(e2.w, this.w)), this;
    }
    clampScalar(t3, e2) {
      return this.x = Math.max(t3, Math.min(e2, this.x)), this.y = Math.max(t3, Math.min(e2, this.y)), this.z = Math.max(t3, Math.min(e2, this.z)), this.w = Math.max(t3, Math.min(e2, this.w)), this;
    }
    clampLength(t3, e2) {
      const n2 = this.length();
      return this.divideScalar(n2 || 1).multiplyScalar(Math.max(t3, Math.min(e2, n2)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(t3) {
      return this.x * t3.x + this.y * t3.y + this.z * t3.z + this.w * t3.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t3) {
      return this.normalize().multiplyScalar(t3);
    }
    lerp(t3, e2) {
      return this.x += (t3.x - this.x) * e2, this.y += (t3.y - this.y) * e2, this.z += (t3.z - this.z) * e2, this.w += (t3.w - this.w) * e2, this;
    }
    lerpVectors(t3, e2, n2) {
      return this.x = t3.x + (e2.x - t3.x) * n2, this.y = t3.y + (e2.y - t3.y) * n2, this.z = t3.z + (e2.z - t3.z) * n2, this.w = t3.w + (e2.w - t3.w) * n2, this;
    }
    equals(t3) {
      return t3.x === this.x && t3.y === this.y && t3.z === this.z && t3.w === this.w;
    }
    fromArray(t3, e2 = 0) {
      return this.x = t3[e2], this.y = t3[e2 + 1], this.z = t3[e2 + 2], this.w = t3[e2 + 3], this;
    }
    toArray(t3 = [], e2 = 0) {
      return t3[e2] = this.x, t3[e2 + 1] = this.y, t3[e2 + 2] = this.z, t3[e2 + 3] = this.w, t3;
    }
    fromBufferAttribute(t3, e2) {
      return this.x = t3.getX(e2), this.y = t3.getY(e2), this.z = t3.getZ(e2), this.w = t3.getW(e2), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  };
  var Si = class extends Bn {
    constructor(t3 = 1, e2 = 1, n2 = {}) {
      super(), this.isRenderTarget = true, this.width = t3, this.height = e2, this.depth = 1, this.scissor = new Mi(0, 0, t3, e2), this.scissorTest = false, this.viewport = new Mi(0, 0, t3, e2);
      const i2 = { width: t3, height: e2, depth: 1 };
      n2 = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: Mt, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1 }, n2);
      const r2 = new yi(i2, n2.mapping, n2.wrapS, n2.wrapT, n2.magFilter, n2.minFilter, n2.format, n2.type, n2.anisotropy, n2.colorSpace);
      r2.flipY = false, r2.generateMipmaps = n2.generateMipmaps, r2.internalFormat = n2.internalFormat, this.textures = [];
      const s2 = n2.count;
      for (let t4 = 0; t4 < s2; t4++) this.textures[t4] = r2.clone(), this.textures[t4].isRenderTargetTexture = true;
      this.depthBuffer = n2.depthBuffer, this.stencilBuffer = n2.stencilBuffer, this.resolveDepthBuffer = n2.resolveDepthBuffer, this.resolveStencilBuffer = n2.resolveStencilBuffer, this.depthTexture = n2.depthTexture, this.samples = n2.samples;
    }
    get texture() {
      return this.textures[0];
    }
    set texture(t3) {
      this.textures[0] = t3;
    }
    setSize(t3, e2, n2 = 1) {
      if (this.width !== t3 || this.height !== e2 || this.depth !== n2) {
        this.width = t3, this.height = e2, this.depth = n2;
        for (let i2 = 0, r2 = this.textures.length; i2 < r2; i2++) this.textures[i2].image.width = t3, this.textures[i2].image.height = e2, this.textures[i2].image.depth = n2;
        this.dispose();
      }
      this.viewport.set(0, 0, t3, e2), this.scissor.set(0, 0, t3, e2);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      this.width = t3.width, this.height = t3.height, this.depth = t3.depth, this.scissor.copy(t3.scissor), this.scissorTest = t3.scissorTest, this.viewport.copy(t3.viewport), this.textures.length = 0;
      for (let e3 = 0, n2 = t3.textures.length; e3 < n2; e3++) this.textures[e3] = t3.textures[e3].clone(), this.textures[e3].isRenderTargetTexture = true;
      const e2 = Object.assign({}, t3.texture.image);
      return this.texture.source = new vi(e2), this.depthBuffer = t3.depthBuffer, this.stencilBuffer = t3.stencilBuffer, this.resolveDepthBuffer = t3.resolveDepthBuffer, this.resolveStencilBuffer = t3.resolveStencilBuffer, null !== t3.depthTexture && (this.depthTexture = t3.depthTexture.clone()), this.samples = t3.samples, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  var bi = class extends Si {
    constructor(t3 = 1, e2 = 1, n2 = {}) {
      super(t3, e2, n2), this.isWebGLRenderTarget = true;
    }
  };
  var Ti = class extends yi {
    constructor(t3 = null, e2 = 1, n2 = 1, i2 = 1) {
      super(null), this.isDataArrayTexture = true, this.image = { data: t3, width: e2, height: n2, depth: i2 }, this.magFilter = gt, this.minFilter = gt, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
    }
    addLayerUpdate(t3) {
      this.layerUpdates.add(t3);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
  var Ei = class extends yi {
    constructor(t3 = null, e2 = 1, n2 = 1, i2 = 1) {
      super(null), this.isData3DTexture = true, this.image = { data: t3, width: e2, height: n2, depth: i2 }, this.magFilter = gt, this.minFilter = gt, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
    }
  };
  var Ri = class {
    constructor(t3 = 0, e2 = 0, n2 = 0, i2 = 1) {
      this.isQuaternion = true, this._x = t3, this._y = e2, this._z = n2, this._w = i2;
    }
    static slerpFlat(t3, e2, n2, i2, r2, s2, a2) {
      let o2 = n2[i2 + 0], l = n2[i2 + 1], c2 = n2[i2 + 2], h2 = n2[i2 + 3];
      const u3 = r2[s2 + 0], d2 = r2[s2 + 1], p3 = r2[s2 + 2], m2 = r2[s2 + 3];
      if (0 === a2) return t3[e2 + 0] = o2, t3[e2 + 1] = l, t3[e2 + 2] = c2, void (t3[e2 + 3] = h2);
      if (1 === a2) return t3[e2 + 0] = u3, t3[e2 + 1] = d2, t3[e2 + 2] = p3, void (t3[e2 + 3] = m2);
      if (h2 !== m2 || o2 !== u3 || l !== d2 || c2 !== p3) {
        let t4 = 1 - a2;
        const e3 = o2 * u3 + l * d2 + c2 * p3 + h2 * m2, n3 = e3 >= 0 ? 1 : -1, i3 = 1 - e3 * e3;
        if (i3 > Number.EPSILON) {
          const r4 = Math.sqrt(i3), s3 = Math.atan2(r4, e3 * n3);
          t4 = Math.sin(t4 * s3) / r4, a2 = Math.sin(a2 * s3) / r4;
        }
        const r3 = a2 * n3;
        if (o2 = o2 * t4 + u3 * r3, l = l * t4 + d2 * r3, c2 = c2 * t4 + p3 * r3, h2 = h2 * t4 + m2 * r3, t4 === 1 - a2) {
          const t5 = 1 / Math.sqrt(o2 * o2 + l * l + c2 * c2 + h2 * h2);
          o2 *= t5, l *= t5, c2 *= t5, h2 *= t5;
        }
      }
      t3[e2] = o2, t3[e2 + 1] = l, t3[e2 + 2] = c2, t3[e2 + 3] = h2;
    }
    static multiplyQuaternionsFlat(t3, e2, n2, i2, r2, s2) {
      const a2 = n2[i2], o2 = n2[i2 + 1], l = n2[i2 + 2], c2 = n2[i2 + 3], h2 = r2[s2], u3 = r2[s2 + 1], d2 = r2[s2 + 2], p3 = r2[s2 + 3];
      return t3[e2] = a2 * p3 + c2 * h2 + o2 * d2 - l * u3, t3[e2 + 1] = o2 * p3 + c2 * u3 + l * h2 - a2 * d2, t3[e2 + 2] = l * p3 + c2 * d2 + a2 * u3 - o2 * h2, t3[e2 + 3] = c2 * p3 - a2 * h2 - o2 * u3 - l * d2, t3;
    }
    get x() {
      return this._x;
    }
    set x(t3) {
      this._x = t3, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t3) {
      this._y = t3, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t3) {
      this._z = t3, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(t3) {
      this._w = t3, this._onChangeCallback();
    }
    set(t3, e2, n2, i2) {
      return this._x = t3, this._y = e2, this._z = n2, this._w = i2, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t3) {
      return this._x = t3.x, this._y = t3.y, this._z = t3.z, this._w = t3.w, this._onChangeCallback(), this;
    }
    setFromEuler(t3, e2 = true) {
      const n2 = t3._x, i2 = t3._y, r2 = t3._z, s2 = t3._order, a2 = Math.cos, o2 = Math.sin, l = a2(n2 / 2), c2 = a2(i2 / 2), h2 = a2(r2 / 2), u3 = o2(n2 / 2), d2 = o2(i2 / 2), p3 = o2(r2 / 2);
      switch (s2) {
        case "XYZ":
          this._x = u3 * c2 * h2 + l * d2 * p3, this._y = l * d2 * h2 - u3 * c2 * p3, this._z = l * c2 * p3 + u3 * d2 * h2, this._w = l * c2 * h2 - u3 * d2 * p3;
          break;
        case "YXZ":
          this._x = u3 * c2 * h2 + l * d2 * p3, this._y = l * d2 * h2 - u3 * c2 * p3, this._z = l * c2 * p3 - u3 * d2 * h2, this._w = l * c2 * h2 + u3 * d2 * p3;
          break;
        case "ZXY":
          this._x = u3 * c2 * h2 - l * d2 * p3, this._y = l * d2 * h2 + u3 * c2 * p3, this._z = l * c2 * p3 + u3 * d2 * h2, this._w = l * c2 * h2 - u3 * d2 * p3;
          break;
        case "ZYX":
          this._x = u3 * c2 * h2 - l * d2 * p3, this._y = l * d2 * h2 + u3 * c2 * p3, this._z = l * c2 * p3 - u3 * d2 * h2, this._w = l * c2 * h2 + u3 * d2 * p3;
          break;
        case "YZX":
          this._x = u3 * c2 * h2 + l * d2 * p3, this._y = l * d2 * h2 + u3 * c2 * p3, this._z = l * c2 * p3 - u3 * d2 * h2, this._w = l * c2 * h2 - u3 * d2 * p3;
          break;
        case "XZY":
          this._x = u3 * c2 * h2 - l * d2 * p3, this._y = l * d2 * h2 - u3 * c2 * p3, this._z = l * c2 * p3 + u3 * d2 * h2, this._w = l * c2 * h2 + u3 * d2 * p3;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + s2);
      }
      return true === e2 && this._onChangeCallback(), this;
    }
    setFromAxisAngle(t3, e2) {
      const n2 = e2 / 2, i2 = Math.sin(n2);
      return this._x = t3.x * i2, this._y = t3.y * i2, this._z = t3.z * i2, this._w = Math.cos(n2), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(t3) {
      const e2 = t3.elements, n2 = e2[0], i2 = e2[4], r2 = e2[8], s2 = e2[1], a2 = e2[5], o2 = e2[9], l = e2[2], c2 = e2[6], h2 = e2[10], u3 = n2 + a2 + h2;
      if (u3 > 0) {
        const t4 = 0.5 / Math.sqrt(u3 + 1);
        this._w = 0.25 / t4, this._x = (c2 - o2) * t4, this._y = (r2 - l) * t4, this._z = (s2 - i2) * t4;
      } else if (n2 > a2 && n2 > h2) {
        const t4 = 2 * Math.sqrt(1 + n2 - a2 - h2);
        this._w = (c2 - o2) / t4, this._x = 0.25 * t4, this._y = (i2 + s2) / t4, this._z = (r2 + l) / t4;
      } else if (a2 > h2) {
        const t4 = 2 * Math.sqrt(1 + a2 - n2 - h2);
        this._w = (r2 - l) / t4, this._x = (i2 + s2) / t4, this._y = 0.25 * t4, this._z = (o2 + c2) / t4;
      } else {
        const t4 = 2 * Math.sqrt(1 + h2 - n2 - a2);
        this._w = (s2 - i2) / t4, this._x = (r2 + l) / t4, this._y = (o2 + c2) / t4, this._z = 0.25 * t4;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(t3, e2) {
      let n2 = t3.dot(e2) + 1;
      return n2 < Number.EPSILON ? (n2 = 0, Math.abs(t3.x) > Math.abs(t3.z) ? (this._x = -t3.y, this._y = t3.x, this._z = 0, this._w = n2) : (this._x = 0, this._y = -t3.z, this._z = t3.y, this._w = n2)) : (this._x = t3.y * e2.z - t3.z * e2.y, this._y = t3.z * e2.x - t3.x * e2.z, this._z = t3.x * e2.y - t3.y * e2.x, this._w = n2), this.normalize();
    }
    angleTo(t3) {
      return 2 * Math.acos(Math.abs(Wn(this.dot(t3), -1, 1)));
    }
    rotateTowards(t3, e2) {
      const n2 = this.angleTo(t3);
      if (0 === n2) return this;
      const i2 = Math.min(1, e2 / n2);
      return this.slerp(t3, i2), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(t3) {
      return this._x * t3._x + this._y * t3._y + this._z * t3._z + this._w * t3._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let t3 = this.length();
      return 0 === t3 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t3 = 1 / t3, this._x = this._x * t3, this._y = this._y * t3, this._z = this._z * t3, this._w = this._w * t3), this._onChangeCallback(), this;
    }
    multiply(t3) {
      return this.multiplyQuaternions(this, t3);
    }
    premultiply(t3) {
      return this.multiplyQuaternions(t3, this);
    }
    multiplyQuaternions(t3, e2) {
      const n2 = t3._x, i2 = t3._y, r2 = t3._z, s2 = t3._w, a2 = e2._x, o2 = e2._y, l = e2._z, c2 = e2._w;
      return this._x = n2 * c2 + s2 * a2 + i2 * l - r2 * o2, this._y = i2 * c2 + s2 * o2 + r2 * a2 - n2 * l, this._z = r2 * c2 + s2 * l + n2 * o2 - i2 * a2, this._w = s2 * c2 - n2 * a2 - i2 * o2 - r2 * l, this._onChangeCallback(), this;
    }
    slerp(t3, e2) {
      if (0 === e2) return this;
      if (1 === e2) return this.copy(t3);
      const n2 = this._x, i2 = this._y, r2 = this._z, s2 = this._w;
      let a2 = s2 * t3._w + n2 * t3._x + i2 * t3._y + r2 * t3._z;
      if (a2 < 0 ? (this._w = -t3._w, this._x = -t3._x, this._y = -t3._y, this._z = -t3._z, a2 = -a2) : this.copy(t3), a2 >= 1) return this._w = s2, this._x = n2, this._y = i2, this._z = r2, this;
      const o2 = 1 - a2 * a2;
      if (o2 <= Number.EPSILON) {
        const t4 = 1 - e2;
        return this._w = t4 * s2 + e2 * this._w, this._x = t4 * n2 + e2 * this._x, this._y = t4 * i2 + e2 * this._y, this._z = t4 * r2 + e2 * this._z, this.normalize(), this;
      }
      const l = Math.sqrt(o2), c2 = Math.atan2(l, a2), h2 = Math.sin((1 - e2) * c2) / l, u3 = Math.sin(e2 * c2) / l;
      return this._w = s2 * h2 + this._w * u3, this._x = n2 * h2 + this._x * u3, this._y = i2 * h2 + this._y * u3, this._z = r2 * h2 + this._z * u3, this._onChangeCallback(), this;
    }
    slerpQuaternions(t3, e2, n2) {
      return this.copy(t3).slerp(e2, n2);
    }
    random() {
      const t3 = 2 * Math.PI * Math.random(), e2 = 2 * Math.PI * Math.random(), n2 = Math.random(), i2 = Math.sqrt(1 - n2), r2 = Math.sqrt(n2);
      return this.set(i2 * Math.sin(t3), i2 * Math.cos(t3), r2 * Math.sin(e2), r2 * Math.cos(e2));
    }
    equals(t3) {
      return t3._x === this._x && t3._y === this._y && t3._z === this._z && t3._w === this._w;
    }
    fromArray(t3, e2 = 0) {
      return this._x = t3[e2], this._y = t3[e2 + 1], this._z = t3[e2 + 2], this._w = t3[e2 + 3], this._onChangeCallback(), this;
    }
    toArray(t3 = [], e2 = 0) {
      return t3[e2] = this._x, t3[e2 + 1] = this._y, t3[e2 + 2] = this._z, t3[e2 + 3] = this._w, t3;
    }
    fromBufferAttribute(t3, e2) {
      return this._x = t3.getX(e2), this._y = t3.getY(e2), this._z = t3.getZ(e2), this._w = t3.getW(e2), this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t3) {
      return this._onChangeCallback = t3, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  };
  var Ci = class _Ci {
    constructor(t3 = 0, e2 = 0, n2 = 0) {
      _Ci.prototype.isVector3 = true, this.x = t3, this.y = e2, this.z = n2;
    }
    set(t3, e2, n2) {
      return void 0 === n2 && (n2 = this.z), this.x = t3, this.y = e2, this.z = n2, this;
    }
    setScalar(t3) {
      return this.x = t3, this.y = t3, this.z = t3, this;
    }
    setX(t3) {
      return this.x = t3, this;
    }
    setY(t3) {
      return this.y = t3, this;
    }
    setZ(t3) {
      return this.z = t3, this;
    }
    setComponent(t3, e2) {
      switch (t3) {
        case 0:
          this.x = e2;
          break;
        case 1:
          this.y = e2;
          break;
        case 2:
          this.z = e2;
          break;
        default:
          throw new Error("index is out of range: " + t3);
      }
      return this;
    }
    getComponent(t3) {
      switch (t3) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + t3);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(t3) {
      return this.x = t3.x, this.y = t3.y, this.z = t3.z, this;
    }
    add(t3) {
      return this.x += t3.x, this.y += t3.y, this.z += t3.z, this;
    }
    addScalar(t3) {
      return this.x += t3, this.y += t3, this.z += t3, this;
    }
    addVectors(t3, e2) {
      return this.x = t3.x + e2.x, this.y = t3.y + e2.y, this.z = t3.z + e2.z, this;
    }
    addScaledVector(t3, e2) {
      return this.x += t3.x * e2, this.y += t3.y * e2, this.z += t3.z * e2, this;
    }
    sub(t3) {
      return this.x -= t3.x, this.y -= t3.y, this.z -= t3.z, this;
    }
    subScalar(t3) {
      return this.x -= t3, this.y -= t3, this.z -= t3, this;
    }
    subVectors(t3, e2) {
      return this.x = t3.x - e2.x, this.y = t3.y - e2.y, this.z = t3.z - e2.z, this;
    }
    multiply(t3) {
      return this.x *= t3.x, this.y *= t3.y, this.z *= t3.z, this;
    }
    multiplyScalar(t3) {
      return this.x *= t3, this.y *= t3, this.z *= t3, this;
    }
    multiplyVectors(t3, e2) {
      return this.x = t3.x * e2.x, this.y = t3.y * e2.y, this.z = t3.z * e2.z, this;
    }
    applyEuler(t3) {
      return this.applyQuaternion(Pi.setFromEuler(t3));
    }
    applyAxisAngle(t3, e2) {
      return this.applyQuaternion(Pi.setFromAxisAngle(t3, e2));
    }
    applyMatrix3(t3) {
      const e2 = this.x, n2 = this.y, i2 = this.z, r2 = t3.elements;
      return this.x = r2[0] * e2 + r2[3] * n2 + r2[6] * i2, this.y = r2[1] * e2 + r2[4] * n2 + r2[7] * i2, this.z = r2[2] * e2 + r2[5] * n2 + r2[8] * i2, this;
    }
    applyNormalMatrix(t3) {
      return this.applyMatrix3(t3).normalize();
    }
    applyMatrix4(t3) {
      const e2 = this.x, n2 = this.y, i2 = this.z, r2 = t3.elements, s2 = 1 / (r2[3] * e2 + r2[7] * n2 + r2[11] * i2 + r2[15]);
      return this.x = (r2[0] * e2 + r2[4] * n2 + r2[8] * i2 + r2[12]) * s2, this.y = (r2[1] * e2 + r2[5] * n2 + r2[9] * i2 + r2[13]) * s2, this.z = (r2[2] * e2 + r2[6] * n2 + r2[10] * i2 + r2[14]) * s2, this;
    }
    applyQuaternion(t3) {
      const e2 = this.x, n2 = this.y, i2 = this.z, r2 = t3.x, s2 = t3.y, a2 = t3.z, o2 = t3.w, l = 2 * (s2 * i2 - a2 * n2), c2 = 2 * (a2 * e2 - r2 * i2), h2 = 2 * (r2 * n2 - s2 * e2);
      return this.x = e2 + o2 * l + s2 * h2 - a2 * c2, this.y = n2 + o2 * c2 + a2 * l - r2 * h2, this.z = i2 + o2 * h2 + r2 * c2 - s2 * l, this;
    }
    project(t3) {
      return this.applyMatrix4(t3.matrixWorldInverse).applyMatrix4(t3.projectionMatrix);
    }
    unproject(t3) {
      return this.applyMatrix4(t3.projectionMatrixInverse).applyMatrix4(t3.matrixWorld);
    }
    transformDirection(t3) {
      const e2 = this.x, n2 = this.y, i2 = this.z, r2 = t3.elements;
      return this.x = r2[0] * e2 + r2[4] * n2 + r2[8] * i2, this.y = r2[1] * e2 + r2[5] * n2 + r2[9] * i2, this.z = r2[2] * e2 + r2[6] * n2 + r2[10] * i2, this.normalize();
    }
    divide(t3) {
      return this.x /= t3.x, this.y /= t3.y, this.z /= t3.z, this;
    }
    divideScalar(t3) {
      return this.multiplyScalar(1 / t3);
    }
    min(t3) {
      return this.x = Math.min(this.x, t3.x), this.y = Math.min(this.y, t3.y), this.z = Math.min(this.z, t3.z), this;
    }
    max(t3) {
      return this.x = Math.max(this.x, t3.x), this.y = Math.max(this.y, t3.y), this.z = Math.max(this.z, t3.z), this;
    }
    clamp(t3, e2) {
      return this.x = Math.max(t3.x, Math.min(e2.x, this.x)), this.y = Math.max(t3.y, Math.min(e2.y, this.y)), this.z = Math.max(t3.z, Math.min(e2.z, this.z)), this;
    }
    clampScalar(t3, e2) {
      return this.x = Math.max(t3, Math.min(e2, this.x)), this.y = Math.max(t3, Math.min(e2, this.y)), this.z = Math.max(t3, Math.min(e2, this.z)), this;
    }
    clampLength(t3, e2) {
      const n2 = this.length();
      return this.divideScalar(n2 || 1).multiplyScalar(Math.max(t3, Math.min(e2, n2)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(t3) {
      return this.x * t3.x + this.y * t3.y + this.z * t3.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t3) {
      return this.normalize().multiplyScalar(t3);
    }
    lerp(t3, e2) {
      return this.x += (t3.x - this.x) * e2, this.y += (t3.y - this.y) * e2, this.z += (t3.z - this.z) * e2, this;
    }
    lerpVectors(t3, e2, n2) {
      return this.x = t3.x + (e2.x - t3.x) * n2, this.y = t3.y + (e2.y - t3.y) * n2, this.z = t3.z + (e2.z - t3.z) * n2, this;
    }
    cross(t3) {
      return this.crossVectors(this, t3);
    }
    crossVectors(t3, e2) {
      const n2 = t3.x, i2 = t3.y, r2 = t3.z, s2 = e2.x, a2 = e2.y, o2 = e2.z;
      return this.x = i2 * o2 - r2 * a2, this.y = r2 * s2 - n2 * o2, this.z = n2 * a2 - i2 * s2, this;
    }
    projectOnVector(t3) {
      const e2 = t3.lengthSq();
      if (0 === e2) return this.set(0, 0, 0);
      const n2 = t3.dot(this) / e2;
      return this.copy(t3).multiplyScalar(n2);
    }
    projectOnPlane(t3) {
      return Ii.copy(this).projectOnVector(t3), this.sub(Ii);
    }
    reflect(t3) {
      return this.sub(Ii.copy(t3).multiplyScalar(2 * this.dot(t3)));
    }
    angleTo(t3) {
      const e2 = Math.sqrt(this.lengthSq() * t3.lengthSq());
      if (0 === e2) return Math.PI / 2;
      const n2 = this.dot(t3) / e2;
      return Math.acos(Wn(n2, -1, 1));
    }
    distanceTo(t3) {
      return Math.sqrt(this.distanceToSquared(t3));
    }
    distanceToSquared(t3) {
      const e2 = this.x - t3.x, n2 = this.y - t3.y, i2 = this.z - t3.z;
      return e2 * e2 + n2 * n2 + i2 * i2;
    }
    manhattanDistanceTo(t3) {
      return Math.abs(this.x - t3.x) + Math.abs(this.y - t3.y) + Math.abs(this.z - t3.z);
    }
    setFromSpherical(t3) {
      return this.setFromSphericalCoords(t3.radius, t3.phi, t3.theta);
    }
    setFromSphericalCoords(t3, e2, n2) {
      const i2 = Math.sin(e2) * t3;
      return this.x = i2 * Math.sin(n2), this.y = Math.cos(e2) * t3, this.z = i2 * Math.cos(n2), this;
    }
    setFromCylindrical(t3) {
      return this.setFromCylindricalCoords(t3.radius, t3.theta, t3.y);
    }
    setFromCylindricalCoords(t3, e2, n2) {
      return this.x = t3 * Math.sin(e2), this.y = n2, this.z = t3 * Math.cos(e2), this;
    }
    setFromMatrixPosition(t3) {
      const e2 = t3.elements;
      return this.x = e2[12], this.y = e2[13], this.z = e2[14], this;
    }
    setFromMatrixScale(t3) {
      const e2 = this.setFromMatrixColumn(t3, 0).length(), n2 = this.setFromMatrixColumn(t3, 1).length(), i2 = this.setFromMatrixColumn(t3, 2).length();
      return this.x = e2, this.y = n2, this.z = i2, this;
    }
    setFromMatrixColumn(t3, e2) {
      return this.fromArray(t3.elements, 4 * e2);
    }
    setFromMatrix3Column(t3, e2) {
      return this.fromArray(t3.elements, 3 * e2);
    }
    setFromEuler(t3) {
      return this.x = t3._x, this.y = t3._y, this.z = t3._z, this;
    }
    setFromColor(t3) {
      return this.x = t3.r, this.y = t3.g, this.z = t3.b, this;
    }
    equals(t3) {
      return t3.x === this.x && t3.y === this.y && t3.z === this.z;
    }
    fromArray(t3, e2 = 0) {
      return this.x = t3[e2], this.y = t3[e2 + 1], this.z = t3[e2 + 2], this;
    }
    toArray(t3 = [], e2 = 0) {
      return t3[e2] = this.x, t3[e2 + 1] = this.y, t3[e2 + 2] = this.z, t3;
    }
    fromBufferAttribute(t3, e2) {
      return this.x = t3.getX(e2), this.y = t3.getY(e2), this.z = t3.getZ(e2), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      const t3 = Math.random() * Math.PI * 2, e2 = 2 * Math.random() - 1, n2 = Math.sqrt(1 - e2 * e2);
      return this.x = n2 * Math.cos(t3), this.y = e2, this.z = n2 * Math.sin(t3), this;
    }
    *[Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  };
  var Ii = new Ci();
  var Pi = new Ri();
  var Li = class {
    constructor(t3 = new Ci(1 / 0, 1 / 0, 1 / 0), e2 = new Ci(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = true, this.min = t3, this.max = e2;
    }
    set(t3, e2) {
      return this.min.copy(t3), this.max.copy(e2), this;
    }
    setFromArray(t3) {
      this.makeEmpty();
      for (let e2 = 0, n2 = t3.length; e2 < n2; e2 += 3) this.expandByPoint(Di.fromArray(t3, e2));
      return this;
    }
    setFromBufferAttribute(t3) {
      this.makeEmpty();
      for (let e2 = 0, n2 = t3.count; e2 < n2; e2++) this.expandByPoint(Di.fromBufferAttribute(t3, e2));
      return this;
    }
    setFromPoints(t3) {
      this.makeEmpty();
      for (let e2 = 0, n2 = t3.length; e2 < n2; e2++) this.expandByPoint(t3[e2]);
      return this;
    }
    setFromCenterAndSize(t3, e2) {
      const n2 = Di.copy(e2).multiplyScalar(0.5);
      return this.min.copy(t3).sub(n2), this.max.copy(t3).add(n2), this;
    }
    setFromObject(t3, e2 = false) {
      return this.makeEmpty(), this.expandByObject(t3, e2);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      return this.min.copy(t3.min), this.max.copy(t3.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(t3) {
      return this.isEmpty() ? t3.set(0, 0, 0) : t3.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t3) {
      return this.isEmpty() ? t3.set(0, 0, 0) : t3.subVectors(this.max, this.min);
    }
    expandByPoint(t3) {
      return this.min.min(t3), this.max.max(t3), this;
    }
    expandByVector(t3) {
      return this.min.sub(t3), this.max.add(t3), this;
    }
    expandByScalar(t3) {
      return this.min.addScalar(-t3), this.max.addScalar(t3), this;
    }
    expandByObject(t3, e2 = false) {
      t3.updateWorldMatrix(false, false);
      const n2 = t3.geometry;
      if (void 0 !== n2) {
        const i3 = n2.getAttribute("position");
        if (true === e2 && void 0 !== i3 && true !== t3.isInstancedMesh) for (let e3 = 0, n3 = i3.count; e3 < n3; e3++) true === t3.isMesh ? t3.getVertexPosition(e3, Di) : Di.fromBufferAttribute(i3, e3), Di.applyMatrix4(t3.matrixWorld), this.expandByPoint(Di);
        else void 0 !== t3.boundingBox ? (null === t3.boundingBox && t3.computeBoundingBox(), Ni.copy(t3.boundingBox)) : (null === n2.boundingBox && n2.computeBoundingBox(), Ni.copy(n2.boundingBox)), Ni.applyMatrix4(t3.matrixWorld), this.union(Ni);
      }
      const i2 = t3.children;
      for (let t4 = 0, n3 = i2.length; t4 < n3; t4++) this.expandByObject(i2[t4], e2);
      return this;
    }
    containsPoint(t3) {
      return t3.x >= this.min.x && t3.x <= this.max.x && t3.y >= this.min.y && t3.y <= this.max.y && t3.z >= this.min.z && t3.z <= this.max.z;
    }
    containsBox(t3) {
      return this.min.x <= t3.min.x && t3.max.x <= this.max.x && this.min.y <= t3.min.y && t3.max.y <= this.max.y && this.min.z <= t3.min.z && t3.max.z <= this.max.z;
    }
    getParameter(t3, e2) {
      return e2.set((t3.x - this.min.x) / (this.max.x - this.min.x), (t3.y - this.min.y) / (this.max.y - this.min.y), (t3.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(t3) {
      return t3.max.x >= this.min.x && t3.min.x <= this.max.x && t3.max.y >= this.min.y && t3.min.y <= this.max.y && t3.max.z >= this.min.z && t3.min.z <= this.max.z;
    }
    intersectsSphere(t3) {
      return this.clampPoint(t3.center, Di), Di.distanceToSquared(t3.center) <= t3.radius * t3.radius;
    }
    intersectsPlane(t3) {
      let e2, n2;
      return t3.normal.x > 0 ? (e2 = t3.normal.x * this.min.x, n2 = t3.normal.x * this.max.x) : (e2 = t3.normal.x * this.max.x, n2 = t3.normal.x * this.min.x), t3.normal.y > 0 ? (e2 += t3.normal.y * this.min.y, n2 += t3.normal.y * this.max.y) : (e2 += t3.normal.y * this.max.y, n2 += t3.normal.y * this.min.y), t3.normal.z > 0 ? (e2 += t3.normal.z * this.min.z, n2 += t3.normal.z * this.max.z) : (e2 += t3.normal.z * this.max.z, n2 += t3.normal.z * this.min.z), e2 <= -t3.constant && n2 >= -t3.constant;
    }
    intersectsTriangle(t3) {
      if (this.isEmpty()) return false;
      this.getCenter(Hi), Gi.subVectors(this.max, Hi), Oi.subVectors(t3.a, Hi), Fi.subVectors(t3.b, Hi), Bi.subVectors(t3.c, Hi), zi.subVectors(Fi, Oi), ki.subVectors(Bi, Fi), Vi.subVectors(Oi, Bi);
      let e2 = [0, -zi.z, zi.y, 0, -ki.z, ki.y, 0, -Vi.z, Vi.y, zi.z, 0, -zi.x, ki.z, 0, -ki.x, Vi.z, 0, -Vi.x, -zi.y, zi.x, 0, -ki.y, ki.x, 0, -Vi.y, Vi.x, 0];
      return !!ji(e2, Oi, Fi, Bi, Gi) && (e2 = [1, 0, 0, 0, 1, 0, 0, 0, 1], !!ji(e2, Oi, Fi, Bi, Gi) && (Wi.crossVectors(zi, ki), e2 = [Wi.x, Wi.y, Wi.z], ji(e2, Oi, Fi, Bi, Gi)));
    }
    clampPoint(t3, e2) {
      return e2.copy(t3).clamp(this.min, this.max);
    }
    distanceToPoint(t3) {
      return this.clampPoint(t3, Di).distanceTo(t3);
    }
    getBoundingSphere(t3) {
      return this.isEmpty() ? t3.makeEmpty() : (this.getCenter(t3.center), t3.radius = 0.5 * this.getSize(Di).length()), t3;
    }
    intersect(t3) {
      return this.min.max(t3.min), this.max.min(t3.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(t3) {
      return this.min.min(t3.min), this.max.max(t3.max), this;
    }
    applyMatrix4(t3) {
      return this.isEmpty() || (Ui[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t3), Ui[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t3), Ui[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t3), Ui[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t3), Ui[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t3), Ui[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t3), Ui[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t3), Ui[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t3), this.setFromPoints(Ui)), this;
    }
    translate(t3) {
      return this.min.add(t3), this.max.add(t3), this;
    }
    equals(t3) {
      return t3.min.equals(this.min) && t3.max.equals(this.max);
    }
  };
  var Ui = [new Ci(), new Ci(), new Ci(), new Ci(), new Ci(), new Ci(), new Ci(), new Ci()];
  var Di = new Ci();
  var Ni = new Li();
  var Oi = new Ci();
  var Fi = new Ci();
  var Bi = new Ci();
  var zi = new Ci();
  var ki = new Ci();
  var Vi = new Ci();
  var Hi = new Ci();
  var Gi = new Ci();
  var Wi = new Ci();
  var Xi = new Ci();
  function ji(t3, e2, n2, i2, r2) {
    for (let s2 = 0, a2 = t3.length - 3; s2 <= a2; s2 += 3) {
      Xi.fromArray(t3, s2);
      const a3 = r2.x * Math.abs(Xi.x) + r2.y * Math.abs(Xi.y) + r2.z * Math.abs(Xi.z), o2 = e2.dot(Xi), l = n2.dot(Xi), c2 = i2.dot(Xi);
      if (Math.max(-Math.max(o2, l, c2), Math.min(o2, l, c2)) > a3) return false;
    }
    return true;
  }
  var qi = new Li();
  var Yi = new Ci();
  var Zi = new Ci();
  var Ji = class {
    constructor(t3 = new Ci(), e2 = -1) {
      this.isSphere = true, this.center = t3, this.radius = e2;
    }
    set(t3, e2) {
      return this.center.copy(t3), this.radius = e2, this;
    }
    setFromPoints(t3, e2) {
      const n2 = this.center;
      void 0 !== e2 ? n2.copy(e2) : qi.setFromPoints(t3).getCenter(n2);
      let i2 = 0;
      for (let e3 = 0, r2 = t3.length; e3 < r2; e3++) i2 = Math.max(i2, n2.distanceToSquared(t3[e3]));
      return this.radius = Math.sqrt(i2), this;
    }
    copy(t3) {
      return this.center.copy(t3.center), this.radius = t3.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(t3) {
      return t3.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t3) {
      return t3.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t3) {
      const e2 = this.radius + t3.radius;
      return t3.center.distanceToSquared(this.center) <= e2 * e2;
    }
    intersectsBox(t3) {
      return t3.intersectsSphere(this);
    }
    intersectsPlane(t3) {
      return Math.abs(t3.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t3, e2) {
      const n2 = this.center.distanceToSquared(t3);
      return e2.copy(t3), n2 > this.radius * this.radius && (e2.sub(this.center).normalize(), e2.multiplyScalar(this.radius).add(this.center)), e2;
    }
    getBoundingBox(t3) {
      return this.isEmpty() ? (t3.makeEmpty(), t3) : (t3.set(this.center, this.center), t3.expandByScalar(this.radius), t3);
    }
    applyMatrix4(t3) {
      return this.center.applyMatrix4(t3), this.radius = this.radius * t3.getMaxScaleOnAxis(), this;
    }
    translate(t3) {
      return this.center.add(t3), this;
    }
    expandByPoint(t3) {
      if (this.isEmpty()) return this.center.copy(t3), this.radius = 0, this;
      Yi.subVectors(t3, this.center);
      const e2 = Yi.lengthSq();
      if (e2 > this.radius * this.radius) {
        const t4 = Math.sqrt(e2), n2 = 0.5 * (t4 - this.radius);
        this.center.addScaledVector(Yi, n2 / t4), this.radius += n2;
      }
      return this;
    }
    union(t3) {
      return t3.isEmpty() ? this : this.isEmpty() ? (this.copy(t3), this) : (true === this.center.equals(t3.center) ? this.radius = Math.max(this.radius, t3.radius) : (Zi.subVectors(t3.center, this.center).setLength(t3.radius), this.expandByPoint(Yi.copy(t3.center).add(Zi)), this.expandByPoint(Yi.copy(t3.center).sub(Zi))), this);
    }
    equals(t3) {
      return t3.center.equals(this.center) && t3.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var Ki = new Ci();
  var $i = new Ci();
  var Qi = new Ci();
  var tr = new Ci();
  var er = new Ci();
  var nr = new Ci();
  var ir = new Ci();
  var rr = class {
    constructor(t3 = new Ci(), e2 = new Ci(0, 0, -1)) {
      this.origin = t3, this.direction = e2;
    }
    set(t3, e2) {
      return this.origin.copy(t3), this.direction.copy(e2), this;
    }
    copy(t3) {
      return this.origin.copy(t3.origin), this.direction.copy(t3.direction), this;
    }
    at(t3, e2) {
      return e2.copy(this.origin).addScaledVector(this.direction, t3);
    }
    lookAt(t3) {
      return this.direction.copy(t3).sub(this.origin).normalize(), this;
    }
    recast(t3) {
      return this.origin.copy(this.at(t3, Ki)), this;
    }
    closestPointToPoint(t3, e2) {
      e2.subVectors(t3, this.origin);
      const n2 = e2.dot(this.direction);
      return n2 < 0 ? e2.copy(this.origin) : e2.copy(this.origin).addScaledVector(this.direction, n2);
    }
    distanceToPoint(t3) {
      return Math.sqrt(this.distanceSqToPoint(t3));
    }
    distanceSqToPoint(t3) {
      const e2 = Ki.subVectors(t3, this.origin).dot(this.direction);
      return e2 < 0 ? this.origin.distanceToSquared(t3) : (Ki.copy(this.origin).addScaledVector(this.direction, e2), Ki.distanceToSquared(t3));
    }
    distanceSqToSegment(t3, e2, n2, i2) {
      $i.copy(t3).add(e2).multiplyScalar(0.5), Qi.copy(e2).sub(t3).normalize(), tr.copy(this.origin).sub($i);
      const r2 = 0.5 * t3.distanceTo(e2), s2 = -this.direction.dot(Qi), a2 = tr.dot(this.direction), o2 = -tr.dot(Qi), l = tr.lengthSq(), c2 = Math.abs(1 - s2 * s2);
      let h2, u3, d2, p3;
      if (c2 > 0) if (h2 = s2 * o2 - a2, u3 = s2 * a2 - o2, p3 = r2 * c2, h2 >= 0) if (u3 >= -p3) if (u3 <= p3) {
        const t4 = 1 / c2;
        h2 *= t4, u3 *= t4, d2 = h2 * (h2 + s2 * u3 + 2 * a2) + u3 * (s2 * h2 + u3 + 2 * o2) + l;
      } else u3 = r2, h2 = Math.max(0, -(s2 * u3 + a2)), d2 = -h2 * h2 + u3 * (u3 + 2 * o2) + l;
      else u3 = -r2, h2 = Math.max(0, -(s2 * u3 + a2)), d2 = -h2 * h2 + u3 * (u3 + 2 * o2) + l;
      else u3 <= -p3 ? (h2 = Math.max(0, -(-s2 * r2 + a2)), u3 = h2 > 0 ? -r2 : Math.min(Math.max(-r2, -o2), r2), d2 = -h2 * h2 + u3 * (u3 + 2 * o2) + l) : u3 <= p3 ? (h2 = 0, u3 = Math.min(Math.max(-r2, -o2), r2), d2 = u3 * (u3 + 2 * o2) + l) : (h2 = Math.max(0, -(s2 * r2 + a2)), u3 = h2 > 0 ? r2 : Math.min(Math.max(-r2, -o2), r2), d2 = -h2 * h2 + u3 * (u3 + 2 * o2) + l);
      else u3 = s2 > 0 ? -r2 : r2, h2 = Math.max(0, -(s2 * u3 + a2)), d2 = -h2 * h2 + u3 * (u3 + 2 * o2) + l;
      return n2 && n2.copy(this.origin).addScaledVector(this.direction, h2), i2 && i2.copy($i).addScaledVector(Qi, u3), d2;
    }
    intersectSphere(t3, e2) {
      Ki.subVectors(t3.center, this.origin);
      const n2 = Ki.dot(this.direction), i2 = Ki.dot(Ki) - n2 * n2, r2 = t3.radius * t3.radius;
      if (i2 > r2) return null;
      const s2 = Math.sqrt(r2 - i2), a2 = n2 - s2, o2 = n2 + s2;
      return o2 < 0 ? null : a2 < 0 ? this.at(o2, e2) : this.at(a2, e2);
    }
    intersectsSphere(t3) {
      return this.distanceSqToPoint(t3.center) <= t3.radius * t3.radius;
    }
    distanceToPlane(t3) {
      const e2 = t3.normal.dot(this.direction);
      if (0 === e2) return 0 === t3.distanceToPoint(this.origin) ? 0 : null;
      const n2 = -(this.origin.dot(t3.normal) + t3.constant) / e2;
      return n2 >= 0 ? n2 : null;
    }
    intersectPlane(t3, e2) {
      const n2 = this.distanceToPlane(t3);
      return null === n2 ? null : this.at(n2, e2);
    }
    intersectsPlane(t3) {
      const e2 = t3.distanceToPoint(this.origin);
      if (0 === e2) return true;
      return t3.normal.dot(this.direction) * e2 < 0;
    }
    intersectBox(t3, e2) {
      let n2, i2, r2, s2, a2, o2;
      const l = 1 / this.direction.x, c2 = 1 / this.direction.y, h2 = 1 / this.direction.z, u3 = this.origin;
      return l >= 0 ? (n2 = (t3.min.x - u3.x) * l, i2 = (t3.max.x - u3.x) * l) : (n2 = (t3.max.x - u3.x) * l, i2 = (t3.min.x - u3.x) * l), c2 >= 0 ? (r2 = (t3.min.y - u3.y) * c2, s2 = (t3.max.y - u3.y) * c2) : (r2 = (t3.max.y - u3.y) * c2, s2 = (t3.min.y - u3.y) * c2), n2 > s2 || r2 > i2 ? null : ((r2 > n2 || isNaN(n2)) && (n2 = r2), (s2 < i2 || isNaN(i2)) && (i2 = s2), h2 >= 0 ? (a2 = (t3.min.z - u3.z) * h2, o2 = (t3.max.z - u3.z) * h2) : (a2 = (t3.max.z - u3.z) * h2, o2 = (t3.min.z - u3.z) * h2), n2 > o2 || a2 > i2 ? null : ((a2 > n2 || n2 != n2) && (n2 = a2), (o2 < i2 || i2 != i2) && (i2 = o2), i2 < 0 ? null : this.at(n2 >= 0 ? n2 : i2, e2)));
    }
    intersectsBox(t3) {
      return null !== this.intersectBox(t3, Ki);
    }
    intersectTriangle(t3, e2, n2, i2, r2) {
      er.subVectors(e2, t3), nr.subVectors(n2, t3), ir.crossVectors(er, nr);
      let s2, a2 = this.direction.dot(ir);
      if (a2 > 0) {
        if (i2) return null;
        s2 = 1;
      } else {
        if (!(a2 < 0)) return null;
        s2 = -1, a2 = -a2;
      }
      tr.subVectors(this.origin, t3);
      const o2 = s2 * this.direction.dot(nr.crossVectors(tr, nr));
      if (o2 < 0) return null;
      const l = s2 * this.direction.dot(er.cross(tr));
      if (l < 0) return null;
      if (o2 + l > a2) return null;
      const c2 = -s2 * tr.dot(ir);
      return c2 < 0 ? null : this.at(c2 / a2, r2);
    }
    applyMatrix4(t3) {
      return this.origin.applyMatrix4(t3), this.direction.transformDirection(t3), this;
    }
    equals(t3) {
      return t3.origin.equals(this.origin) && t3.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var sr = class _sr {
    constructor(t3, e2, n2, i2, r2, s2, a2, o2, l, c2, h2, u3, d2, p3, m2, f) {
      _sr.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], void 0 !== t3 && this.set(t3, e2, n2, i2, r2, s2, a2, o2, l, c2, h2, u3, d2, p3, m2, f);
    }
    set(t3, e2, n2, i2, r2, s2, a2, o2, l, c2, h2, u3, d2, p3, m2, f) {
      const g3 = this.elements;
      return g3[0] = t3, g3[4] = e2, g3[8] = n2, g3[12] = i2, g3[1] = r2, g3[5] = s2, g3[9] = a2, g3[13] = o2, g3[2] = l, g3[6] = c2, g3[10] = h2, g3[14] = u3, g3[3] = d2, g3[7] = p3, g3[11] = m2, g3[15] = f, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return new _sr().fromArray(this.elements);
    }
    copy(t3) {
      const e2 = this.elements, n2 = t3.elements;
      return e2[0] = n2[0], e2[1] = n2[1], e2[2] = n2[2], e2[3] = n2[3], e2[4] = n2[4], e2[5] = n2[5], e2[6] = n2[6], e2[7] = n2[7], e2[8] = n2[8], e2[9] = n2[9], e2[10] = n2[10], e2[11] = n2[11], e2[12] = n2[12], e2[13] = n2[13], e2[14] = n2[14], e2[15] = n2[15], this;
    }
    copyPosition(t3) {
      const e2 = this.elements, n2 = t3.elements;
      return e2[12] = n2[12], e2[13] = n2[13], e2[14] = n2[14], this;
    }
    setFromMatrix3(t3) {
      const e2 = t3.elements;
      return this.set(e2[0], e2[3], e2[6], 0, e2[1], e2[4], e2[7], 0, e2[2], e2[5], e2[8], 0, 0, 0, 0, 1), this;
    }
    extractBasis(t3, e2, n2) {
      return t3.setFromMatrixColumn(this, 0), e2.setFromMatrixColumn(this, 1), n2.setFromMatrixColumn(this, 2), this;
    }
    makeBasis(t3, e2, n2) {
      return this.set(t3.x, e2.x, n2.x, 0, t3.y, e2.y, n2.y, 0, t3.z, e2.z, n2.z, 0, 0, 0, 0, 1), this;
    }
    extractRotation(t3) {
      const e2 = this.elements, n2 = t3.elements, i2 = 1 / ar.setFromMatrixColumn(t3, 0).length(), r2 = 1 / ar.setFromMatrixColumn(t3, 1).length(), s2 = 1 / ar.setFromMatrixColumn(t3, 2).length();
      return e2[0] = n2[0] * i2, e2[1] = n2[1] * i2, e2[2] = n2[2] * i2, e2[3] = 0, e2[4] = n2[4] * r2, e2[5] = n2[5] * r2, e2[6] = n2[6] * r2, e2[7] = 0, e2[8] = n2[8] * s2, e2[9] = n2[9] * s2, e2[10] = n2[10] * s2, e2[11] = 0, e2[12] = 0, e2[13] = 0, e2[14] = 0, e2[15] = 1, this;
    }
    makeRotationFromEuler(t3) {
      const e2 = this.elements, n2 = t3.x, i2 = t3.y, r2 = t3.z, s2 = Math.cos(n2), a2 = Math.sin(n2), o2 = Math.cos(i2), l = Math.sin(i2), c2 = Math.cos(r2), h2 = Math.sin(r2);
      if ("XYZ" === t3.order) {
        const t4 = s2 * c2, n3 = s2 * h2, i3 = a2 * c2, r3 = a2 * h2;
        e2[0] = o2 * c2, e2[4] = -o2 * h2, e2[8] = l, e2[1] = n3 + i3 * l, e2[5] = t4 - r3 * l, e2[9] = -a2 * o2, e2[2] = r3 - t4 * l, e2[6] = i3 + n3 * l, e2[10] = s2 * o2;
      } else if ("YXZ" === t3.order) {
        const t4 = o2 * c2, n3 = o2 * h2, i3 = l * c2, r3 = l * h2;
        e2[0] = t4 + r3 * a2, e2[4] = i3 * a2 - n3, e2[8] = s2 * l, e2[1] = s2 * h2, e2[5] = s2 * c2, e2[9] = -a2, e2[2] = n3 * a2 - i3, e2[6] = r3 + t4 * a2, e2[10] = s2 * o2;
      } else if ("ZXY" === t3.order) {
        const t4 = o2 * c2, n3 = o2 * h2, i3 = l * c2, r3 = l * h2;
        e2[0] = t4 - r3 * a2, e2[4] = -s2 * h2, e2[8] = i3 + n3 * a2, e2[1] = n3 + i3 * a2, e2[5] = s2 * c2, e2[9] = r3 - t4 * a2, e2[2] = -s2 * l, e2[6] = a2, e2[10] = s2 * o2;
      } else if ("ZYX" === t3.order) {
        const t4 = s2 * c2, n3 = s2 * h2, i3 = a2 * c2, r3 = a2 * h2;
        e2[0] = o2 * c2, e2[4] = i3 * l - n3, e2[8] = t4 * l + r3, e2[1] = o2 * h2, e2[5] = r3 * l + t4, e2[9] = n3 * l - i3, e2[2] = -l, e2[6] = a2 * o2, e2[10] = s2 * o2;
      } else if ("YZX" === t3.order) {
        const t4 = s2 * o2, n3 = s2 * l, i3 = a2 * o2, r3 = a2 * l;
        e2[0] = o2 * c2, e2[4] = r3 - t4 * h2, e2[8] = i3 * h2 + n3, e2[1] = h2, e2[5] = s2 * c2, e2[9] = -a2 * c2, e2[2] = -l * c2, e2[6] = n3 * h2 + i3, e2[10] = t4 - r3 * h2;
      } else if ("XZY" === t3.order) {
        const t4 = s2 * o2, n3 = s2 * l, i3 = a2 * o2, r3 = a2 * l;
        e2[0] = o2 * c2, e2[4] = -h2, e2[8] = l * c2, e2[1] = t4 * h2 + r3, e2[5] = s2 * c2, e2[9] = n3 * h2 - i3, e2[2] = i3 * h2 - n3, e2[6] = a2 * c2, e2[10] = r3 * h2 + t4;
      }
      return e2[3] = 0, e2[7] = 0, e2[11] = 0, e2[12] = 0, e2[13] = 0, e2[14] = 0, e2[15] = 1, this;
    }
    makeRotationFromQuaternion(t3) {
      return this.compose(lr, t3, cr);
    }
    lookAt(t3, e2, n2) {
      const i2 = this.elements;
      return dr.subVectors(t3, e2), 0 === dr.lengthSq() && (dr.z = 1), dr.normalize(), hr.crossVectors(n2, dr), 0 === hr.lengthSq() && (1 === Math.abs(n2.z) ? dr.x += 1e-4 : dr.z += 1e-4, dr.normalize(), hr.crossVectors(n2, dr)), hr.normalize(), ur.crossVectors(dr, hr), i2[0] = hr.x, i2[4] = ur.x, i2[8] = dr.x, i2[1] = hr.y, i2[5] = ur.y, i2[9] = dr.y, i2[2] = hr.z, i2[6] = ur.z, i2[10] = dr.z, this;
    }
    multiply(t3) {
      return this.multiplyMatrices(this, t3);
    }
    premultiply(t3) {
      return this.multiplyMatrices(t3, this);
    }
    multiplyMatrices(t3, e2) {
      const n2 = t3.elements, i2 = e2.elements, r2 = this.elements, s2 = n2[0], a2 = n2[4], o2 = n2[8], l = n2[12], c2 = n2[1], h2 = n2[5], u3 = n2[9], d2 = n2[13], p3 = n2[2], m2 = n2[6], f = n2[10], g3 = n2[14], v2 = n2[3], _2 = n2[7], x2 = n2[11], y3 = n2[15], M3 = i2[0], S4 = i2[4], b2 = i2[8], T2 = i2[12], w3 = i2[1], E3 = i2[5], A3 = i2[9], R4 = i2[13], C3 = i2[2], I3 = i2[6], P4 = i2[10], L3 = i2[14], U3 = i2[3], D3 = i2[7], N3 = i2[11], O3 = i2[15];
      return r2[0] = s2 * M3 + a2 * w3 + o2 * C3 + l * U3, r2[4] = s2 * S4 + a2 * E3 + o2 * I3 + l * D3, r2[8] = s2 * b2 + a2 * A3 + o2 * P4 + l * N3, r2[12] = s2 * T2 + a2 * R4 + o2 * L3 + l * O3, r2[1] = c2 * M3 + h2 * w3 + u3 * C3 + d2 * U3, r2[5] = c2 * S4 + h2 * E3 + u3 * I3 + d2 * D3, r2[9] = c2 * b2 + h2 * A3 + u3 * P4 + d2 * N3, r2[13] = c2 * T2 + h2 * R4 + u3 * L3 + d2 * O3, r2[2] = p3 * M3 + m2 * w3 + f * C3 + g3 * U3, r2[6] = p3 * S4 + m2 * E3 + f * I3 + g3 * D3, r2[10] = p3 * b2 + m2 * A3 + f * P4 + g3 * N3, r2[14] = p3 * T2 + m2 * R4 + f * L3 + g3 * O3, r2[3] = v2 * M3 + _2 * w3 + x2 * C3 + y3 * U3, r2[7] = v2 * S4 + _2 * E3 + x2 * I3 + y3 * D3, r2[11] = v2 * b2 + _2 * A3 + x2 * P4 + y3 * N3, r2[15] = v2 * T2 + _2 * R4 + x2 * L3 + y3 * O3, this;
    }
    multiplyScalar(t3) {
      const e2 = this.elements;
      return e2[0] *= t3, e2[4] *= t3, e2[8] *= t3, e2[12] *= t3, e2[1] *= t3, e2[5] *= t3, e2[9] *= t3, e2[13] *= t3, e2[2] *= t3, e2[6] *= t3, e2[10] *= t3, e2[14] *= t3, e2[3] *= t3, e2[7] *= t3, e2[11] *= t3, e2[15] *= t3, this;
    }
    determinant() {
      const t3 = this.elements, e2 = t3[0], n2 = t3[4], i2 = t3[8], r2 = t3[12], s2 = t3[1], a2 = t3[5], o2 = t3[9], l = t3[13], c2 = t3[2], h2 = t3[6], u3 = t3[10], d2 = t3[14];
      return t3[3] * (+r2 * o2 * h2 - i2 * l * h2 - r2 * a2 * u3 + n2 * l * u3 + i2 * a2 * d2 - n2 * o2 * d2) + t3[7] * (+e2 * o2 * d2 - e2 * l * u3 + r2 * s2 * u3 - i2 * s2 * d2 + i2 * l * c2 - r2 * o2 * c2) + t3[11] * (+e2 * l * h2 - e2 * a2 * d2 - r2 * s2 * h2 + n2 * s2 * d2 + r2 * a2 * c2 - n2 * l * c2) + t3[15] * (-i2 * a2 * c2 - e2 * o2 * h2 + e2 * a2 * u3 + i2 * s2 * h2 - n2 * s2 * u3 + n2 * o2 * c2);
    }
    transpose() {
      const t3 = this.elements;
      let e2;
      return e2 = t3[1], t3[1] = t3[4], t3[4] = e2, e2 = t3[2], t3[2] = t3[8], t3[8] = e2, e2 = t3[6], t3[6] = t3[9], t3[9] = e2, e2 = t3[3], t3[3] = t3[12], t3[12] = e2, e2 = t3[7], t3[7] = t3[13], t3[13] = e2, e2 = t3[11], t3[11] = t3[14], t3[14] = e2, this;
    }
    setPosition(t3, e2, n2) {
      const i2 = this.elements;
      return t3.isVector3 ? (i2[12] = t3.x, i2[13] = t3.y, i2[14] = t3.z) : (i2[12] = t3, i2[13] = e2, i2[14] = n2), this;
    }
    invert() {
      const t3 = this.elements, e2 = t3[0], n2 = t3[1], i2 = t3[2], r2 = t3[3], s2 = t3[4], a2 = t3[5], o2 = t3[6], l = t3[7], c2 = t3[8], h2 = t3[9], u3 = t3[10], d2 = t3[11], p3 = t3[12], m2 = t3[13], f = t3[14], g3 = t3[15], v2 = h2 * f * l - m2 * u3 * l + m2 * o2 * d2 - a2 * f * d2 - h2 * o2 * g3 + a2 * u3 * g3, _2 = p3 * u3 * l - c2 * f * l - p3 * o2 * d2 + s2 * f * d2 + c2 * o2 * g3 - s2 * u3 * g3, x2 = c2 * m2 * l - p3 * h2 * l + p3 * a2 * d2 - s2 * m2 * d2 - c2 * a2 * g3 + s2 * h2 * g3, y3 = p3 * h2 * o2 - c2 * m2 * o2 - p3 * a2 * u3 + s2 * m2 * u3 + c2 * a2 * f - s2 * h2 * f, M3 = e2 * v2 + n2 * _2 + i2 * x2 + r2 * y3;
      if (0 === M3) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      const S4 = 1 / M3;
      return t3[0] = v2 * S4, t3[1] = (m2 * u3 * r2 - h2 * f * r2 - m2 * i2 * d2 + n2 * f * d2 + h2 * i2 * g3 - n2 * u3 * g3) * S4, t3[2] = (a2 * f * r2 - m2 * o2 * r2 + m2 * i2 * l - n2 * f * l - a2 * i2 * g3 + n2 * o2 * g3) * S4, t3[3] = (h2 * o2 * r2 - a2 * u3 * r2 - h2 * i2 * l + n2 * u3 * l + a2 * i2 * d2 - n2 * o2 * d2) * S4, t3[4] = _2 * S4, t3[5] = (c2 * f * r2 - p3 * u3 * r2 + p3 * i2 * d2 - e2 * f * d2 - c2 * i2 * g3 + e2 * u3 * g3) * S4, t3[6] = (p3 * o2 * r2 - s2 * f * r2 - p3 * i2 * l + e2 * f * l + s2 * i2 * g3 - e2 * o2 * g3) * S4, t3[7] = (s2 * u3 * r2 - c2 * o2 * r2 + c2 * i2 * l - e2 * u3 * l - s2 * i2 * d2 + e2 * o2 * d2) * S4, t3[8] = x2 * S4, t3[9] = (p3 * h2 * r2 - c2 * m2 * r2 - p3 * n2 * d2 + e2 * m2 * d2 + c2 * n2 * g3 - e2 * h2 * g3) * S4, t3[10] = (s2 * m2 * r2 - p3 * a2 * r2 + p3 * n2 * l - e2 * m2 * l - s2 * n2 * g3 + e2 * a2 * g3) * S4, t3[11] = (c2 * a2 * r2 - s2 * h2 * r2 - c2 * n2 * l + e2 * h2 * l + s2 * n2 * d2 - e2 * a2 * d2) * S4, t3[12] = y3 * S4, t3[13] = (c2 * m2 * i2 - p3 * h2 * i2 + p3 * n2 * u3 - e2 * m2 * u3 - c2 * n2 * f + e2 * h2 * f) * S4, t3[14] = (p3 * a2 * i2 - s2 * m2 * i2 - p3 * n2 * o2 + e2 * m2 * o2 + s2 * n2 * f - e2 * a2 * f) * S4, t3[15] = (s2 * h2 * i2 - c2 * a2 * i2 + c2 * n2 * o2 - e2 * h2 * o2 - s2 * n2 * u3 + e2 * a2 * u3) * S4, this;
    }
    scale(t3) {
      const e2 = this.elements, n2 = t3.x, i2 = t3.y, r2 = t3.z;
      return e2[0] *= n2, e2[4] *= i2, e2[8] *= r2, e2[1] *= n2, e2[5] *= i2, e2[9] *= r2, e2[2] *= n2, e2[6] *= i2, e2[10] *= r2, e2[3] *= n2, e2[7] *= i2, e2[11] *= r2, this;
    }
    getMaxScaleOnAxis() {
      const t3 = this.elements, e2 = t3[0] * t3[0] + t3[1] * t3[1] + t3[2] * t3[2], n2 = t3[4] * t3[4] + t3[5] * t3[5] + t3[6] * t3[6], i2 = t3[8] * t3[8] + t3[9] * t3[9] + t3[10] * t3[10];
      return Math.sqrt(Math.max(e2, n2, i2));
    }
    makeTranslation(t3, e2, n2) {
      return t3.isVector3 ? this.set(1, 0, 0, t3.x, 0, 1, 0, t3.y, 0, 0, 1, t3.z, 0, 0, 0, 1) : this.set(1, 0, 0, t3, 0, 1, 0, e2, 0, 0, 1, n2, 0, 0, 0, 1), this;
    }
    makeRotationX(t3) {
      const e2 = Math.cos(t3), n2 = Math.sin(t3);
      return this.set(1, 0, 0, 0, 0, e2, -n2, 0, 0, n2, e2, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(t3) {
      const e2 = Math.cos(t3), n2 = Math.sin(t3);
      return this.set(e2, 0, n2, 0, 0, 1, 0, 0, -n2, 0, e2, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(t3) {
      const e2 = Math.cos(t3), n2 = Math.sin(t3);
      return this.set(e2, -n2, 0, 0, n2, e2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(t3, e2) {
      const n2 = Math.cos(e2), i2 = Math.sin(e2), r2 = 1 - n2, s2 = t3.x, a2 = t3.y, o2 = t3.z, l = r2 * s2, c2 = r2 * a2;
      return this.set(l * s2 + n2, l * a2 - i2 * o2, l * o2 + i2 * a2, 0, l * a2 + i2 * o2, c2 * a2 + n2, c2 * o2 - i2 * s2, 0, l * o2 - i2 * a2, c2 * o2 + i2 * s2, r2 * o2 * o2 + n2, 0, 0, 0, 0, 1), this;
    }
    makeScale(t3, e2, n2) {
      return this.set(t3, 0, 0, 0, 0, e2, 0, 0, 0, 0, n2, 0, 0, 0, 0, 1), this;
    }
    makeShear(t3, e2, n2, i2, r2, s2) {
      return this.set(1, n2, r2, 0, t3, 1, s2, 0, e2, i2, 1, 0, 0, 0, 0, 1), this;
    }
    compose(t3, e2, n2) {
      const i2 = this.elements, r2 = e2._x, s2 = e2._y, a2 = e2._z, o2 = e2._w, l = r2 + r2, c2 = s2 + s2, h2 = a2 + a2, u3 = r2 * l, d2 = r2 * c2, p3 = r2 * h2, m2 = s2 * c2, f = s2 * h2, g3 = a2 * h2, v2 = o2 * l, _2 = o2 * c2, x2 = o2 * h2, y3 = n2.x, M3 = n2.y, S4 = n2.z;
      return i2[0] = (1 - (m2 + g3)) * y3, i2[1] = (d2 + x2) * y3, i2[2] = (p3 - _2) * y3, i2[3] = 0, i2[4] = (d2 - x2) * M3, i2[5] = (1 - (u3 + g3)) * M3, i2[6] = (f + v2) * M3, i2[7] = 0, i2[8] = (p3 + _2) * S4, i2[9] = (f - v2) * S4, i2[10] = (1 - (u3 + m2)) * S4, i2[11] = 0, i2[12] = t3.x, i2[13] = t3.y, i2[14] = t3.z, i2[15] = 1, this;
    }
    decompose(t3, e2, n2) {
      const i2 = this.elements;
      let r2 = ar.set(i2[0], i2[1], i2[2]).length();
      const s2 = ar.set(i2[4], i2[5], i2[6]).length(), a2 = ar.set(i2[8], i2[9], i2[10]).length();
      this.determinant() < 0 && (r2 = -r2), t3.x = i2[12], t3.y = i2[13], t3.z = i2[14], or.copy(this);
      const o2 = 1 / r2, l = 1 / s2, c2 = 1 / a2;
      return or.elements[0] *= o2, or.elements[1] *= o2, or.elements[2] *= o2, or.elements[4] *= l, or.elements[5] *= l, or.elements[6] *= l, or.elements[8] *= c2, or.elements[9] *= c2, or.elements[10] *= c2, e2.setFromRotationMatrix(or), n2.x = r2, n2.y = s2, n2.z = a2, this;
    }
    makePerspective(t3, e2, n2, i2, r2, s2, a2 = 2e3) {
      const o2 = this.elements, l = 2 * r2 / (e2 - t3), c2 = 2 * r2 / (n2 - i2), h2 = (e2 + t3) / (e2 - t3), u3 = (n2 + i2) / (n2 - i2);
      let d2, p3;
      if (a2 === On) d2 = -(s2 + r2) / (s2 - r2), p3 = -2 * s2 * r2 / (s2 - r2);
      else {
        if (a2 !== Fn) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a2);
        d2 = -s2 / (s2 - r2), p3 = -s2 * r2 / (s2 - r2);
      }
      return o2[0] = l, o2[4] = 0, o2[8] = h2, o2[12] = 0, o2[1] = 0, o2[5] = c2, o2[9] = u3, o2[13] = 0, o2[2] = 0, o2[6] = 0, o2[10] = d2, o2[14] = p3, o2[3] = 0, o2[7] = 0, o2[11] = -1, o2[15] = 0, this;
    }
    makeOrthographic(t3, e2, n2, i2, r2, s2, a2 = 2e3) {
      const o2 = this.elements, l = 1 / (e2 - t3), c2 = 1 / (n2 - i2), h2 = 1 / (s2 - r2), u3 = (e2 + t3) * l, d2 = (n2 + i2) * c2;
      let p3, m2;
      if (a2 === On) p3 = (s2 + r2) * h2, m2 = -2 * h2;
      else {
        if (a2 !== Fn) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a2);
        p3 = r2 * h2, m2 = -1 * h2;
      }
      return o2[0] = 2 * l, o2[4] = 0, o2[8] = 0, o2[12] = -u3, o2[1] = 0, o2[5] = 2 * c2, o2[9] = 0, o2[13] = -d2, o2[2] = 0, o2[6] = 0, o2[10] = m2, o2[14] = -p3, o2[3] = 0, o2[7] = 0, o2[11] = 0, o2[15] = 1, this;
    }
    equals(t3) {
      const e2 = this.elements, n2 = t3.elements;
      for (let t4 = 0; t4 < 16; t4++) if (e2[t4] !== n2[t4]) return false;
      return true;
    }
    fromArray(t3, e2 = 0) {
      for (let n2 = 0; n2 < 16; n2++) this.elements[n2] = t3[n2 + e2];
      return this;
    }
    toArray(t3 = [], e2 = 0) {
      const n2 = this.elements;
      return t3[e2] = n2[0], t3[e2 + 1] = n2[1], t3[e2 + 2] = n2[2], t3[e2 + 3] = n2[3], t3[e2 + 4] = n2[4], t3[e2 + 5] = n2[5], t3[e2 + 6] = n2[6], t3[e2 + 7] = n2[7], t3[e2 + 8] = n2[8], t3[e2 + 9] = n2[9], t3[e2 + 10] = n2[10], t3[e2 + 11] = n2[11], t3[e2 + 12] = n2[12], t3[e2 + 13] = n2[13], t3[e2 + 14] = n2[14], t3[e2 + 15] = n2[15], t3;
    }
  };
  var ar = new Ci();
  var or = new sr();
  var lr = new Ci(0, 0, 0);
  var cr = new Ci(1, 1, 1);
  var hr = new Ci();
  var ur = new Ci();
  var dr = new Ci();
  var pr = new sr();
  var mr = new Ri();
  var fr = class _fr {
    constructor(t3 = 0, e2 = 0, n2 = 0, i2 = _fr.DEFAULT_ORDER) {
      this.isEuler = true, this._x = t3, this._y = e2, this._z = n2, this._order = i2;
    }
    get x() {
      return this._x;
    }
    set x(t3) {
      this._x = t3, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t3) {
      this._y = t3, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t3) {
      this._z = t3, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(t3) {
      this._order = t3, this._onChangeCallback();
    }
    set(t3, e2, n2, i2 = this._order) {
      return this._x = t3, this._y = e2, this._z = n2, this._order = i2, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t3) {
      return this._x = t3._x, this._y = t3._y, this._z = t3._z, this._order = t3._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(t3, e2 = this._order, n2 = true) {
      const i2 = t3.elements, r2 = i2[0], s2 = i2[4], a2 = i2[8], o2 = i2[1], l = i2[5], c2 = i2[9], h2 = i2[2], u3 = i2[6], d2 = i2[10];
      switch (e2) {
        case "XYZ":
          this._y = Math.asin(Wn(a2, -1, 1)), Math.abs(a2) < 0.9999999 ? (this._x = Math.atan2(-c2, d2), this._z = Math.atan2(-s2, r2)) : (this._x = Math.atan2(u3, l), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-Wn(c2, -1, 1)), Math.abs(c2) < 0.9999999 ? (this._y = Math.atan2(a2, d2), this._z = Math.atan2(o2, l)) : (this._y = Math.atan2(-h2, r2), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(Wn(u3, -1, 1)), Math.abs(u3) < 0.9999999 ? (this._y = Math.atan2(-h2, d2), this._z = Math.atan2(-s2, l)) : (this._y = 0, this._z = Math.atan2(o2, r2));
          break;
        case "ZYX":
          this._y = Math.asin(-Wn(h2, -1, 1)), Math.abs(h2) < 0.9999999 ? (this._x = Math.atan2(u3, d2), this._z = Math.atan2(o2, r2)) : (this._x = 0, this._z = Math.atan2(-s2, l));
          break;
        case "YZX":
          this._z = Math.asin(Wn(o2, -1, 1)), Math.abs(o2) < 0.9999999 ? (this._x = Math.atan2(-c2, l), this._y = Math.atan2(-h2, r2)) : (this._x = 0, this._y = Math.atan2(a2, d2));
          break;
        case "XZY":
          this._z = Math.asin(-Wn(s2, -1, 1)), Math.abs(s2) < 0.9999999 ? (this._x = Math.atan2(u3, l), this._y = Math.atan2(a2, r2)) : (this._x = Math.atan2(-c2, d2), this._y = 0);
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e2);
      }
      return this._order = e2, true === n2 && this._onChangeCallback(), this;
    }
    setFromQuaternion(t3, e2, n2) {
      return pr.makeRotationFromQuaternion(t3), this.setFromRotationMatrix(pr, e2, n2);
    }
    setFromVector3(t3, e2 = this._order) {
      return this.set(t3.x, t3.y, t3.z, e2);
    }
    reorder(t3) {
      return mr.setFromEuler(this), this.setFromQuaternion(mr, t3);
    }
    equals(t3) {
      return t3._x === this._x && t3._y === this._y && t3._z === this._z && t3._order === this._order;
    }
    fromArray(t3) {
      return this._x = t3[0], this._y = t3[1], this._z = t3[2], void 0 !== t3[3] && (this._order = t3[3]), this._onChangeCallback(), this;
    }
    toArray(t3 = [], e2 = 0) {
      return t3[e2] = this._x, t3[e2 + 1] = this._y, t3[e2 + 2] = this._z, t3[e2 + 3] = this._order, t3;
    }
    _onChange(t3) {
      return this._onChangeCallback = t3, this;
    }
    _onChangeCallback() {
    }
    *[Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
  fr.DEFAULT_ORDER = "XYZ";
  var gr = class {
    constructor() {
      this.mask = 1;
    }
    set(t3) {
      this.mask = 1 << t3 >>> 0;
    }
    enable(t3) {
      this.mask |= 1 << t3;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t3) {
      this.mask ^= 1 << t3;
    }
    disable(t3) {
      this.mask &= ~(1 << t3);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t3) {
      return !!(this.mask & t3.mask);
    }
    isEnabled(t3) {
      return !!(this.mask & 1 << t3);
    }
  };
  var vr = 0;
  var _r = new Ci();
  var xr = new Ri();
  var yr = new sr();
  var Mr = new Ci();
  var Sr = new Ci();
  var br = new Ci();
  var Tr = new Ri();
  var wr = new Ci(1, 0, 0);
  var Er = new Ci(0, 1, 0);
  var Ar = new Ci(0, 0, 1);
  var Rr = { type: "added" };
  var Cr = { type: "removed" };
  var Ir = { type: "childadded", child: null };
  var Pr = { type: "childremoved", child: null };
  var Lr = class _Lr extends Bn {
    constructor() {
      super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: vr++ }), this.uuid = Gn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _Lr.DEFAULT_UP.clone();
      const t3 = new Ci(), e2 = new fr(), n2 = new Ri(), i2 = new Ci(1, 1, 1);
      e2._onChange(function() {
        n2.setFromEuler(e2, false);
      }), n2._onChange(function() {
        e2.setFromQuaternion(n2, void 0, false);
      }), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t3 }, rotation: { configurable: true, enumerable: true, value: e2 }, quaternion: { configurable: true, enumerable: true, value: n2 }, scale: { configurable: true, enumerable: true, value: i2 }, modelViewMatrix: { value: new sr() }, normalMatrix: { value: new Kn() } }), this.matrix = new sr(), this.matrixWorld = new sr(), this.matrixAutoUpdate = _Lr.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _Lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new gr(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
    }
    onBeforeShadow() {
    }
    onAfterShadow() {
    }
    onBeforeRender() {
    }
    onAfterRender() {
    }
    applyMatrix4(t3) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t3), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(t3) {
      return this.quaternion.premultiply(t3), this;
    }
    setRotationFromAxisAngle(t3, e2) {
      this.quaternion.setFromAxisAngle(t3, e2);
    }
    setRotationFromEuler(t3) {
      this.quaternion.setFromEuler(t3, true);
    }
    setRotationFromMatrix(t3) {
      this.quaternion.setFromRotationMatrix(t3);
    }
    setRotationFromQuaternion(t3) {
      this.quaternion.copy(t3);
    }
    rotateOnAxis(t3, e2) {
      return xr.setFromAxisAngle(t3, e2), this.quaternion.multiply(xr), this;
    }
    rotateOnWorldAxis(t3, e2) {
      return xr.setFromAxisAngle(t3, e2), this.quaternion.premultiply(xr), this;
    }
    rotateX(t3) {
      return this.rotateOnAxis(wr, t3);
    }
    rotateY(t3) {
      return this.rotateOnAxis(Er, t3);
    }
    rotateZ(t3) {
      return this.rotateOnAxis(Ar, t3);
    }
    translateOnAxis(t3, e2) {
      return _r.copy(t3).applyQuaternion(this.quaternion), this.position.add(_r.multiplyScalar(e2)), this;
    }
    translateX(t3) {
      return this.translateOnAxis(wr, t3);
    }
    translateY(t3) {
      return this.translateOnAxis(Er, t3);
    }
    translateZ(t3) {
      return this.translateOnAxis(Ar, t3);
    }
    localToWorld(t3) {
      return this.updateWorldMatrix(true, false), t3.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(t3) {
      return this.updateWorldMatrix(true, false), t3.applyMatrix4(yr.copy(this.matrixWorld).invert());
    }
    lookAt(t3, e2, n2) {
      t3.isVector3 ? Mr.copy(t3) : Mr.set(t3, e2, n2);
      const i2 = this.parent;
      this.updateWorldMatrix(true, false), Sr.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? yr.lookAt(Sr, Mr, this.up) : yr.lookAt(Mr, Sr, this.up), this.quaternion.setFromRotationMatrix(yr), i2 && (yr.extractRotation(i2.matrixWorld), xr.setFromRotationMatrix(yr), this.quaternion.premultiply(xr.invert()));
    }
    add(t3) {
      if (arguments.length > 1) {
        for (let t4 = 0; t4 < arguments.length; t4++) this.add(arguments[t4]);
        return this;
      }
      return t3 === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t3), this) : (t3 && t3.isObject3D ? (t3.removeFromParent(), t3.parent = this, this.children.push(t3), t3.dispatchEvent(Rr), Ir.child = t3, this.dispatchEvent(Ir), Ir.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t3), this);
    }
    remove(t3) {
      if (arguments.length > 1) {
        for (let t4 = 0; t4 < arguments.length; t4++) this.remove(arguments[t4]);
        return this;
      }
      const e2 = this.children.indexOf(t3);
      return -1 !== e2 && (t3.parent = null, this.children.splice(e2, 1), t3.dispatchEvent(Cr), Pr.child = t3, this.dispatchEvent(Pr), Pr.child = null), this;
    }
    removeFromParent() {
      const t3 = this.parent;
      return null !== t3 && t3.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t3) {
      return this.updateWorldMatrix(true, false), yr.copy(this.matrixWorld).invert(), null !== t3.parent && (t3.parent.updateWorldMatrix(true, false), yr.multiply(t3.parent.matrixWorld)), t3.applyMatrix4(yr), t3.removeFromParent(), t3.parent = this, this.children.push(t3), t3.updateWorldMatrix(false, true), t3.dispatchEvent(Rr), Ir.child = t3, this.dispatchEvent(Ir), Ir.child = null, this;
    }
    getObjectById(t3) {
      return this.getObjectByProperty("id", t3);
    }
    getObjectByName(t3) {
      return this.getObjectByProperty("name", t3);
    }
    getObjectByProperty(t3, e2) {
      if (this[t3] === e2) return this;
      for (let n2 = 0, i2 = this.children.length; n2 < i2; n2++) {
        const i3 = this.children[n2].getObjectByProperty(t3, e2);
        if (void 0 !== i3) return i3;
      }
    }
    getObjectsByProperty(t3, e2, n2 = []) {
      this[t3] === e2 && n2.push(this);
      const i2 = this.children;
      for (let r2 = 0, s2 = i2.length; r2 < s2; r2++) i2[r2].getObjectsByProperty(t3, e2, n2);
      return n2;
    }
    getWorldPosition(t3) {
      return this.updateWorldMatrix(true, false), t3.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(t3) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Sr, t3, br), t3;
    }
    getWorldScale(t3) {
      return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Sr, Tr, t3), t3;
    }
    getWorldDirection(t3) {
      this.updateWorldMatrix(true, false);
      const e2 = this.matrixWorld.elements;
      return t3.set(e2[8], e2[9], e2[10]).normalize();
    }
    raycast() {
    }
    traverse(t3) {
      t3(this);
      const e2 = this.children;
      for (let n2 = 0, i2 = e2.length; n2 < i2; n2++) e2[n2].traverse(t3);
    }
    traverseVisible(t3) {
      if (false === this.visible) return;
      t3(this);
      const e2 = this.children;
      for (let n2 = 0, i2 = e2.length; n2 < i2; n2++) e2[n2].traverseVisible(t3);
    }
    traverseAncestors(t3) {
      const e2 = this.parent;
      null !== e2 && (t3(e2), e2.traverseAncestors(t3));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
    }
    updateMatrixWorld(t3) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t3) && (true === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, t3 = true);
      const e2 = this.children;
      for (let n2 = 0, i2 = e2.length; n2 < i2; n2++) {
        e2[n2].updateMatrixWorld(t3);
      }
    }
    updateWorldMatrix(t3, e2) {
      const n2 = this.parent;
      if (true === t3 && null !== n2 && n2.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), true === this.matrixWorldAutoUpdate && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), true === e2) {
        const t4 = this.children;
        for (let e3 = 0, n3 = t4.length; e3 < n3; e3++) {
          t4[e3].updateWorldMatrix(false, true);
        }
      }
    }
    toJSON(t3) {
      const e2 = void 0 === t3 || "string" == typeof t3, n2 = {};
      e2 && (t3 = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n2.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
      const i2 = {};
      function r2(e3, n3) {
        return void 0 === e3[n3.uuid] && (e3[n3.uuid] = n3.toJSON(t3)), n3.uuid;
      }
      if (i2.uuid = this.uuid, i2.type = this.type, "" !== this.name && (i2.name = this.name), true === this.castShadow && (i2.castShadow = true), true === this.receiveShadow && (i2.receiveShadow = true), false === this.visible && (i2.visible = false), false === this.frustumCulled && (i2.frustumCulled = false), 0 !== this.renderOrder && (i2.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i2.userData = this.userData), i2.layers = this.layers.mask, i2.matrix = this.matrix.toArray(), i2.up = this.up.toArray(), false === this.matrixAutoUpdate && (i2.matrixAutoUpdate = false), this.isInstancedMesh && (i2.type = "InstancedMesh", i2.count = this.count, i2.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (i2.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i2.type = "BatchedMesh", i2.perObjectFrustumCulled = this.perObjectFrustumCulled, i2.sortObjects = this.sortObjects, i2.drawRanges = this._drawRanges, i2.reservedRanges = this._reservedRanges, i2.visibility = this._visibility, i2.active = this._active, i2.bounds = this._bounds.map((t4) => ({ boxInitialized: t4.boxInitialized, boxMin: t4.box.min.toArray(), boxMax: t4.box.max.toArray(), sphereInitialized: t4.sphereInitialized, sphereRadius: t4.sphere.radius, sphereCenter: t4.sphere.center.toArray() })), i2.maxInstanceCount = this._maxInstanceCount, i2.maxVertexCount = this._maxVertexCount, i2.maxIndexCount = this._maxIndexCount, i2.geometryInitialized = this._geometryInitialized, i2.geometryCount = this._geometryCount, i2.matricesTexture = this._matricesTexture.toJSON(t3), null !== this._colorsTexture && (i2.colorsTexture = this._colorsTexture.toJSON(t3)), null !== this.boundingSphere && (i2.boundingSphere = { center: i2.boundingSphere.center.toArray(), radius: i2.boundingSphere.radius }), null !== this.boundingBox && (i2.boundingBox = { min: i2.boundingBox.min.toArray(), max: i2.boundingBox.max.toArray() })), this.isScene) this.background && (this.background.isColor ? i2.background = this.background.toJSON() : this.background.isTexture && (i2.background = this.background.toJSON(t3).uuid)), this.environment && this.environment.isTexture && true !== this.environment.isRenderTargetTexture && (i2.environment = this.environment.toJSON(t3).uuid);
      else if (this.isMesh || this.isLine || this.isPoints) {
        i2.geometry = r2(t3.geometries, this.geometry);
        const e3 = this.geometry.parameters;
        if (void 0 !== e3 && void 0 !== e3.shapes) {
          const n3 = e3.shapes;
          if (Array.isArray(n3)) for (let e4 = 0, i3 = n3.length; e4 < i3; e4++) {
            const i4 = n3[e4];
            r2(t3.shapes, i4);
          }
          else r2(t3.shapes, n3);
        }
      }
      if (this.isSkinnedMesh && (i2.bindMode = this.bindMode, i2.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (r2(t3.skeletons, this.skeleton), i2.skeleton = this.skeleton.uuid)), void 0 !== this.material) if (Array.isArray(this.material)) {
        const e3 = [];
        for (let n3 = 0, i3 = this.material.length; n3 < i3; n3++) e3.push(r2(t3.materials, this.material[n3]));
        i2.material = e3;
      } else i2.material = r2(t3.materials, this.material);
      if (this.children.length > 0) {
        i2.children = [];
        for (let e3 = 0; e3 < this.children.length; e3++) i2.children.push(this.children[e3].toJSON(t3).object);
      }
      if (this.animations.length > 0) {
        i2.animations = [];
        for (let e3 = 0; e3 < this.animations.length; e3++) {
          const n3 = this.animations[e3];
          i2.animations.push(r2(t3.animations, n3));
        }
      }
      if (e2) {
        const e3 = s2(t3.geometries), i3 = s2(t3.materials), r3 = s2(t3.textures), a2 = s2(t3.images), o2 = s2(t3.shapes), l = s2(t3.skeletons), c2 = s2(t3.animations), h2 = s2(t3.nodes);
        e3.length > 0 && (n2.geometries = e3), i3.length > 0 && (n2.materials = i3), r3.length > 0 && (n2.textures = r3), a2.length > 0 && (n2.images = a2), o2.length > 0 && (n2.shapes = o2), l.length > 0 && (n2.skeletons = l), c2.length > 0 && (n2.animations = c2), h2.length > 0 && (n2.nodes = h2);
      }
      return n2.object = i2, n2;
      function s2(t4) {
        const e3 = [];
        for (const n3 in t4) {
          const i3 = t4[n3];
          delete i3.metadata, e3.push(i3);
        }
        return e3;
      }
    }
    clone(t3) {
      return new this.constructor().copy(this, t3);
    }
    copy(t3, e2 = true) {
      if (this.name = t3.name, this.up.copy(t3.up), this.position.copy(t3.position), this.rotation.order = t3.rotation.order, this.quaternion.copy(t3.quaternion), this.scale.copy(t3.scale), this.matrix.copy(t3.matrix), this.matrixWorld.copy(t3.matrixWorld), this.matrixAutoUpdate = t3.matrixAutoUpdate, this.matrixWorldAutoUpdate = t3.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t3.matrixWorldNeedsUpdate, this.layers.mask = t3.layers.mask, this.visible = t3.visible, this.castShadow = t3.castShadow, this.receiveShadow = t3.receiveShadow, this.frustumCulled = t3.frustumCulled, this.renderOrder = t3.renderOrder, this.animations = t3.animations.slice(), this.userData = JSON.parse(JSON.stringify(t3.userData)), true === e2) for (let e3 = 0; e3 < t3.children.length; e3++) {
        const n2 = t3.children[e3];
        this.add(n2.clone());
      }
      return this;
    }
  };
  Lr.DEFAULT_UP = new Ci(0, 1, 0), Lr.DEFAULT_MATRIX_AUTO_UPDATE = true, Lr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
  var Ur = new Ci();
  var Dr = new Ci();
  var Nr = new Ci();
  var Or = new Ci();
  var Fr = new Ci();
  var Br = new Ci();
  var zr = new Ci();
  var kr = new Ci();
  var Vr = new Ci();
  var Hr = new Ci();
  var Gr = new Mi();
  var Wr = new Mi();
  var Xr = new Mi();
  var jr = class _jr {
    constructor(t3 = new Ci(), e2 = new Ci(), n2 = new Ci()) {
      this.a = t3, this.b = e2, this.c = n2;
    }
    static getNormal(t3, e2, n2, i2) {
      i2.subVectors(n2, e2), Ur.subVectors(t3, e2), i2.cross(Ur);
      const r2 = i2.lengthSq();
      return r2 > 0 ? i2.multiplyScalar(1 / Math.sqrt(r2)) : i2.set(0, 0, 0);
    }
    static getBarycoord(t3, e2, n2, i2, r2) {
      Ur.subVectors(i2, e2), Dr.subVectors(n2, e2), Nr.subVectors(t3, e2);
      const s2 = Ur.dot(Ur), a2 = Ur.dot(Dr), o2 = Ur.dot(Nr), l = Dr.dot(Dr), c2 = Dr.dot(Nr), h2 = s2 * l - a2 * a2;
      if (0 === h2) return r2.set(0, 0, 0), null;
      const u3 = 1 / h2, d2 = (l * o2 - a2 * c2) * u3, p3 = (s2 * c2 - a2 * o2) * u3;
      return r2.set(1 - d2 - p3, p3, d2);
    }
    static containsPoint(t3, e2, n2, i2) {
      return null !== this.getBarycoord(t3, e2, n2, i2, Or) && (Or.x >= 0 && Or.y >= 0 && Or.x + Or.y <= 1);
    }
    static getInterpolation(t3, e2, n2, i2, r2, s2, a2, o2) {
      return null === this.getBarycoord(t3, e2, n2, i2, Or) ? (o2.x = 0, o2.y = 0, "z" in o2 && (o2.z = 0), "w" in o2 && (o2.w = 0), null) : (o2.setScalar(0), o2.addScaledVector(r2, Or.x), o2.addScaledVector(s2, Or.y), o2.addScaledVector(a2, Or.z), o2);
    }
    static getInterpolatedAttribute(t3, e2, n2, i2, r2, s2) {
      return Gr.setScalar(0), Wr.setScalar(0), Xr.setScalar(0), Gr.fromBufferAttribute(t3, e2), Wr.fromBufferAttribute(t3, n2), Xr.fromBufferAttribute(t3, i2), s2.setScalar(0), s2.addScaledVector(Gr, r2.x), s2.addScaledVector(Wr, r2.y), s2.addScaledVector(Xr, r2.z), s2;
    }
    static isFrontFacing(t3, e2, n2, i2) {
      return Ur.subVectors(n2, e2), Dr.subVectors(t3, e2), Ur.cross(Dr).dot(i2) < 0;
    }
    set(t3, e2, n2) {
      return this.a.copy(t3), this.b.copy(e2), this.c.copy(n2), this;
    }
    setFromPointsAndIndices(t3, e2, n2, i2) {
      return this.a.copy(t3[e2]), this.b.copy(t3[n2]), this.c.copy(t3[i2]), this;
    }
    setFromAttributeAndIndices(t3, e2, n2, i2) {
      return this.a.fromBufferAttribute(t3, e2), this.b.fromBufferAttribute(t3, n2), this.c.fromBufferAttribute(t3, i2), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      return this.a.copy(t3.a), this.b.copy(t3.b), this.c.copy(t3.c), this;
    }
    getArea() {
      return Ur.subVectors(this.c, this.b), Dr.subVectors(this.a, this.b), 0.5 * Ur.cross(Dr).length();
    }
    getMidpoint(t3) {
      return t3.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(t3) {
      return _jr.getNormal(this.a, this.b, this.c, t3);
    }
    getPlane(t3) {
      return t3.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t3, e2) {
      return _jr.getBarycoord(t3, this.a, this.b, this.c, e2);
    }
    getInterpolation(t3, e2, n2, i2, r2) {
      return _jr.getInterpolation(t3, this.a, this.b, this.c, e2, n2, i2, r2);
    }
    containsPoint(t3) {
      return _jr.containsPoint(t3, this.a, this.b, this.c);
    }
    isFrontFacing(t3) {
      return _jr.isFrontFacing(this.a, this.b, this.c, t3);
    }
    intersectsBox(t3) {
      return t3.intersectsTriangle(this);
    }
    closestPointToPoint(t3, e2) {
      const n2 = this.a, i2 = this.b, r2 = this.c;
      let s2, a2;
      Fr.subVectors(i2, n2), Br.subVectors(r2, n2), kr.subVectors(t3, n2);
      const o2 = Fr.dot(kr), l = Br.dot(kr);
      if (o2 <= 0 && l <= 0) return e2.copy(n2);
      Vr.subVectors(t3, i2);
      const c2 = Fr.dot(Vr), h2 = Br.dot(Vr);
      if (c2 >= 0 && h2 <= c2) return e2.copy(i2);
      const u3 = o2 * h2 - c2 * l;
      if (u3 <= 0 && o2 >= 0 && c2 <= 0) return s2 = o2 / (o2 - c2), e2.copy(n2).addScaledVector(Fr, s2);
      Hr.subVectors(t3, r2);
      const d2 = Fr.dot(Hr), p3 = Br.dot(Hr);
      if (p3 >= 0 && d2 <= p3) return e2.copy(r2);
      const m2 = d2 * l - o2 * p3;
      if (m2 <= 0 && l >= 0 && p3 <= 0) return a2 = l / (l - p3), e2.copy(n2).addScaledVector(Br, a2);
      const f = c2 * p3 - d2 * h2;
      if (f <= 0 && h2 - c2 >= 0 && d2 - p3 >= 0) return zr.subVectors(r2, i2), a2 = (h2 - c2) / (h2 - c2 + (d2 - p3)), e2.copy(i2).addScaledVector(zr, a2);
      const g3 = 1 / (f + m2 + u3);
      return s2 = m2 * g3, a2 = u3 * g3, e2.copy(n2).addScaledVector(Fr, s2).addScaledVector(Br, a2);
    }
    equals(t3) {
      return t3.a.equals(this.a) && t3.b.equals(this.b) && t3.c.equals(this.c);
    }
  };
  var qr = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
  var Yr = { h: 0, s: 0, l: 0 };
  var Zr = { h: 0, s: 0, l: 0 };
  function Jr(t3, e2, n2) {
    return n2 < 0 && (n2 += 1), n2 > 1 && (n2 -= 1), n2 < 1 / 6 ? t3 + 6 * (e2 - t3) * n2 : n2 < 0.5 ? e2 : n2 < 2 / 3 ? t3 + 6 * (e2 - t3) * (2 / 3 - n2) : t3;
  }
  var Kr = class {
    constructor(t3, e2, n2) {
      return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t3, e2, n2);
    }
    set(t3, e2, n2) {
      if (void 0 === e2 && void 0 === n2) {
        const e3 = t3;
        e3 && e3.isColor ? this.copy(e3) : "number" == typeof e3 ? this.setHex(e3) : "string" == typeof e3 && this.setStyle(e3);
      } else this.setRGB(t3, e2, n2);
      return this;
    }
    setScalar(t3) {
      return this.r = t3, this.g = t3, this.b = t3, this;
    }
    setHex(t3, e2 = Je) {
      return t3 = Math.floor(t3), this.r = (t3 >> 16 & 255) / 255, this.g = (t3 >> 8 & 255) / 255, this.b = (255 & t3) / 255, ai.toWorkingColorSpace(this, e2), this;
    }
    setRGB(t3, e2, n2, i2 = ai.workingColorSpace) {
      return this.r = t3, this.g = e2, this.b = n2, ai.toWorkingColorSpace(this, i2), this;
    }
    setHSL(t3, e2, n2, i2 = ai.workingColorSpace) {
      if (t3 = Xn(t3, 1), e2 = Wn(e2, 0, 1), n2 = Wn(n2, 0, 1), 0 === e2) this.r = this.g = this.b = n2;
      else {
        const i3 = n2 <= 0.5 ? n2 * (1 + e2) : n2 + e2 - n2 * e2, r2 = 2 * n2 - i3;
        this.r = Jr(r2, i3, t3 + 1 / 3), this.g = Jr(r2, i3, t3), this.b = Jr(r2, i3, t3 - 1 / 3);
      }
      return ai.toWorkingColorSpace(this, i2), this;
    }
    setStyle(t3, e2 = Je) {
      function n2(e3) {
        void 0 !== e3 && parseFloat(e3) < 1 && console.warn("THREE.Color: Alpha component of " + t3 + " will be ignored.");
      }
      let i2;
      if (i2 = /^(\w+)\(([^\)]*)\)/.exec(t3)) {
        let r2;
        const s2 = i2[1], a2 = i2[2];
        switch (s2) {
          case "rgb":
          case "rgba":
            if (r2 = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a2)) return n2(r2[4]), this.setRGB(Math.min(255, parseInt(r2[1], 10)) / 255, Math.min(255, parseInt(r2[2], 10)) / 255, Math.min(255, parseInt(r2[3], 10)) / 255, e2);
            if (r2 = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a2)) return n2(r2[4]), this.setRGB(Math.min(100, parseInt(r2[1], 10)) / 100, Math.min(100, parseInt(r2[2], 10)) / 100, Math.min(100, parseInt(r2[3], 10)) / 100, e2);
            break;
          case "hsl":
          case "hsla":
            if (r2 = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a2)) return n2(r2[4]), this.setHSL(parseFloat(r2[1]) / 360, parseFloat(r2[2]) / 100, parseFloat(r2[3]) / 100, e2);
            break;
          default:
            console.warn("THREE.Color: Unknown color model " + t3);
        }
      } else if (i2 = /^\#([A-Fa-f\d]+)$/.exec(t3)) {
        const n3 = i2[1], r2 = n3.length;
        if (3 === r2) return this.setRGB(parseInt(n3.charAt(0), 16) / 15, parseInt(n3.charAt(1), 16) / 15, parseInt(n3.charAt(2), 16) / 15, e2);
        if (6 === r2) return this.setHex(parseInt(n3, 16), e2);
        console.warn("THREE.Color: Invalid hex color " + t3);
      } else if (t3 && t3.length > 0) return this.setColorName(t3, e2);
      return this;
    }
    setColorName(t3, e2 = Je) {
      const n2 = qr[t3.toLowerCase()];
      return void 0 !== n2 ? this.setHex(n2, e2) : console.warn("THREE.Color: Unknown color " + t3), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t3) {
      return this.r = t3.r, this.g = t3.g, this.b = t3.b, this;
    }
    copySRGBToLinear(t3) {
      return this.r = oi(t3.r), this.g = oi(t3.g), this.b = oi(t3.b), this;
    }
    copyLinearToSRGB(t3) {
      return this.r = li(t3.r), this.g = li(t3.g), this.b = li(t3.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(t3 = Je) {
      return ai.fromWorkingColorSpace($r.copy(this), t3), 65536 * Math.round(Wn(255 * $r.r, 0, 255)) + 256 * Math.round(Wn(255 * $r.g, 0, 255)) + Math.round(Wn(255 * $r.b, 0, 255));
    }
    getHexString(t3 = Je) {
      return ("000000" + this.getHex(t3).toString(16)).slice(-6);
    }
    getHSL(t3, e2 = ai.workingColorSpace) {
      ai.fromWorkingColorSpace($r.copy(this), e2);
      const n2 = $r.r, i2 = $r.g, r2 = $r.b, s2 = Math.max(n2, i2, r2), a2 = Math.min(n2, i2, r2);
      let o2, l;
      const c2 = (a2 + s2) / 2;
      if (a2 === s2) o2 = 0, l = 0;
      else {
        const t4 = s2 - a2;
        switch (l = c2 <= 0.5 ? t4 / (s2 + a2) : t4 / (2 - s2 - a2), s2) {
          case n2:
            o2 = (i2 - r2) / t4 + (i2 < r2 ? 6 : 0);
            break;
          case i2:
            o2 = (r2 - n2) / t4 + 2;
            break;
          case r2:
            o2 = (n2 - i2) / t4 + 4;
        }
        o2 /= 6;
      }
      return t3.h = o2, t3.s = l, t3.l = c2, t3;
    }
    getRGB(t3, e2 = ai.workingColorSpace) {
      return ai.fromWorkingColorSpace($r.copy(this), e2), t3.r = $r.r, t3.g = $r.g, t3.b = $r.b, t3;
    }
    getStyle(t3 = Je) {
      ai.fromWorkingColorSpace($r.copy(this), t3);
      const e2 = $r.r, n2 = $r.g, i2 = $r.b;
      return t3 !== Je ? `color(${t3} ${e2.toFixed(3)} ${n2.toFixed(3)} ${i2.toFixed(3)})` : `rgb(${Math.round(255 * e2)},${Math.round(255 * n2)},${Math.round(255 * i2)})`;
    }
    offsetHSL(t3, e2, n2) {
      return this.getHSL(Yr), this.setHSL(Yr.h + t3, Yr.s + e2, Yr.l + n2);
    }
    add(t3) {
      return this.r += t3.r, this.g += t3.g, this.b += t3.b, this;
    }
    addColors(t3, e2) {
      return this.r = t3.r + e2.r, this.g = t3.g + e2.g, this.b = t3.b + e2.b, this;
    }
    addScalar(t3) {
      return this.r += t3, this.g += t3, this.b += t3, this;
    }
    sub(t3) {
      return this.r = Math.max(0, this.r - t3.r), this.g = Math.max(0, this.g - t3.g), this.b = Math.max(0, this.b - t3.b), this;
    }
    multiply(t3) {
      return this.r *= t3.r, this.g *= t3.g, this.b *= t3.b, this;
    }
    multiplyScalar(t3) {
      return this.r *= t3, this.g *= t3, this.b *= t3, this;
    }
    lerp(t3, e2) {
      return this.r += (t3.r - this.r) * e2, this.g += (t3.g - this.g) * e2, this.b += (t3.b - this.b) * e2, this;
    }
    lerpColors(t3, e2, n2) {
      return this.r = t3.r + (e2.r - t3.r) * n2, this.g = t3.g + (e2.g - t3.g) * n2, this.b = t3.b + (e2.b - t3.b) * n2, this;
    }
    lerpHSL(t3, e2) {
      this.getHSL(Yr), t3.getHSL(Zr);
      const n2 = jn(Yr.h, Zr.h, e2), i2 = jn(Yr.s, Zr.s, e2), r2 = jn(Yr.l, Zr.l, e2);
      return this.setHSL(n2, i2, r2), this;
    }
    setFromVector3(t3) {
      return this.r = t3.x, this.g = t3.y, this.b = t3.z, this;
    }
    applyMatrix3(t3) {
      const e2 = this.r, n2 = this.g, i2 = this.b, r2 = t3.elements;
      return this.r = r2[0] * e2 + r2[3] * n2 + r2[6] * i2, this.g = r2[1] * e2 + r2[4] * n2 + r2[7] * i2, this.b = r2[2] * e2 + r2[5] * n2 + r2[8] * i2, this;
    }
    equals(t3) {
      return t3.r === this.r && t3.g === this.g && t3.b === this.b;
    }
    fromArray(t3, e2 = 0) {
      return this.r = t3[e2], this.g = t3[e2 + 1], this.b = t3[e2 + 2], this;
    }
    toArray(t3 = [], e2 = 0) {
      return t3[e2] = this.r, t3[e2 + 1] = this.g, t3[e2 + 2] = this.b, t3;
    }
    fromBufferAttribute(t3, e2) {
      return this.r = t3.getX(e2), this.g = t3.getY(e2), this.b = t3.getZ(e2), this;
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  };
  var $r = new Kr();
  Kr.NAMES = qr;
  var Qr = 0;
  var ts = class extends Bn {
    static get type() {
      return "Material";
    }
    get type() {
      return this.constructor.type;
    }
    set type(t3) {
    }
    constructor() {
      super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Qr++ }), this.uuid = Gn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = C, this.blendDst = I, this.blendEquation = y, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Kr(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = en, this.stencilZFail = en, this.stencilZPass = en, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t3) {
      this._alphaTest > 0 != t3 > 0 && this.version++, this._alphaTest = t3;
    }
    onBeforeRender() {
    }
    onBeforeCompile() {
    }
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t3) {
      if (void 0 !== t3) for (const e2 in t3) {
        const n2 = t3[e2];
        if (void 0 === n2) {
          console.warn(`THREE.Material: parameter '${e2}' has value of undefined.`);
          continue;
        }
        const i2 = this[e2];
        void 0 !== i2 ? i2 && i2.isColor ? i2.set(n2) : i2 && i2.isVector3 && n2 && n2.isVector3 ? i2.copy(n2) : this[e2] = n2 : console.warn(`THREE.Material: '${e2}' is not a property of THREE.${this.type}.`);
      }
    }
    toJSON(t3) {
      const e2 = void 0 === t3 || "string" == typeof t3;
      e2 && (t3 = { textures: {}, images: {} });
      const n2 = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
      function i2(t4) {
        const e3 = [];
        for (const n3 in t4) {
          const i3 = t4[n3];
          delete i3.metadata, e3.push(i3);
        }
        return e3;
      }
      if (n2.uuid = this.uuid, n2.type = this.type, "" !== this.name && (n2.name = this.name), this.color && this.color.isColor && (n2.color = this.color.getHex()), void 0 !== this.roughness && (n2.roughness = this.roughness), void 0 !== this.metalness && (n2.metalness = this.metalness), void 0 !== this.sheen && (n2.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n2.sheenColor = this.sheenColor.getHex()), void 0 !== this.sheenRoughness && (n2.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n2.emissive = this.emissive.getHex()), void 0 !== this.emissiveIntensity && 1 !== this.emissiveIntensity && (n2.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n2.specular = this.specular.getHex()), void 0 !== this.specularIntensity && (n2.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n2.specularColor = this.specularColor.getHex()), void 0 !== this.shininess && (n2.shininess = this.shininess), void 0 !== this.clearcoat && (n2.clearcoat = this.clearcoat), void 0 !== this.clearcoatRoughness && (n2.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n2.clearcoatMap = this.clearcoatMap.toJSON(t3).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n2.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t3).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n2.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t3).uuid, n2.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), void 0 !== this.dispersion && (n2.dispersion = this.dispersion), void 0 !== this.iridescence && (n2.iridescence = this.iridescence), void 0 !== this.iridescenceIOR && (n2.iridescenceIOR = this.iridescenceIOR), void 0 !== this.iridescenceThicknessRange && (n2.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n2.iridescenceMap = this.iridescenceMap.toJSON(t3).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n2.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t3).uuid), void 0 !== this.anisotropy && (n2.anisotropy = this.anisotropy), void 0 !== this.anisotropyRotation && (n2.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n2.anisotropyMap = this.anisotropyMap.toJSON(t3).uuid), this.map && this.map.isTexture && (n2.map = this.map.toJSON(t3).uuid), this.matcap && this.matcap.isTexture && (n2.matcap = this.matcap.toJSON(t3).uuid), this.alphaMap && this.alphaMap.isTexture && (n2.alphaMap = this.alphaMap.toJSON(t3).uuid), this.lightMap && this.lightMap.isTexture && (n2.lightMap = this.lightMap.toJSON(t3).uuid, n2.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n2.aoMap = this.aoMap.toJSON(t3).uuid, n2.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n2.bumpMap = this.bumpMap.toJSON(t3).uuid, n2.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n2.normalMap = this.normalMap.toJSON(t3).uuid, n2.normalMapType = this.normalMapType, n2.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n2.displacementMap = this.displacementMap.toJSON(t3).uuid, n2.displacementScale = this.displacementScale, n2.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n2.roughnessMap = this.roughnessMap.toJSON(t3).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n2.metalnessMap = this.metalnessMap.toJSON(t3).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n2.emissiveMap = this.emissiveMap.toJSON(t3).uuid), this.specularMap && this.specularMap.isTexture && (n2.specularMap = this.specularMap.toJSON(t3).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n2.specularIntensityMap = this.specularIntensityMap.toJSON(t3).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n2.specularColorMap = this.specularColorMap.toJSON(t3).uuid), this.envMap && this.envMap.isTexture && (n2.envMap = this.envMap.toJSON(t3).uuid, void 0 !== this.combine && (n2.combine = this.combine)), void 0 !== this.envMapRotation && (n2.envMapRotation = this.envMapRotation.toArray()), void 0 !== this.envMapIntensity && (n2.envMapIntensity = this.envMapIntensity), void 0 !== this.reflectivity && (n2.reflectivity = this.reflectivity), void 0 !== this.refractionRatio && (n2.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n2.gradientMap = this.gradientMap.toJSON(t3).uuid), void 0 !== this.transmission && (n2.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n2.transmissionMap = this.transmissionMap.toJSON(t3).uuid), void 0 !== this.thickness && (n2.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n2.thicknessMap = this.thicknessMap.toJSON(t3).uuid), void 0 !== this.attenuationDistance && this.attenuationDistance !== 1 / 0 && (n2.attenuationDistance = this.attenuationDistance), void 0 !== this.attenuationColor && (n2.attenuationColor = this.attenuationColor.getHex()), void 0 !== this.size && (n2.size = this.size), null !== this.shadowSide && (n2.shadowSide = this.shadowSide), void 0 !== this.sizeAttenuation && (n2.sizeAttenuation = this.sizeAttenuation), 1 !== this.blending && (n2.blending = this.blending), 0 !== this.side && (n2.side = this.side), true === this.vertexColors && (n2.vertexColors = true), this.opacity < 1 && (n2.opacity = this.opacity), true === this.transparent && (n2.transparent = true), this.blendSrc !== C && (n2.blendSrc = this.blendSrc), this.blendDst !== I && (n2.blendDst = this.blendDst), this.blendEquation !== y && (n2.blendEquation = this.blendEquation), null !== this.blendSrcAlpha && (n2.blendSrcAlpha = this.blendSrcAlpha), null !== this.blendDstAlpha && (n2.blendDstAlpha = this.blendDstAlpha), null !== this.blendEquationAlpha && (n2.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n2.blendColor = this.blendColor.getHex()), 0 !== this.blendAlpha && (n2.blendAlpha = this.blendAlpha), 3 !== this.depthFunc && (n2.depthFunc = this.depthFunc), false === this.depthTest && (n2.depthTest = this.depthTest), false === this.depthWrite && (n2.depthWrite = this.depthWrite), false === this.colorWrite && (n2.colorWrite = this.colorWrite), 255 !== this.stencilWriteMask && (n2.stencilWriteMask = this.stencilWriteMask), 519 !== this.stencilFunc && (n2.stencilFunc = this.stencilFunc), 0 !== this.stencilRef && (n2.stencilRef = this.stencilRef), 255 !== this.stencilFuncMask && (n2.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== en && (n2.stencilFail = this.stencilFail), this.stencilZFail !== en && (n2.stencilZFail = this.stencilZFail), this.stencilZPass !== en && (n2.stencilZPass = this.stencilZPass), true === this.stencilWrite && (n2.stencilWrite = this.stencilWrite), void 0 !== this.rotation && 0 !== this.rotation && (n2.rotation = this.rotation), true === this.polygonOffset && (n2.polygonOffset = true), 0 !== this.polygonOffsetFactor && (n2.polygonOffsetFactor = this.polygonOffsetFactor), 0 !== this.polygonOffsetUnits && (n2.polygonOffsetUnits = this.polygonOffsetUnits), void 0 !== this.linewidth && 1 !== this.linewidth && (n2.linewidth = this.linewidth), void 0 !== this.dashSize && (n2.dashSize = this.dashSize), void 0 !== this.gapSize && (n2.gapSize = this.gapSize), void 0 !== this.scale && (n2.scale = this.scale), true === this.dithering && (n2.dithering = true), this.alphaTest > 0 && (n2.alphaTest = this.alphaTest), true === this.alphaHash && (n2.alphaHash = true), true === this.alphaToCoverage && (n2.alphaToCoverage = true), true === this.premultipliedAlpha && (n2.premultipliedAlpha = true), true === this.forceSinglePass && (n2.forceSinglePass = true), true === this.wireframe && (n2.wireframe = true), this.wireframeLinewidth > 1 && (n2.wireframeLinewidth = this.wireframeLinewidth), "round" !== this.wireframeLinecap && (n2.wireframeLinecap = this.wireframeLinecap), "round" !== this.wireframeLinejoin && (n2.wireframeLinejoin = this.wireframeLinejoin), true === this.flatShading && (n2.flatShading = true), false === this.visible && (n2.visible = false), false === this.toneMapped && (n2.toneMapped = false), false === this.fog && (n2.fog = false), Object.keys(this.userData).length > 0 && (n2.userData = this.userData), e2) {
        const e3 = i2(t3.textures), r2 = i2(t3.images);
        e3.length > 0 && (n2.textures = e3), r2.length > 0 && (n2.images = r2);
      }
      return n2;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      this.name = t3.name, this.blending = t3.blending, this.side = t3.side, this.vertexColors = t3.vertexColors, this.opacity = t3.opacity, this.transparent = t3.transparent, this.blendSrc = t3.blendSrc, this.blendDst = t3.blendDst, this.blendEquation = t3.blendEquation, this.blendSrcAlpha = t3.blendSrcAlpha, this.blendDstAlpha = t3.blendDstAlpha, this.blendEquationAlpha = t3.blendEquationAlpha, this.blendColor.copy(t3.blendColor), this.blendAlpha = t3.blendAlpha, this.depthFunc = t3.depthFunc, this.depthTest = t3.depthTest, this.depthWrite = t3.depthWrite, this.stencilWriteMask = t3.stencilWriteMask, this.stencilFunc = t3.stencilFunc, this.stencilRef = t3.stencilRef, this.stencilFuncMask = t3.stencilFuncMask, this.stencilFail = t3.stencilFail, this.stencilZFail = t3.stencilZFail, this.stencilZPass = t3.stencilZPass, this.stencilWrite = t3.stencilWrite;
      const e2 = t3.clippingPlanes;
      let n2 = null;
      if (null !== e2) {
        const t4 = e2.length;
        n2 = new Array(t4);
        for (let i2 = 0; i2 !== t4; ++i2) n2[i2] = e2[i2].clone();
      }
      return this.clippingPlanes = n2, this.clipIntersection = t3.clipIntersection, this.clipShadows = t3.clipShadows, this.shadowSide = t3.shadowSide, this.colorWrite = t3.colorWrite, this.precision = t3.precision, this.polygonOffset = t3.polygonOffset, this.polygonOffsetFactor = t3.polygonOffsetFactor, this.polygonOffsetUnits = t3.polygonOffsetUnits, this.dithering = t3.dithering, this.alphaTest = t3.alphaTest, this.alphaHash = t3.alphaHash, this.alphaToCoverage = t3.alphaToCoverage, this.premultipliedAlpha = t3.premultipliedAlpha, this.forceSinglePass = t3.forceSinglePass, this.visible = t3.visible, this.toneMapped = t3.toneMapped, this.userData = JSON.parse(JSON.stringify(t3.userData)), this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(t3) {
      true === t3 && this.version++;
    }
    onBuild() {
      console.warn("Material: onBuild() has been removed.");
    }
  };
  var es = class extends ts {
    static get type() {
      return "MeshBasicMaterial";
    }
    constructor(t3) {
      super(), this.isMeshBasicMaterial = true, this.color = new Kr(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new fr(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(t3);
    }
    copy(t3) {
      return super.copy(t3), this.color.copy(t3.color), this.map = t3.map, this.lightMap = t3.lightMap, this.lightMapIntensity = t3.lightMapIntensity, this.aoMap = t3.aoMap, this.aoMapIntensity = t3.aoMapIntensity, this.specularMap = t3.specularMap, this.alphaMap = t3.alphaMap, this.envMap = t3.envMap, this.envMapRotation.copy(t3.envMapRotation), this.combine = t3.combine, this.reflectivity = t3.reflectivity, this.refractionRatio = t3.refractionRatio, this.wireframe = t3.wireframe, this.wireframeLinewidth = t3.wireframeLinewidth, this.wireframeLinecap = t3.wireframeLinecap, this.wireframeLinejoin = t3.wireframeLinejoin, this.fog = t3.fog, this;
    }
  };
  var ns = is();
  function is() {
    const t3 = new ArrayBuffer(4), e2 = new Float32Array(t3), n2 = new Uint32Array(t3), i2 = new Uint32Array(512), r2 = new Uint32Array(512);
    for (let t4 = 0; t4 < 256; ++t4) {
      const e3 = t4 - 127;
      e3 < -27 ? (i2[t4] = 0, i2[256 | t4] = 32768, r2[t4] = 24, r2[256 | t4] = 24) : e3 < -14 ? (i2[t4] = 1024 >> -e3 - 14, i2[256 | t4] = 1024 >> -e3 - 14 | 32768, r2[t4] = -e3 - 1, r2[256 | t4] = -e3 - 1) : e3 <= 15 ? (i2[t4] = e3 + 15 << 10, i2[256 | t4] = e3 + 15 << 10 | 32768, r2[t4] = 13, r2[256 | t4] = 13) : e3 < 128 ? (i2[t4] = 31744, i2[256 | t4] = 64512, r2[t4] = 24, r2[256 | t4] = 24) : (i2[t4] = 31744, i2[256 | t4] = 64512, r2[t4] = 13, r2[256 | t4] = 13);
    }
    const s2 = new Uint32Array(2048), a2 = new Uint32Array(64), o2 = new Uint32Array(64);
    for (let t4 = 1; t4 < 1024; ++t4) {
      let e3 = t4 << 13, n3 = 0;
      for (; !(8388608 & e3); ) e3 <<= 1, n3 -= 8388608;
      e3 &= -8388609, n3 += 947912704, s2[t4] = e3 | n3;
    }
    for (let t4 = 1024; t4 < 2048; ++t4) s2[t4] = 939524096 + (t4 - 1024 << 13);
    for (let t4 = 1; t4 < 31; ++t4) a2[t4] = t4 << 23;
    a2[31] = 1199570944, a2[32] = 2147483648;
    for (let t4 = 33; t4 < 63; ++t4) a2[t4] = 2147483648 + (t4 - 32 << 23);
    a2[63] = 3347054592;
    for (let t4 = 1; t4 < 64; ++t4) 32 !== t4 && (o2[t4] = 1024);
    return { floatView: e2, uint32View: n2, baseTable: i2, shiftTable: r2, mantissaTable: s2, exponentTable: a2, offsetTable: o2 };
  }
  var os = new Ci();
  var ls = new Jn();
  var cs = class {
    constructor(t3, e2, n2 = false) {
      if (Array.isArray(t3)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = true, this.name = "", this.array = t3, this.itemSize = e2, this.count = void 0 !== t3 ? t3.length / e2 : 0, this.normalized = n2, this.usage = wn, this.updateRanges = [], this.gpuType = Lt, this.version = 0;
    }
    onUploadCallback() {
    }
    set needsUpdate(t3) {
      true === t3 && this.version++;
    }
    setUsage(t3) {
      return this.usage = t3, this;
    }
    addUpdateRange(t3, e2) {
      this.updateRanges.push({ start: t3, count: e2 });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t3) {
      return this.name = t3.name, this.array = new t3.array.constructor(t3.array), this.itemSize = t3.itemSize, this.count = t3.count, this.normalized = t3.normalized, this.usage = t3.usage, this.gpuType = t3.gpuType, this;
    }
    copyAt(t3, e2, n2) {
      t3 *= this.itemSize, n2 *= e2.itemSize;
      for (let i2 = 0, r2 = this.itemSize; i2 < r2; i2++) this.array[t3 + i2] = e2.array[n2 + i2];
      return this;
    }
    copyArray(t3) {
      return this.array.set(t3), this;
    }
    applyMatrix3(t3) {
      if (2 === this.itemSize) for (let e2 = 0, n2 = this.count; e2 < n2; e2++) ls.fromBufferAttribute(this, e2), ls.applyMatrix3(t3), this.setXY(e2, ls.x, ls.y);
      else if (3 === this.itemSize) for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.applyMatrix3(t3), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    applyMatrix4(t3) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.applyMatrix4(t3), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    applyNormalMatrix(t3) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.applyNormalMatrix(t3), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    transformDirection(t3) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) os.fromBufferAttribute(this, e2), os.transformDirection(t3), this.setXYZ(e2, os.x, os.y, os.z);
      return this;
    }
    set(t3, e2 = 0) {
      return this.array.set(t3, e2), this;
    }
    getComponent(t3, e2) {
      let n2 = this.array[t3 * this.itemSize + e2];
      return this.normalized && (n2 = qn(n2, this.array)), n2;
    }
    setComponent(t3, e2, n2) {
      return this.normalized && (n2 = Yn(n2, this.array)), this.array[t3 * this.itemSize + e2] = n2, this;
    }
    getX(t3) {
      let e2 = this.array[t3 * this.itemSize];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setX(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t3 * this.itemSize] = e2, this;
    }
    getY(t3) {
      let e2 = this.array[t3 * this.itemSize + 1];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setY(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t3 * this.itemSize + 1] = e2, this;
    }
    getZ(t3) {
      let e2 = this.array[t3 * this.itemSize + 2];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setZ(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t3 * this.itemSize + 2] = e2, this;
    }
    getW(t3) {
      let e2 = this.array[t3 * this.itemSize + 3];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setW(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.array[t3 * this.itemSize + 3] = e2, this;
    }
    setXY(t3, e2, n2) {
      return t3 *= this.itemSize, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array)), this.array[t3 + 0] = e2, this.array[t3 + 1] = n2, this;
    }
    setXYZ(t3, e2, n2, i2) {
      return t3 *= this.itemSize, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array), i2 = Yn(i2, this.array)), this.array[t3 + 0] = e2, this.array[t3 + 1] = n2, this.array[t3 + 2] = i2, this;
    }
    setXYZW(t3, e2, n2, i2, r2) {
      return t3 *= this.itemSize, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array), i2 = Yn(i2, this.array), r2 = Yn(r2, this.array)), this.array[t3 + 0] = e2, this.array[t3 + 1] = n2, this.array[t3 + 2] = i2, this.array[t3 + 3] = r2, this;
    }
    onUpload(t3) {
      return this.onUploadCallback = t3, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      const t3 = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
      return "" !== this.name && (t3.name = this.name), this.usage !== wn && (t3.usage = this.usage), t3;
    }
  };
  var ms = class extends cs {
    constructor(t3, e2, n2) {
      super(new Uint16Array(t3), e2, n2);
    }
  };
  var gs = class extends cs {
    constructor(t3, e2, n2) {
      super(new Uint32Array(t3), e2, n2);
    }
  };
  var _s = class extends cs {
    constructor(t3, e2, n2) {
      super(new Float32Array(t3), e2, n2);
    }
  };
  var xs = 0;
  var ys = new sr();
  var Ms = new Lr();
  var Ss = new Ci();
  var bs = new Li();
  var Ts = new Li();
  var ws = new Ci();
  var Es = class _Es extends Bn {
    constructor() {
      super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: xs++ }), this.uuid = Gn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(t3) {
      return Array.isArray(t3) ? this.index = new (Qn(t3) ? gs : ms)(t3, 1) : this.index = t3, this;
    }
    setIndirect(t3) {
      return this.indirect = t3, this;
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(t3) {
      return this.attributes[t3];
    }
    setAttribute(t3, e2) {
      return this.attributes[t3] = e2, this;
    }
    deleteAttribute(t3) {
      return delete this.attributes[t3], this;
    }
    hasAttribute(t3) {
      return void 0 !== this.attributes[t3];
    }
    addGroup(t3, e2, n2 = 0) {
      this.groups.push({ start: t3, count: e2, materialIndex: n2 });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t3, e2) {
      this.drawRange.start = t3, this.drawRange.count = e2;
    }
    applyMatrix4(t3) {
      const e2 = this.attributes.position;
      void 0 !== e2 && (e2.applyMatrix4(t3), e2.needsUpdate = true);
      const n2 = this.attributes.normal;
      if (void 0 !== n2) {
        const e3 = new Kn().getNormalMatrix(t3);
        n2.applyNormalMatrix(e3), n2.needsUpdate = true;
      }
      const i2 = this.attributes.tangent;
      return void 0 !== i2 && (i2.transformDirection(t3), i2.needsUpdate = true), null !== this.boundingBox && this.computeBoundingBox(), null !== this.boundingSphere && this.computeBoundingSphere(), this;
    }
    applyQuaternion(t3) {
      return ys.makeRotationFromQuaternion(t3), this.applyMatrix4(ys), this;
    }
    rotateX(t3) {
      return ys.makeRotationX(t3), this.applyMatrix4(ys), this;
    }
    rotateY(t3) {
      return ys.makeRotationY(t3), this.applyMatrix4(ys), this;
    }
    rotateZ(t3) {
      return ys.makeRotationZ(t3), this.applyMatrix4(ys), this;
    }
    translate(t3, e2, n2) {
      return ys.makeTranslation(t3, e2, n2), this.applyMatrix4(ys), this;
    }
    scale(t3, e2, n2) {
      return ys.makeScale(t3, e2, n2), this.applyMatrix4(ys), this;
    }
    lookAt(t3) {
      return Ms.lookAt(t3), Ms.updateMatrix(), this.applyMatrix4(Ms.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(Ss).negate(), this.translate(Ss.x, Ss.y, Ss.z), this;
    }
    setFromPoints(t3) {
      const e2 = this.getAttribute("position");
      if (void 0 === e2) {
        const e3 = [];
        for (let n2 = 0, i2 = t3.length; n2 < i2; n2++) {
          const i3 = t3[n2];
          e3.push(i3.x, i3.y, i3.z || 0);
        }
        this.setAttribute("position", new _s(e3, 3));
      } else {
        for (let n2 = 0, i2 = e2.count; n2 < i2; n2++) {
          const i3 = t3[n2];
          e2.setXYZ(n2, i3.x, i3.y, i3.z || 0);
        }
        t3.length > e2.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e2.needsUpdate = true;
      }
      return this;
    }
    computeBoundingBox() {
      null === this.boundingBox && (this.boundingBox = new Li());
      const t3 = this.attributes.position, e2 = this.morphAttributes.position;
      if (t3 && t3.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), void this.boundingBox.set(new Ci(-1 / 0, -1 / 0, -1 / 0), new Ci(1 / 0, 1 / 0, 1 / 0));
      if (void 0 !== t3) {
        if (this.boundingBox.setFromBufferAttribute(t3), e2) for (let t4 = 0, n2 = e2.length; t4 < n2; t4++) {
          const n3 = e2[t4];
          bs.setFromBufferAttribute(n3), this.morphTargetsRelative ? (ws.addVectors(this.boundingBox.min, bs.min), this.boundingBox.expandByPoint(ws), ws.addVectors(this.boundingBox.max, bs.max), this.boundingBox.expandByPoint(ws)) : (this.boundingBox.expandByPoint(bs.min), this.boundingBox.expandByPoint(bs.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      null === this.boundingSphere && (this.boundingSphere = new Ji());
      const t3 = this.attributes.position, e2 = this.morphAttributes.position;
      if (t3 && t3.isGLBufferAttribute) return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), void this.boundingSphere.set(new Ci(), 1 / 0);
      if (t3) {
        const n2 = this.boundingSphere.center;
        if (bs.setFromBufferAttribute(t3), e2) for (let t4 = 0, n3 = e2.length; t4 < n3; t4++) {
          const n4 = e2[t4];
          Ts.setFromBufferAttribute(n4), this.morphTargetsRelative ? (ws.addVectors(bs.min, Ts.min), bs.expandByPoint(ws), ws.addVectors(bs.max, Ts.max), bs.expandByPoint(ws)) : (bs.expandByPoint(Ts.min), bs.expandByPoint(Ts.max));
        }
        bs.getCenter(n2);
        let i2 = 0;
        for (let e3 = 0, r2 = t3.count; e3 < r2; e3++) ws.fromBufferAttribute(t3, e3), i2 = Math.max(i2, n2.distanceToSquared(ws));
        if (e2) for (let r2 = 0, s2 = e2.length; r2 < s2; r2++) {
          const s3 = e2[r2], a2 = this.morphTargetsRelative;
          for (let e3 = 0, r3 = s3.count; e3 < r3; e3++) ws.fromBufferAttribute(s3, e3), a2 && (Ss.fromBufferAttribute(t3, e3), ws.add(Ss)), i2 = Math.max(i2, n2.distanceToSquared(ws));
        }
        this.boundingSphere.radius = Math.sqrt(i2), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      const t3 = this.index, e2 = this.attributes;
      if (null === t3 || void 0 === e2.position || void 0 === e2.normal || void 0 === e2.uv) return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      const n2 = e2.position, i2 = e2.normal, r2 = e2.uv;
      false === this.hasAttribute("tangent") && this.setAttribute("tangent", new cs(new Float32Array(4 * n2.count), 4));
      const s2 = this.getAttribute("tangent"), a2 = [], o2 = [];
      for (let t4 = 0; t4 < n2.count; t4++) a2[t4] = new Ci(), o2[t4] = new Ci();
      const l = new Ci(), c2 = new Ci(), h2 = new Ci(), u3 = new Jn(), d2 = new Jn(), p3 = new Jn(), m2 = new Ci(), f = new Ci();
      function g3(t4, e3, i3) {
        l.fromBufferAttribute(n2, t4), c2.fromBufferAttribute(n2, e3), h2.fromBufferAttribute(n2, i3), u3.fromBufferAttribute(r2, t4), d2.fromBufferAttribute(r2, e3), p3.fromBufferAttribute(r2, i3), c2.sub(l), h2.sub(l), d2.sub(u3), p3.sub(u3);
        const s3 = 1 / (d2.x * p3.y - p3.x * d2.y);
        isFinite(s3) && (m2.copy(c2).multiplyScalar(p3.y).addScaledVector(h2, -d2.y).multiplyScalar(s3), f.copy(h2).multiplyScalar(d2.x).addScaledVector(c2, -p3.x).multiplyScalar(s3), a2[t4].add(m2), a2[e3].add(m2), a2[i3].add(m2), o2[t4].add(f), o2[e3].add(f), o2[i3].add(f));
      }
      let v2 = this.groups;
      0 === v2.length && (v2 = [{ start: 0, count: t3.count }]);
      for (let e3 = 0, n3 = v2.length; e3 < n3; ++e3) {
        const n4 = v2[e3], i3 = n4.start;
        for (let e4 = i3, r3 = i3 + n4.count; e4 < r3; e4 += 3) g3(t3.getX(e4 + 0), t3.getX(e4 + 1), t3.getX(e4 + 2));
      }
      const _2 = new Ci(), x2 = new Ci(), y3 = new Ci(), M3 = new Ci();
      function S4(t4) {
        y3.fromBufferAttribute(i2, t4), M3.copy(y3);
        const e3 = a2[t4];
        _2.copy(e3), _2.sub(y3.multiplyScalar(y3.dot(e3))).normalize(), x2.crossVectors(M3, e3);
        const n3 = x2.dot(o2[t4]) < 0 ? -1 : 1;
        s2.setXYZW(t4, _2.x, _2.y, _2.z, n3);
      }
      for (let e3 = 0, n3 = v2.length; e3 < n3; ++e3) {
        const n4 = v2[e3], i3 = n4.start;
        for (let e4 = i3, r3 = i3 + n4.count; e4 < r3; e4 += 3) S4(t3.getX(e4 + 0)), S4(t3.getX(e4 + 1)), S4(t3.getX(e4 + 2));
      }
    }
    computeVertexNormals() {
      const t3 = this.index, e2 = this.getAttribute("position");
      if (void 0 !== e2) {
        let n2 = this.getAttribute("normal");
        if (void 0 === n2) n2 = new cs(new Float32Array(3 * e2.count), 3), this.setAttribute("normal", n2);
        else for (let t4 = 0, e3 = n2.count; t4 < e3; t4++) n2.setXYZ(t4, 0, 0, 0);
        const i2 = new Ci(), r2 = new Ci(), s2 = new Ci(), a2 = new Ci(), o2 = new Ci(), l = new Ci(), c2 = new Ci(), h2 = new Ci();
        if (t3) for (let u3 = 0, d2 = t3.count; u3 < d2; u3 += 3) {
          const d3 = t3.getX(u3 + 0), p3 = t3.getX(u3 + 1), m2 = t3.getX(u3 + 2);
          i2.fromBufferAttribute(e2, d3), r2.fromBufferAttribute(e2, p3), s2.fromBufferAttribute(e2, m2), c2.subVectors(s2, r2), h2.subVectors(i2, r2), c2.cross(h2), a2.fromBufferAttribute(n2, d3), o2.fromBufferAttribute(n2, p3), l.fromBufferAttribute(n2, m2), a2.add(c2), o2.add(c2), l.add(c2), n2.setXYZ(d3, a2.x, a2.y, a2.z), n2.setXYZ(p3, o2.x, o2.y, o2.z), n2.setXYZ(m2, l.x, l.y, l.z);
        }
        else for (let t4 = 0, a3 = e2.count; t4 < a3; t4 += 3) i2.fromBufferAttribute(e2, t4 + 0), r2.fromBufferAttribute(e2, t4 + 1), s2.fromBufferAttribute(e2, t4 + 2), c2.subVectors(s2, r2), h2.subVectors(i2, r2), c2.cross(h2), n2.setXYZ(t4 + 0, c2.x, c2.y, c2.z), n2.setXYZ(t4 + 1, c2.x, c2.y, c2.z), n2.setXYZ(t4 + 2, c2.x, c2.y, c2.z);
        this.normalizeNormals(), n2.needsUpdate = true;
      }
    }
    normalizeNormals() {
      const t3 = this.attributes.normal;
      for (let e2 = 0, n2 = t3.count; e2 < n2; e2++) ws.fromBufferAttribute(t3, e2), ws.normalize(), t3.setXYZ(e2, ws.x, ws.y, ws.z);
    }
    toNonIndexed() {
      function t3(t4, e3) {
        const n3 = t4.array, i3 = t4.itemSize, r3 = t4.normalized, s3 = new n3.constructor(e3.length * i3);
        let a2 = 0, o2 = 0;
        for (let r4 = 0, l = e3.length; r4 < l; r4++) {
          a2 = t4.isInterleavedBufferAttribute ? e3[r4] * t4.data.stride + t4.offset : e3[r4] * i3;
          for (let t5 = 0; t5 < i3; t5++) s3[o2++] = n3[a2++];
        }
        return new cs(s3, i3, r3);
      }
      if (null === this.index) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      const e2 = new _Es(), n2 = this.index.array, i2 = this.attributes;
      for (const r3 in i2) {
        const s3 = t3(i2[r3], n2);
        e2.setAttribute(r3, s3);
      }
      const r2 = this.morphAttributes;
      for (const i3 in r2) {
        const s3 = [], a2 = r2[i3];
        for (let e3 = 0, i4 = a2.length; e3 < i4; e3++) {
          const i5 = t3(a2[e3], n2);
          s3.push(i5);
        }
        e2.morphAttributes[i3] = s3;
      }
      e2.morphTargetsRelative = this.morphTargetsRelative;
      const s2 = this.groups;
      for (let t4 = 0, n3 = s2.length; t4 < n3; t4++) {
        const n4 = s2[t4];
        e2.addGroup(n4.start, n4.count, n4.materialIndex);
      }
      return e2;
    }
    toJSON() {
      const t3 = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
      if (t3.uuid = this.uuid, t3.type = this.type, "" !== this.name && (t3.name = this.name), Object.keys(this.userData).length > 0 && (t3.userData = this.userData), void 0 !== this.parameters) {
        const e3 = this.parameters;
        for (const n3 in e3) void 0 !== e3[n3] && (t3[n3] = e3[n3]);
        return t3;
      }
      t3.data = { attributes: {} };
      const e2 = this.index;
      null !== e2 && (t3.data.index = { type: e2.array.constructor.name, array: Array.prototype.slice.call(e2.array) });
      const n2 = this.attributes;
      for (const e3 in n2) {
        const i3 = n2[e3];
        t3.data.attributes[e3] = i3.toJSON(t3.data);
      }
      const i2 = {};
      let r2 = false;
      for (const e3 in this.morphAttributes) {
        const n3 = this.morphAttributes[e3], s3 = [];
        for (let e4 = 0, i3 = n3.length; e4 < i3; e4++) {
          const i4 = n3[e4];
          s3.push(i4.toJSON(t3.data));
        }
        s3.length > 0 && (i2[e3] = s3, r2 = true);
      }
      r2 && (t3.data.morphAttributes = i2, t3.data.morphTargetsRelative = this.morphTargetsRelative);
      const s2 = this.groups;
      s2.length > 0 && (t3.data.groups = JSON.parse(JSON.stringify(s2)));
      const a2 = this.boundingSphere;
      return null !== a2 && (t3.data.boundingSphere = { center: a2.center.toArray(), radius: a2.radius }), t3;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      const e2 = {};
      this.name = t3.name;
      const n2 = t3.index;
      null !== n2 && this.setIndex(n2.clone(e2));
      const i2 = t3.attributes;
      for (const t4 in i2) {
        const n3 = i2[t4];
        this.setAttribute(t4, n3.clone(e2));
      }
      const r2 = t3.morphAttributes;
      for (const t4 in r2) {
        const n3 = [], i3 = r2[t4];
        for (let t5 = 0, r3 = i3.length; t5 < r3; t5++) n3.push(i3[t5].clone(e2));
        this.morphAttributes[t4] = n3;
      }
      this.morphTargetsRelative = t3.morphTargetsRelative;
      const s2 = t3.groups;
      for (let t4 = 0, e3 = s2.length; t4 < e3; t4++) {
        const e4 = s2[t4];
        this.addGroup(e4.start, e4.count, e4.materialIndex);
      }
      const a2 = t3.boundingBox;
      null !== a2 && (this.boundingBox = a2.clone());
      const o2 = t3.boundingSphere;
      return null !== o2 && (this.boundingSphere = o2.clone()), this.drawRange.start = t3.drawRange.start, this.drawRange.count = t3.drawRange.count, this.userData = t3.userData, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  var As = new sr();
  var Rs = new rr();
  var Cs = new Ji();
  var Is = new Ci();
  var Ps = new Ci();
  var Ls = new Ci();
  var Us = new Ci();
  var Ds = new Ci();
  var Ns = new Ci();
  var Os = new Ci();
  var Fs = new Ci();
  var Bs = class extends Lr {
    constructor(t3 = new Es(), e2 = new es()) {
      super(), this.isMesh = true, this.type = "Mesh", this.geometry = t3, this.material = e2, this.updateMorphTargets();
    }
    copy(t3, e2) {
      return super.copy(t3, e2), void 0 !== t3.morphTargetInfluences && (this.morphTargetInfluences = t3.morphTargetInfluences.slice()), void 0 !== t3.morphTargetDictionary && (this.morphTargetDictionary = Object.assign({}, t3.morphTargetDictionary)), this.material = Array.isArray(t3.material) ? t3.material.slice() : t3.material, this.geometry = t3.geometry, this;
    }
    updateMorphTargets() {
      const t3 = this.geometry.morphAttributes, e2 = Object.keys(t3);
      if (e2.length > 0) {
        const n2 = t3[e2[0]];
        if (void 0 !== n2) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let t4 = 0, e3 = n2.length; t4 < e3; t4++) {
            const e4 = n2[t4].name || String(t4);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[e4] = t4;
          }
        }
      }
    }
    getVertexPosition(t3, e2) {
      const n2 = this.geometry, i2 = n2.attributes.position, r2 = n2.morphAttributes.position, s2 = n2.morphTargetsRelative;
      e2.fromBufferAttribute(i2, t3);
      const a2 = this.morphTargetInfluences;
      if (r2 && a2) {
        Ns.set(0, 0, 0);
        for (let n3 = 0, i3 = r2.length; n3 < i3; n3++) {
          const i4 = a2[n3], o2 = r2[n3];
          0 !== i4 && (Ds.fromBufferAttribute(o2, t3), s2 ? Ns.addScaledVector(Ds, i4) : Ns.addScaledVector(Ds.sub(e2), i4));
        }
        e2.add(Ns);
      }
      return e2;
    }
    raycast(t3, e2) {
      const n2 = this.geometry, i2 = this.material, r2 = this.matrixWorld;
      if (void 0 !== i2) {
        if (null === n2.boundingSphere && n2.computeBoundingSphere(), Cs.copy(n2.boundingSphere), Cs.applyMatrix4(r2), Rs.copy(t3.ray).recast(t3.near), false === Cs.containsPoint(Rs.origin)) {
          if (null === Rs.intersectSphere(Cs, Is)) return;
          if (Rs.origin.distanceToSquared(Is) > (t3.far - t3.near) ** 2) return;
        }
        As.copy(r2).invert(), Rs.copy(t3.ray).applyMatrix4(As), null !== n2.boundingBox && false === Rs.intersectsBox(n2.boundingBox) || this._computeIntersections(t3, e2, Rs);
      }
    }
    _computeIntersections(t3, e2, n2) {
      let i2;
      const r2 = this.geometry, s2 = this.material, a2 = r2.index, o2 = r2.attributes.position, l = r2.attributes.uv, c2 = r2.attributes.uv1, h2 = r2.attributes.normal, u3 = r2.groups, d2 = r2.drawRange;
      if (null !== a2) if (Array.isArray(s2)) for (let r3 = 0, o3 = u3.length; r3 < o3; r3++) {
        const o4 = u3[r3], p3 = s2[o4.materialIndex];
        for (let r4 = Math.max(o4.start, d2.start), s3 = Math.min(a2.count, Math.min(o4.start + o4.count, d2.start + d2.count)); r4 < s3; r4 += 3) {
          i2 = zs(this, p3, t3, n2, l, c2, h2, a2.getX(r4), a2.getX(r4 + 1), a2.getX(r4 + 2)), i2 && (i2.faceIndex = Math.floor(r4 / 3), i2.face.materialIndex = o4.materialIndex, e2.push(i2));
        }
      }
      else {
        for (let r3 = Math.max(0, d2.start), o3 = Math.min(a2.count, d2.start + d2.count); r3 < o3; r3 += 3) {
          i2 = zs(this, s2, t3, n2, l, c2, h2, a2.getX(r3), a2.getX(r3 + 1), a2.getX(r3 + 2)), i2 && (i2.faceIndex = Math.floor(r3 / 3), e2.push(i2));
        }
      }
      else if (void 0 !== o2) if (Array.isArray(s2)) for (let r3 = 0, a3 = u3.length; r3 < a3; r3++) {
        const a4 = u3[r3], p3 = s2[a4.materialIndex];
        for (let r4 = Math.max(a4.start, d2.start), s3 = Math.min(o2.count, Math.min(a4.start + a4.count, d2.start + d2.count)); r4 < s3; r4 += 3) {
          i2 = zs(this, p3, t3, n2, l, c2, h2, r4, r4 + 1, r4 + 2), i2 && (i2.faceIndex = Math.floor(r4 / 3), i2.face.materialIndex = a4.materialIndex, e2.push(i2));
        }
      }
      else {
        for (let r3 = Math.max(0, d2.start), a3 = Math.min(o2.count, d2.start + d2.count); r3 < a3; r3 += 3) {
          i2 = zs(this, s2, t3, n2, l, c2, h2, r3, r3 + 1, r3 + 2), i2 && (i2.faceIndex = Math.floor(r3 / 3), e2.push(i2));
        }
      }
    }
  };
  function zs(t3, e2, n2, i2, r2, s2, a2, o2, l, c2) {
    t3.getVertexPosition(o2, Ps), t3.getVertexPosition(l, Ls), t3.getVertexPosition(c2, Us);
    const h2 = function(t4, e3, n3, i3, r3, s3, a3, o3) {
      let l2;
      if (l2 = 1 === e3.side ? i3.intersectTriangle(a3, s3, r3, true, o3) : i3.intersectTriangle(r3, s3, a3, 0 === e3.side, o3), null === l2) return null;
      Fs.copy(o3), Fs.applyMatrix4(t4.matrixWorld);
      const c3 = n3.ray.origin.distanceTo(Fs);
      return c3 < n3.near || c3 > n3.far ? null : { distance: c3, point: Fs.clone(), object: t4 };
    }(t3, e2, n2, i2, Ps, Ls, Us, Os);
    if (h2) {
      const t4 = new Ci();
      jr.getBarycoord(Os, Ps, Ls, Us, t4), r2 && (h2.uv = jr.getInterpolatedAttribute(r2, o2, l, c2, t4, new Jn())), s2 && (h2.uv1 = jr.getInterpolatedAttribute(s2, o2, l, c2, t4, new Jn())), a2 && (h2.normal = jr.getInterpolatedAttribute(a2, o2, l, c2, t4, new Ci()), h2.normal.dot(i2.direction) > 0 && h2.normal.multiplyScalar(-1));
      const e3 = { a: o2, b: l, c: c2, normal: new Ci(), materialIndex: 0 };
      jr.getNormal(Ps, Ls, Us, e3.normal), h2.face = e3, h2.barycoord = t4;
    }
    return h2;
  }
  var ks = class _ks extends Es {
    constructor(t3 = 1, e2 = 1, n2 = 1, i2 = 1, r2 = 1, s2 = 1) {
      super(), this.type = "BoxGeometry", this.parameters = { width: t3, height: e2, depth: n2, widthSegments: i2, heightSegments: r2, depthSegments: s2 };
      const a2 = this;
      i2 = Math.floor(i2), r2 = Math.floor(r2), s2 = Math.floor(s2);
      const o2 = [], l = [], c2 = [], h2 = [];
      let u3 = 0, d2 = 0;
      function p3(t4, e3, n3, i3, r3, s3, p4, m2, f, g3, v2) {
        const _2 = s3 / f, x2 = p4 / g3, y3 = s3 / 2, M3 = p4 / 2, S4 = m2 / 2, b2 = f + 1, T2 = g3 + 1;
        let w3 = 0, E3 = 0;
        const A3 = new Ci();
        for (let s4 = 0; s4 < T2; s4++) {
          const a3 = s4 * x2 - M3;
          for (let o3 = 0; o3 < b2; o3++) {
            const u4 = o3 * _2 - y3;
            A3[t4] = u4 * i3, A3[e3] = a3 * r3, A3[n3] = S4, l.push(A3.x, A3.y, A3.z), A3[t4] = 0, A3[e3] = 0, A3[n3] = m2 > 0 ? 1 : -1, c2.push(A3.x, A3.y, A3.z), h2.push(o3 / f), h2.push(1 - s4 / g3), w3 += 1;
          }
        }
        for (let t5 = 0; t5 < g3; t5++) for (let e4 = 0; e4 < f; e4++) {
          const n4 = u3 + e4 + b2 * t5, i4 = u3 + e4 + b2 * (t5 + 1), r4 = u3 + (e4 + 1) + b2 * (t5 + 1), s4 = u3 + (e4 + 1) + b2 * t5;
          o2.push(n4, i4, s4), o2.push(i4, r4, s4), E3 += 6;
        }
        a2.addGroup(d2, E3, v2), d2 += E3, u3 += w3;
      }
      p3("z", "y", "x", -1, -1, n2, e2, t3, s2, r2, 0), p3("z", "y", "x", 1, -1, n2, e2, -t3, s2, r2, 1), p3("x", "z", "y", 1, 1, t3, n2, e2, i2, s2, 2), p3("x", "z", "y", 1, -1, t3, n2, -e2, i2, s2, 3), p3("x", "y", "z", 1, -1, t3, e2, n2, i2, r2, 4), p3("x", "y", "z", -1, -1, t3, e2, -n2, i2, r2, 5), this.setIndex(o2), this.setAttribute("position", new _s(l, 3)), this.setAttribute("normal", new _s(c2, 3)), this.setAttribute("uv", new _s(h2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _ks(t3.width, t3.height, t3.depth, t3.widthSegments, t3.heightSegments, t3.depthSegments);
    }
  };
  function Vs(t3) {
    const e2 = {};
    for (const n2 in t3) {
      e2[n2] = {};
      for (const i2 in t3[n2]) {
        const r2 = t3[n2][i2];
        r2 && (r2.isColor || r2.isMatrix3 || r2.isMatrix4 || r2.isVector2 || r2.isVector3 || r2.isVector4 || r2.isTexture || r2.isQuaternion) ? r2.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e2[n2][i2] = null) : e2[n2][i2] = r2.clone() : Array.isArray(r2) ? e2[n2][i2] = r2.slice() : e2[n2][i2] = r2;
      }
    }
    return e2;
  }
  function Hs(t3) {
    const e2 = {};
    for (let n2 = 0; n2 < t3.length; n2++) {
      const i2 = Vs(t3[n2]);
      for (const t4 in i2) e2[t4] = i2[t4];
    }
    return e2;
  }
  function Gs(t3) {
    const e2 = t3.getRenderTarget();
    return null === e2 ? t3.outputColorSpace : true === e2.isXRRenderTarget ? e2.texture.colorSpace : ai.workingColorSpace;
  }
  var Ws = { clone: Vs, merge: Hs };
  var Xs = class extends ts {
    static get type() {
      return "ShaderMaterial";
    }
    constructor(t3) {
      super(), this.isShaderMaterial = true, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", this.fragmentShader = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, void 0 !== t3 && this.setValues(t3);
    }
    copy(t3) {
      return super.copy(t3), this.fragmentShader = t3.fragmentShader, this.vertexShader = t3.vertexShader, this.uniforms = Vs(t3.uniforms), this.uniformsGroups = function(t4) {
        const e2 = [];
        for (let n2 = 0; n2 < t4.length; n2++) e2.push(t4[n2].clone());
        return e2;
      }(t3.uniformsGroups), this.defines = Object.assign({}, t3.defines), this.wireframe = t3.wireframe, this.wireframeLinewidth = t3.wireframeLinewidth, this.fog = t3.fog, this.lights = t3.lights, this.clipping = t3.clipping, this.extensions = Object.assign({}, t3.extensions), this.glslVersion = t3.glslVersion, this;
    }
    toJSON(t3) {
      const e2 = super.toJSON(t3);
      e2.glslVersion = this.glslVersion, e2.uniforms = {};
      for (const n3 in this.uniforms) {
        const i2 = this.uniforms[n3].value;
        i2 && i2.isTexture ? e2.uniforms[n3] = { type: "t", value: i2.toJSON(t3).uuid } : i2 && i2.isColor ? e2.uniforms[n3] = { type: "c", value: i2.getHex() } : i2 && i2.isVector2 ? e2.uniforms[n3] = { type: "v2", value: i2.toArray() } : i2 && i2.isVector3 ? e2.uniforms[n3] = { type: "v3", value: i2.toArray() } : i2 && i2.isVector4 ? e2.uniforms[n3] = { type: "v4", value: i2.toArray() } : i2 && i2.isMatrix3 ? e2.uniforms[n3] = { type: "m3", value: i2.toArray() } : i2 && i2.isMatrix4 ? e2.uniforms[n3] = { type: "m4", value: i2.toArray() } : e2.uniforms[n3] = { value: i2 };
      }
      Object.keys(this.defines).length > 0 && (e2.defines = this.defines), e2.vertexShader = this.vertexShader, e2.fragmentShader = this.fragmentShader, e2.lights = this.lights, e2.clipping = this.clipping;
      const n2 = {};
      for (const t4 in this.extensions) true === this.extensions[t4] && (n2[t4] = true);
      return Object.keys(n2).length > 0 && (e2.extensions = n2), e2;
    }
  };
  var js = class extends Lr {
    constructor() {
      super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new sr(), this.projectionMatrix = new sr(), this.projectionMatrixInverse = new sr(), this.coordinateSystem = On;
    }
    copy(t3, e2) {
      return super.copy(t3, e2), this.matrixWorldInverse.copy(t3.matrixWorldInverse), this.projectionMatrix.copy(t3.projectionMatrix), this.projectionMatrixInverse.copy(t3.projectionMatrixInverse), this.coordinateSystem = t3.coordinateSystem, this;
    }
    getWorldDirection(t3) {
      return super.getWorldDirection(t3).negate();
    }
    updateMatrixWorld(t3) {
      super.updateMatrixWorld(t3), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(t3, e2) {
      super.updateWorldMatrix(t3, e2), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var qs = new Ci();
  var Ys = new Jn();
  var Zs = new Jn();
  var Js = class extends js {
    constructor(t3 = 50, e2 = 1, n2 = 0.1, i2 = 2e3) {
      super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t3, this.zoom = 1, this.near = n2, this.far = i2, this.focus = 10, this.aspect = e2, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(t3, e2) {
      return super.copy(t3, e2), this.fov = t3.fov, this.zoom = t3.zoom, this.near = t3.near, this.far = t3.far, this.focus = t3.focus, this.aspect = t3.aspect, this.view = null === t3.view ? null : Object.assign({}, t3.view), this.filmGauge = t3.filmGauge, this.filmOffset = t3.filmOffset, this;
    }
    setFocalLength(t3) {
      const e2 = 0.5 * this.getFilmHeight() / t3;
      this.fov = 2 * Hn * Math.atan(e2), this.updateProjectionMatrix();
    }
    getFocalLength() {
      const t3 = Math.tan(0.5 * Vn * this.fov);
      return 0.5 * this.getFilmHeight() / t3;
    }
    getEffectiveFOV() {
      return 2 * Hn * Math.atan(Math.tan(0.5 * Vn * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t3, e2, n2) {
      qs.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e2.set(qs.x, qs.y).multiplyScalar(-t3 / qs.z), qs.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n2.set(qs.x, qs.y).multiplyScalar(-t3 / qs.z);
    }
    getViewSize(t3, e2) {
      return this.getViewBounds(t3, Ys, Zs), e2.subVectors(Zs, Ys);
    }
    setViewOffset(t3, e2, n2, i2, r2, s2) {
      this.aspect = t3 / e2, null === this.view && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t3, this.view.fullHeight = e2, this.view.offsetX = n2, this.view.offsetY = i2, this.view.width = r2, this.view.height = s2, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      null !== this.view && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      const t3 = this.near;
      let e2 = t3 * Math.tan(0.5 * Vn * this.fov) / this.zoom, n2 = 2 * e2, i2 = this.aspect * n2, r2 = -0.5 * i2;
      const s2 = this.view;
      if (null !== this.view && this.view.enabled) {
        const t4 = s2.fullWidth, a3 = s2.fullHeight;
        r2 += s2.offsetX * i2 / t4, e2 -= s2.offsetY * n2 / a3, i2 *= s2.width / t4, n2 *= s2.height / a3;
      }
      const a2 = this.filmOffset;
      0 !== a2 && (r2 += t3 * a2 / this.getFilmWidth()), this.projectionMatrix.makePerspective(r2, r2 + i2, e2, e2 - n2, t3, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t3) {
      const e2 = super.toJSON(t3);
      return e2.object.fov = this.fov, e2.object.zoom = this.zoom, e2.object.near = this.near, e2.object.far = this.far, e2.object.focus = this.focus, e2.object.aspect = this.aspect, null !== this.view && (e2.object.view = Object.assign({}, this.view)), e2.object.filmGauge = this.filmGauge, e2.object.filmOffset = this.filmOffset, e2;
    }
  };
  var Ks = -90;
  var $s = class extends Lr {
    constructor(t3, e2, n2) {
      super(), this.type = "CubeCamera", this.renderTarget = n2, this.coordinateSystem = null, this.activeMipmapLevel = 0;
      const i2 = new Js(Ks, 1, t3, e2);
      i2.layers = this.layers, this.add(i2);
      const r2 = new Js(Ks, 1, t3, e2);
      r2.layers = this.layers, this.add(r2);
      const s2 = new Js(Ks, 1, t3, e2);
      s2.layers = this.layers, this.add(s2);
      const a2 = new Js(Ks, 1, t3, e2);
      a2.layers = this.layers, this.add(a2);
      const o2 = new Js(Ks, 1, t3, e2);
      o2.layers = this.layers, this.add(o2);
      const l = new Js(Ks, 1, t3, e2);
      l.layers = this.layers, this.add(l);
    }
    updateCoordinateSystem() {
      const t3 = this.coordinateSystem, e2 = this.children.concat(), [n2, i2, r2, s2, a2, o2] = e2;
      for (const t4 of e2) this.remove(t4);
      if (t3 === On) n2.up.set(0, 1, 0), n2.lookAt(1, 0, 0), i2.up.set(0, 1, 0), i2.lookAt(-1, 0, 0), r2.up.set(0, 0, -1), r2.lookAt(0, 1, 0), s2.up.set(0, 0, 1), s2.lookAt(0, -1, 0), a2.up.set(0, 1, 0), a2.lookAt(0, 0, 1), o2.up.set(0, 1, 0), o2.lookAt(0, 0, -1);
      else {
        if (t3 !== Fn) throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t3);
        n2.up.set(0, -1, 0), n2.lookAt(-1, 0, 0), i2.up.set(0, -1, 0), i2.lookAt(1, 0, 0), r2.up.set(0, 0, 1), r2.lookAt(0, 1, 0), s2.up.set(0, 0, -1), s2.lookAt(0, -1, 0), a2.up.set(0, -1, 0), a2.lookAt(0, 0, 1), o2.up.set(0, -1, 0), o2.lookAt(0, 0, -1);
      }
      for (const t4 of e2) this.add(t4), t4.updateMatrixWorld();
    }
    update(t3, e2) {
      null === this.parent && this.updateMatrixWorld();
      const { renderTarget: n2, activeMipmapLevel: i2 } = this;
      this.coordinateSystem !== t3.coordinateSystem && (this.coordinateSystem = t3.coordinateSystem, this.updateCoordinateSystem());
      const [r2, s2, a2, o2, l, c2] = this.children, h2 = t3.getRenderTarget(), u3 = t3.getActiveCubeFace(), d2 = t3.getActiveMipmapLevel(), p3 = t3.xr.enabled;
      t3.xr.enabled = false;
      const m2 = n2.texture.generateMipmaps;
      n2.texture.generateMipmaps = false, t3.setRenderTarget(n2, 0, i2), t3.render(e2, r2), t3.setRenderTarget(n2, 1, i2), t3.render(e2, s2), t3.setRenderTarget(n2, 2, i2), t3.render(e2, a2), t3.setRenderTarget(n2, 3, i2), t3.render(e2, o2), t3.setRenderTarget(n2, 4, i2), t3.render(e2, l), n2.texture.generateMipmaps = m2, t3.setRenderTarget(n2, 5, i2), t3.render(e2, c2), t3.setRenderTarget(h2, u3, d2), t3.xr.enabled = p3, n2.texture.needsPMREMUpdate = true;
    }
  };
  var Qs = class extends yi {
    constructor(t3, e2, n2, i2, r2, s2, a2, o2, l, c2) {
      super(t3 = void 0 !== t3 ? t3 : [], e2 = void 0 !== e2 ? e2 : lt, n2, i2, r2, s2, a2, o2, l, c2), this.isCubeTexture = true, this.flipY = false;
    }
    get images() {
      return this.image;
    }
    set images(t3) {
      this.image = t3;
    }
  };
  var ta = class extends bi {
    constructor(t3 = 1, e2 = {}) {
      super(t3, t3, e2), this.isWebGLCubeRenderTarget = true;
      const n2 = { width: t3, height: t3, depth: 1 }, i2 = [n2, n2, n2, n2, n2, n2];
      this.texture = new Qs(i2, e2.mapping, e2.wrapS, e2.wrapT, e2.magFilter, e2.minFilter, e2.format, e2.type, e2.anisotropy, e2.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = void 0 !== e2.generateMipmaps && e2.generateMipmaps, this.texture.minFilter = void 0 !== e2.minFilter ? e2.minFilter : Mt;
    }
    fromEquirectangularTexture(t3, e2) {
      this.texture.type = e2.type, this.texture.colorSpace = e2.colorSpace, this.texture.generateMipmaps = e2.generateMipmaps, this.texture.minFilter = e2.minFilter, this.texture.magFilter = e2.magFilter;
      const n2 = { uniforms: { tEquirect: { value: null } }, vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			", fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			" }, i2 = new ks(5, 5, 5), r2 = new Xs({ name: "CubemapFromEquirect", uniforms: Vs(n2.uniforms), vertexShader: n2.vertexShader, fragmentShader: n2.fragmentShader, side: 1, blending: 0 });
      r2.uniforms.tEquirect.value = e2;
      const s2 = new Bs(i2, r2), a2 = e2.minFilter;
      e2.minFilter === Tt && (e2.minFilter = Mt);
      return new $s(1, 10, this).update(t3, s2), e2.minFilter = a2, s2.geometry.dispose(), s2.material.dispose(), this;
    }
    clear(t3, e2, n2, i2) {
      const r2 = t3.getRenderTarget();
      for (let r3 = 0; r3 < 6; r3++) t3.setRenderTarget(this, r3), t3.clear(e2, n2, i2);
      t3.setRenderTarget(r2);
    }
  };
  var ea = new Ci();
  var na = new Ci();
  var ia = new Kn();
  var ra = class {
    constructor(t3 = new Ci(1, 0, 0), e2 = 0) {
      this.isPlane = true, this.normal = t3, this.constant = e2;
    }
    set(t3, e2) {
      return this.normal.copy(t3), this.constant = e2, this;
    }
    setComponents(t3, e2, n2, i2) {
      return this.normal.set(t3, e2, n2), this.constant = i2, this;
    }
    setFromNormalAndCoplanarPoint(t3, e2) {
      return this.normal.copy(t3), this.constant = -e2.dot(this.normal), this;
    }
    setFromCoplanarPoints(t3, e2, n2) {
      const i2 = ea.subVectors(n2, e2).cross(na.subVectors(t3, e2)).normalize();
      return this.setFromNormalAndCoplanarPoint(i2, t3), this;
    }
    copy(t3) {
      return this.normal.copy(t3.normal), this.constant = t3.constant, this;
    }
    normalize() {
      const t3 = 1 / this.normal.length();
      return this.normal.multiplyScalar(t3), this.constant *= t3, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(t3) {
      return this.normal.dot(t3) + this.constant;
    }
    distanceToSphere(t3) {
      return this.distanceToPoint(t3.center) - t3.radius;
    }
    projectPoint(t3, e2) {
      return e2.copy(t3).addScaledVector(this.normal, -this.distanceToPoint(t3));
    }
    intersectLine(t3, e2) {
      const n2 = t3.delta(ea), i2 = this.normal.dot(n2);
      if (0 === i2) return 0 === this.distanceToPoint(t3.start) ? e2.copy(t3.start) : null;
      const r2 = -(t3.start.dot(this.normal) + this.constant) / i2;
      return r2 < 0 || r2 > 1 ? null : e2.copy(t3.start).addScaledVector(n2, r2);
    }
    intersectsLine(t3) {
      const e2 = this.distanceToPoint(t3.start), n2 = this.distanceToPoint(t3.end);
      return e2 < 0 && n2 > 0 || n2 < 0 && e2 > 0;
    }
    intersectsBox(t3) {
      return t3.intersectsPlane(this);
    }
    intersectsSphere(t3) {
      return t3.intersectsPlane(this);
    }
    coplanarPoint(t3) {
      return t3.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t3, e2) {
      const n2 = e2 || ia.getNormalMatrix(t3), i2 = this.coplanarPoint(ea).applyMatrix4(t3), r2 = this.normal.applyMatrix3(n2).normalize();
      return this.constant = -i2.dot(r2), this;
    }
    translate(t3) {
      return this.constant -= t3.dot(this.normal), this;
    }
    equals(t3) {
      return t3.normal.equals(this.normal) && t3.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var sa = new Ji();
  var aa = new Ci();
  var oa = class {
    constructor(t3 = new ra(), e2 = new ra(), n2 = new ra(), i2 = new ra(), r2 = new ra(), s2 = new ra()) {
      this.planes = [t3, e2, n2, i2, r2, s2];
    }
    set(t3, e2, n2, i2, r2, s2) {
      const a2 = this.planes;
      return a2[0].copy(t3), a2[1].copy(e2), a2[2].copy(n2), a2[3].copy(i2), a2[4].copy(r2), a2[5].copy(s2), this;
    }
    copy(t3) {
      const e2 = this.planes;
      for (let n2 = 0; n2 < 6; n2++) e2[n2].copy(t3.planes[n2]);
      return this;
    }
    setFromProjectionMatrix(t3, e2 = 2e3) {
      const n2 = this.planes, i2 = t3.elements, r2 = i2[0], s2 = i2[1], a2 = i2[2], o2 = i2[3], l = i2[4], c2 = i2[5], h2 = i2[6], u3 = i2[7], d2 = i2[8], p3 = i2[9], m2 = i2[10], f = i2[11], g3 = i2[12], v2 = i2[13], _2 = i2[14], x2 = i2[15];
      if (n2[0].setComponents(o2 - r2, u3 - l, f - d2, x2 - g3).normalize(), n2[1].setComponents(o2 + r2, u3 + l, f + d2, x2 + g3).normalize(), n2[2].setComponents(o2 + s2, u3 + c2, f + p3, x2 + v2).normalize(), n2[3].setComponents(o2 - s2, u3 - c2, f - p3, x2 - v2).normalize(), n2[4].setComponents(o2 - a2, u3 - h2, f - m2, x2 - _2).normalize(), e2 === On) n2[5].setComponents(o2 + a2, u3 + h2, f + m2, x2 + _2).normalize();
      else {
        if (e2 !== Fn) throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e2);
        n2[5].setComponents(a2, h2, m2, _2).normalize();
      }
      return this;
    }
    intersectsObject(t3) {
      if (void 0 !== t3.boundingSphere) null === t3.boundingSphere && t3.computeBoundingSphere(), sa.copy(t3.boundingSphere).applyMatrix4(t3.matrixWorld);
      else {
        const e2 = t3.geometry;
        null === e2.boundingSphere && e2.computeBoundingSphere(), sa.copy(e2.boundingSphere).applyMatrix4(t3.matrixWorld);
      }
      return this.intersectsSphere(sa);
    }
    intersectsSprite(t3) {
      return sa.center.set(0, 0, 0), sa.radius = 0.7071067811865476, sa.applyMatrix4(t3.matrixWorld), this.intersectsSphere(sa);
    }
    intersectsSphere(t3) {
      const e2 = this.planes, n2 = t3.center, i2 = -t3.radius;
      for (let t4 = 0; t4 < 6; t4++) {
        if (e2[t4].distanceToPoint(n2) < i2) return false;
      }
      return true;
    }
    intersectsBox(t3) {
      const e2 = this.planes;
      for (let n2 = 0; n2 < 6; n2++) {
        const i2 = e2[n2];
        if (aa.x = i2.normal.x > 0 ? t3.max.x : t3.min.x, aa.y = i2.normal.y > 0 ? t3.max.y : t3.min.y, aa.z = i2.normal.z > 0 ? t3.max.z : t3.min.z, i2.distanceToPoint(aa) < 0) return false;
      }
      return true;
    }
    containsPoint(t3) {
      const e2 = this.planes;
      for (let n2 = 0; n2 < 6; n2++) if (e2[n2].distanceToPoint(t3) < 0) return false;
      return true;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  function la() {
    let t3 = null, e2 = false, n2 = null, i2 = null;
    function r2(e3, s2) {
      n2(e3, s2), i2 = t3.requestAnimationFrame(r2);
    }
    return { start: function() {
      true !== e2 && null !== n2 && (i2 = t3.requestAnimationFrame(r2), e2 = true);
    }, stop: function() {
      t3.cancelAnimationFrame(i2), e2 = false;
    }, setAnimationLoop: function(t4) {
      n2 = t4;
    }, setContext: function(e3) {
      t3 = e3;
    } };
  }
  function ca(t3) {
    const e2 = /* @__PURE__ */ new WeakMap();
    return { get: function(t4) {
      return t4.isInterleavedBufferAttribute && (t4 = t4.data), e2.get(t4);
    }, remove: function(n2) {
      n2.isInterleavedBufferAttribute && (n2 = n2.data);
      const i2 = e2.get(n2);
      i2 && (t3.deleteBuffer(i2.buffer), e2.delete(n2));
    }, update: function(n2, i2) {
      if (n2.isInterleavedBufferAttribute && (n2 = n2.data), n2.isGLBufferAttribute) {
        const t4 = e2.get(n2);
        return void ((!t4 || t4.version < n2.version) && e2.set(n2, { buffer: n2.buffer, type: n2.type, bytesPerElement: n2.elementSize, version: n2.version }));
      }
      const r2 = e2.get(n2);
      if (void 0 === r2) e2.set(n2, function(e3, n3) {
        const i3 = e3.array, r3 = e3.usage, s2 = i3.byteLength, a2 = t3.createBuffer();
        let o2;
        if (t3.bindBuffer(n3, a2), t3.bufferData(n3, i3, r3), e3.onUploadCallback(), i3 instanceof Float32Array) o2 = t3.FLOAT;
        else if (i3 instanceof Uint16Array) o2 = e3.isFloat16BufferAttribute ? t3.HALF_FLOAT : t3.UNSIGNED_SHORT;
        else if (i3 instanceof Int16Array) o2 = t3.SHORT;
        else if (i3 instanceof Uint32Array) o2 = t3.UNSIGNED_INT;
        else if (i3 instanceof Int32Array) o2 = t3.INT;
        else if (i3 instanceof Int8Array) o2 = t3.BYTE;
        else if (i3 instanceof Uint8Array) o2 = t3.UNSIGNED_BYTE;
        else {
          if (!(i3 instanceof Uint8ClampedArray)) throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + i3);
          o2 = t3.UNSIGNED_BYTE;
        }
        return { buffer: a2, type: o2, bytesPerElement: i3.BYTES_PER_ELEMENT, version: e3.version, size: s2 };
      }(n2, i2));
      else if (r2.version < n2.version) {
        if (r2.size !== n2.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        !function(e3, n3, i3) {
          const r3 = n3.array, s2 = n3.updateRanges;
          if (t3.bindBuffer(i3, e3), 0 === s2.length) t3.bufferSubData(i3, 0, r3);
          else {
            s2.sort((t4, e5) => t4.start - e5.start);
            let e4 = 0;
            for (let t4 = 1; t4 < s2.length; t4++) {
              const n4 = s2[e4], i4 = s2[t4];
              i4.start <= n4.start + n4.count + 1 ? n4.count = Math.max(n4.count, i4.start + i4.count - n4.start) : (++e4, s2[e4] = i4);
            }
            s2.length = e4 + 1;
            for (let e5 = 0, n4 = s2.length; e5 < n4; e5++) {
              const n5 = s2[e5];
              t3.bufferSubData(i3, n5.start * r3.BYTES_PER_ELEMENT, r3, n5.start, n5.count);
            }
            n3.clearUpdateRanges();
          }
          n3.onUploadCallback();
        }(r2.buffer, n2, i2), r2.version = n2.version;
      }
    } };
  }
  var ha = class _ha extends Es {
    constructor(t3 = 1, e2 = 1, n2 = 1, i2 = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = { width: t3, height: e2, widthSegments: n2, heightSegments: i2 };
      const r2 = t3 / 2, s2 = e2 / 2, a2 = Math.floor(n2), o2 = Math.floor(i2), l = a2 + 1, c2 = o2 + 1, h2 = t3 / a2, u3 = e2 / o2, d2 = [], p3 = [], m2 = [], f = [];
      for (let t4 = 0; t4 < c2; t4++) {
        const e3 = t4 * u3 - s2;
        for (let n3 = 0; n3 < l; n3++) {
          const i3 = n3 * h2 - r2;
          p3.push(i3, -e3, 0), m2.push(0, 0, 1), f.push(n3 / a2), f.push(1 - t4 / o2);
        }
      }
      for (let t4 = 0; t4 < o2; t4++) for (let e3 = 0; e3 < a2; e3++) {
        const n3 = e3 + l * t4, i3 = e3 + l * (t4 + 1), r3 = e3 + 1 + l * (t4 + 1), s3 = e3 + 1 + l * t4;
        d2.push(n3, i3, s3), d2.push(i3, r3, s3);
      }
      this.setIndex(d2), this.setAttribute("position", new _s(p3, 3)), this.setAttribute("normal", new _s(m2, 3)), this.setAttribute("uv", new _s(f, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _ha(t3.width, t3.height, t3.widthSegments, t3.heightSegments);
    }
  };
  var ua = { alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif", alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif", alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif", alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif", alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif", alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif", aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif", aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif", batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif", batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif", begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif", beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif", bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated", iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif", bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif", clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif", clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif", clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif", clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif", color_fragment: "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif", color_pars_fragment: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif", color_pars_vertex: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif", color_vertex: "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif", common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated", cube_uv_reflection_fragment: "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif", defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif", displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif", displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif", emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif", emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif", colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );", colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}", envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif", envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif", envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif", envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif", envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif", envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif", fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif", fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif", fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif", fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif", gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}", lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif", lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;", lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert", lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif", lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;", lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon", lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;", lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong", lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif", lights_physical_pars_fragment: "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n	return fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}", lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif", lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif", lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif", logdepthbuf_fragment: "#if defined( USE_LOGDEPTHBUF )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif", logdepthbuf_pars_fragment: "#if defined( USE_LOGDEPTHBUF )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif", logdepthbuf_pars_vertex: "#ifdef USE_LOGDEPTHBUF\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif", logdepthbuf_vertex: "#ifdef USE_LOGDEPTHBUF\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif", map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif", map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif", map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif", map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif", metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif", metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif", morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif", morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif", morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif", morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif", morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif", normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;", normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif", normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif", normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif", normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif", normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif", clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif", clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif", clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif", iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif", opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );", packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}", premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif", project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;", dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif", dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif", roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif", roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif", shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		float hard_shadow = step( compare , distribution.x );\n		if (hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x ;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif", shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif", shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif", shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}", skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif", skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif", skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif", skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif", specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif", specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif", tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif", tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }", transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif", transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n		\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n		\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		\n		#else\n		\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif", uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif", uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif", uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif", worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif", background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}", background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}", backgroundCube_frag: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}", cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}", depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}", distanceRGBA_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}", distanceRGBA_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}", equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}", equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}", linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}", linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}", meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}", meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}", meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}", meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}", meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}", meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}", points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}", shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}", shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}", sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}", sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}" };
  var da = { common: { diffuse: { value: new Kr(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Kn() }, alphaMap: { value: null }, alphaMapTransform: { value: new Kn() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Kn() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Kn() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Kn() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Kn() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Kn() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Kn() }, normalScale: { value: new Jn(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Kn() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Kn() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Kn() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Kn() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Kr(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Kr(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Kn() }, alphaTest: { value: 0 }, uvTransform: { value: new Kn() } }, sprite: { diffuse: { value: new Kr(16777215) }, opacity: { value: 1 }, center: { value: new Jn(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Kn() }, alphaMap: { value: null }, alphaMapTransform: { value: new Kn() }, alphaTest: { value: 0 } } };
  var pa = { basic: { uniforms: Hs([da.common, da.specularmap, da.envmap, da.aomap, da.lightmap, da.fog]), vertexShader: ua.meshbasic_vert, fragmentShader: ua.meshbasic_frag }, lambert: { uniforms: Hs([da.common, da.specularmap, da.envmap, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.fog, da.lights, { emissive: { value: new Kr(0) } }]), vertexShader: ua.meshlambert_vert, fragmentShader: ua.meshlambert_frag }, phong: { uniforms: Hs([da.common, da.specularmap, da.envmap, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.fog, da.lights, { emissive: { value: new Kr(0) }, specular: { value: new Kr(1118481) }, shininess: { value: 30 } }]), vertexShader: ua.meshphong_vert, fragmentShader: ua.meshphong_frag }, standard: { uniforms: Hs([da.common, da.envmap, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.roughnessmap, da.metalnessmap, da.fog, da.lights, { emissive: { value: new Kr(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: ua.meshphysical_vert, fragmentShader: ua.meshphysical_frag }, toon: { uniforms: Hs([da.common, da.aomap, da.lightmap, da.emissivemap, da.bumpmap, da.normalmap, da.displacementmap, da.gradientmap, da.fog, da.lights, { emissive: { value: new Kr(0) } }]), vertexShader: ua.meshtoon_vert, fragmentShader: ua.meshtoon_frag }, matcap: { uniforms: Hs([da.common, da.bumpmap, da.normalmap, da.displacementmap, da.fog, { matcap: { value: null } }]), vertexShader: ua.meshmatcap_vert, fragmentShader: ua.meshmatcap_frag }, points: { uniforms: Hs([da.points, da.fog]), vertexShader: ua.points_vert, fragmentShader: ua.points_frag }, dashed: { uniforms: Hs([da.common, da.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: ua.linedashed_vert, fragmentShader: ua.linedashed_frag }, depth: { uniforms: Hs([da.common, da.displacementmap]), vertexShader: ua.depth_vert, fragmentShader: ua.depth_frag }, normal: { uniforms: Hs([da.common, da.bumpmap, da.normalmap, da.displacementmap, { opacity: { value: 1 } }]), vertexShader: ua.meshnormal_vert, fragmentShader: ua.meshnormal_frag }, sprite: { uniforms: Hs([da.sprite, da.fog]), vertexShader: ua.sprite_vert, fragmentShader: ua.sprite_frag }, background: { uniforms: { uvTransform: { value: new Kn() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: ua.background_vert, fragmentShader: ua.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Kn() } }, vertexShader: ua.backgroundCube_vert, fragmentShader: ua.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: ua.cube_vert, fragmentShader: ua.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: ua.equirect_vert, fragmentShader: ua.equirect_frag }, distanceRGBA: { uniforms: Hs([da.common, da.displacementmap, { referencePosition: { value: new Ci() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: ua.distanceRGBA_vert, fragmentShader: ua.distanceRGBA_frag }, shadow: { uniforms: Hs([da.lights, da.fog, { color: { value: new Kr(0) }, opacity: { value: 1 } }]), vertexShader: ua.shadow_vert, fragmentShader: ua.shadow_frag } };
  pa.physical = { uniforms: Hs([pa.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Kn() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Kn() }, clearcoatNormalScale: { value: new Jn(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Kn() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Kn() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Kn() }, sheen: { value: 0 }, sheenColor: { value: new Kr(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Kn() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Kn() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Kn() }, transmissionSamplerSize: { value: new Jn() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Kn() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Kr(0) }, specularColor: { value: new Kr(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Kn() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Kn() }, anisotropyVector: { value: new Jn() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Kn() } }]), vertexShader: ua.meshphysical_vert, fragmentShader: ua.meshphysical_frag };
  var ma = { r: 0, b: 0, g: 0 };
  var fa = new fr();
  var ga = new sr();
  function va(t3, e2, n2, i2, r2, s2, a2) {
    const o2 = new Kr(0);
    let l, c2, h2 = true === s2 ? 0 : 1, u3 = null, d2 = 0, p3 = null;
    function m2(t4) {
      let i3 = true === t4.isScene ? t4.background : null;
      if (i3 && i3.isTexture) {
        i3 = (t4.backgroundBlurriness > 0 ? n2 : e2).get(i3);
      }
      return i3;
    }
    function f(e3, n3) {
      e3.getRGB(ma, Gs(t3)), i2.buffers.color.setClear(ma.r, ma.g, ma.b, n3, a2);
    }
    return { getClearColor: function() {
      return o2;
    }, setClearColor: function(t4, e3 = 1) {
      o2.set(t4), h2 = e3, f(o2, h2);
    }, getClearAlpha: function() {
      return h2;
    }, setClearAlpha: function(t4) {
      h2 = t4, f(o2, h2);
    }, render: function(e3) {
      let n3 = false;
      const r3 = m2(e3);
      null === r3 ? f(o2, h2) : r3 && r3.isColor && (f(r3, 1), n3 = true);
      const s3 = t3.xr.getEnvironmentBlendMode();
      "additive" === s3 ? i2.buffers.color.setClear(0, 0, 0, 1, a2) : "alpha-blend" === s3 && i2.buffers.color.setClear(0, 0, 0, 0, a2), (t3.autoClear || n3) && (i2.buffers.depth.setTest(true), i2.buffers.depth.setMask(true), i2.buffers.color.setMask(true), t3.clear(t3.autoClearColor, t3.autoClearDepth, t3.autoClearStencil));
    }, addToRenderList: function(e3, n3) {
      const i3 = m2(n3);
      i3 && (i3.isCubeTexture || i3.mapping === dt) ? (void 0 === c2 && (c2 = new Bs(new ks(1, 1, 1), new Xs({ name: "BackgroundCubeMaterial", uniforms: Vs(pa.backgroundCube.uniforms), vertexShader: pa.backgroundCube.vertexShader, fragmentShader: pa.backgroundCube.fragmentShader, side: 1, depthTest: false, depthWrite: false, fog: false })), c2.geometry.deleteAttribute("normal"), c2.geometry.deleteAttribute("uv"), c2.onBeforeRender = function(t4, e4, n4) {
        this.matrixWorld.copyPosition(n4.matrixWorld);
      }, Object.defineProperty(c2.material, "envMap", { get: function() {
        return this.uniforms.envMap.value;
      } }), r2.update(c2)), fa.copy(n3.backgroundRotation), fa.x *= -1, fa.y *= -1, fa.z *= -1, i3.isCubeTexture && false === i3.isRenderTargetTexture && (fa.y *= -1, fa.z *= -1), c2.material.uniforms.envMap.value = i3, c2.material.uniforms.flipEnvMap.value = i3.isCubeTexture && false === i3.isRenderTargetTexture ? -1 : 1, c2.material.uniforms.backgroundBlurriness.value = n3.backgroundBlurriness, c2.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, c2.material.uniforms.backgroundRotation.value.setFromMatrix4(ga.makeRotationFromEuler(fa)), c2.material.toneMapped = ai.getTransfer(i3.colorSpace) !== Qe, u3 === i3 && d2 === i3.version && p3 === t3.toneMapping || (c2.material.needsUpdate = true, u3 = i3, d2 = i3.version, p3 = t3.toneMapping), c2.layers.enableAll(), e3.unshift(c2, c2.geometry, c2.material, 0, 0, null)) : i3 && i3.isTexture && (void 0 === l && (l = new Bs(new ha(2, 2), new Xs({ name: "BackgroundMaterial", uniforms: Vs(pa.background.uniforms), vertexShader: pa.background.vertexShader, fragmentShader: pa.background.fragmentShader, side: 0, depthTest: false, depthWrite: false, fog: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
        return this.uniforms.t2D.value;
      } }), r2.update(l)), l.material.uniforms.t2D.value = i3, l.material.uniforms.backgroundIntensity.value = n3.backgroundIntensity, l.material.toneMapped = ai.getTransfer(i3.colorSpace) !== Qe, true === i3.matrixAutoUpdate && i3.updateMatrix(), l.material.uniforms.uvTransform.value.copy(i3.matrix), u3 === i3 && d2 === i3.version && p3 === t3.toneMapping || (l.material.needsUpdate = true, u3 = i3, d2 = i3.version, p3 = t3.toneMapping), l.layers.enableAll(), e3.unshift(l, l.geometry, l.material, 0, 0, null));
    } };
  }
  function _a(t3, e2) {
    const n2 = t3.getParameter(t3.MAX_VERTEX_ATTRIBS), i2 = {}, r2 = c2(null);
    let s2 = r2, a2 = false;
    function o2(e3) {
      return t3.bindVertexArray(e3);
    }
    function l(e3) {
      return t3.deleteVertexArray(e3);
    }
    function c2(t4) {
      const e3 = [], i3 = [], r3 = [];
      for (let t5 = 0; t5 < n2; t5++) e3[t5] = 0, i3[t5] = 0, r3[t5] = 0;
      return { geometry: null, program: null, wireframe: false, newAttributes: e3, enabledAttributes: i3, attributeDivisors: r3, object: t4, attributes: {}, index: null };
    }
    function h2() {
      const t4 = s2.newAttributes;
      for (let e3 = 0, n3 = t4.length; e3 < n3; e3++) t4[e3] = 0;
    }
    function u3(t4) {
      d2(t4, 0);
    }
    function d2(e3, n3) {
      const i3 = s2.newAttributes, r3 = s2.enabledAttributes, a3 = s2.attributeDivisors;
      i3[e3] = 1, 0 === r3[e3] && (t3.enableVertexAttribArray(e3), r3[e3] = 1), a3[e3] !== n3 && (t3.vertexAttribDivisor(e3, n3), a3[e3] = n3);
    }
    function p3() {
      const e3 = s2.newAttributes, n3 = s2.enabledAttributes;
      for (let i3 = 0, r3 = n3.length; i3 < r3; i3++) n3[i3] !== e3[i3] && (t3.disableVertexAttribArray(i3), n3[i3] = 0);
    }
    function m2(e3, n3, i3, r3, s3, a3, o3) {
      true === o3 ? t3.vertexAttribIPointer(e3, n3, i3, s3, a3) : t3.vertexAttribPointer(e3, n3, i3, r3, s3, a3);
    }
    function f() {
      g3(), a2 = true, s2 !== r2 && (s2 = r2, o2(s2.object));
    }
    function g3() {
      r2.geometry = null, r2.program = null, r2.wireframe = false;
    }
    return { setup: function(n3, r3, l2, f2, g4) {
      let v2 = false;
      const _2 = function(e3, n4, r4) {
        const s3 = true === r4.wireframe;
        let a3 = i2[e3.id];
        void 0 === a3 && (a3 = {}, i2[e3.id] = a3);
        let o3 = a3[n4.id];
        void 0 === o3 && (o3 = {}, a3[n4.id] = o3);
        let l3 = o3[s3];
        void 0 === l3 && (l3 = c2(t3.createVertexArray()), o3[s3] = l3);
        return l3;
      }(f2, l2, r3);
      s2 !== _2 && (s2 = _2, o2(s2.object)), v2 = function(t4, e3, n4, i3) {
        const r4 = s2.attributes, a3 = e3.attributes;
        let o3 = 0;
        const l3 = n4.getAttributes();
        for (const e4 in l3) {
          if (l3[e4].location >= 0) {
            const n5 = r4[e4];
            let i4 = a3[e4];
            if (void 0 === i4 && ("instanceMatrix" === e4 && t4.instanceMatrix && (i4 = t4.instanceMatrix), "instanceColor" === e4 && t4.instanceColor && (i4 = t4.instanceColor)), void 0 === n5) return true;
            if (n5.attribute !== i4) return true;
            if (i4 && n5.data !== i4.data) return true;
            o3++;
          }
        }
        return s2.attributesNum !== o3 || s2.index !== i3;
      }(n3, f2, l2, g4), v2 && function(t4, e3, n4, i3) {
        const r4 = {}, a3 = e3.attributes;
        let o3 = 0;
        const l3 = n4.getAttributes();
        for (const e4 in l3) {
          if (l3[e4].location >= 0) {
            let n5 = a3[e4];
            void 0 === n5 && ("instanceMatrix" === e4 && t4.instanceMatrix && (n5 = t4.instanceMatrix), "instanceColor" === e4 && t4.instanceColor && (n5 = t4.instanceColor));
            const i4 = {};
            i4.attribute = n5, n5 && n5.data && (i4.data = n5.data), r4[e4] = i4, o3++;
          }
        }
        s2.attributes = r4, s2.attributesNum = o3, s2.index = i3;
      }(n3, f2, l2, g4), null !== g4 && e2.update(g4, t3.ELEMENT_ARRAY_BUFFER), (v2 || a2) && (a2 = false, function(n4, i3, r4, s3) {
        h2();
        const a3 = s3.attributes, o3 = r4.getAttributes(), l3 = i3.defaultAttributeValues;
        for (const i4 in o3) {
          const r5 = o3[i4];
          if (r5.location >= 0) {
            let o4 = a3[i4];
            if (void 0 === o4 && ("instanceMatrix" === i4 && n4.instanceMatrix && (o4 = n4.instanceMatrix), "instanceColor" === i4 && n4.instanceColor && (o4 = n4.instanceColor)), void 0 !== o4) {
              const i5 = o4.normalized, a4 = o4.itemSize, l4 = e2.get(o4);
              if (void 0 === l4) continue;
              const c3 = l4.buffer, h3 = l4.type, p4 = l4.bytesPerElement, f3 = h3 === t3.INT || h3 === t3.UNSIGNED_INT || o4.gpuType === It;
              if (o4.isInterleavedBufferAttribute) {
                const e3 = o4.data, l5 = e3.stride, g5 = o4.offset;
                if (e3.isInstancedInterleavedBuffer) {
                  for (let t4 = 0; t4 < r5.locationSize; t4++) d2(r5.location + t4, e3.meshPerAttribute);
                  true !== n4.isInstancedMesh && void 0 === s3._maxInstanceCount && (s3._maxInstanceCount = e3.meshPerAttribute * e3.count);
                } else for (let t4 = 0; t4 < r5.locationSize; t4++) u3(r5.location + t4);
                t3.bindBuffer(t3.ARRAY_BUFFER, c3);
                for (let t4 = 0; t4 < r5.locationSize; t4++) m2(r5.location + t4, a4 / r5.locationSize, h3, i5, l5 * p4, (g5 + a4 / r5.locationSize * t4) * p4, f3);
              } else {
                if (o4.isInstancedBufferAttribute) {
                  for (let t4 = 0; t4 < r5.locationSize; t4++) d2(r5.location + t4, o4.meshPerAttribute);
                  true !== n4.isInstancedMesh && void 0 === s3._maxInstanceCount && (s3._maxInstanceCount = o4.meshPerAttribute * o4.count);
                } else for (let t4 = 0; t4 < r5.locationSize; t4++) u3(r5.location + t4);
                t3.bindBuffer(t3.ARRAY_BUFFER, c3);
                for (let t4 = 0; t4 < r5.locationSize; t4++) m2(r5.location + t4, a4 / r5.locationSize, h3, i5, a4 * p4, a4 / r5.locationSize * t4 * p4, f3);
              }
            } else if (void 0 !== l3) {
              const e3 = l3[i4];
              if (void 0 !== e3) switch (e3.length) {
                case 2:
                  t3.vertexAttrib2fv(r5.location, e3);
                  break;
                case 3:
                  t3.vertexAttrib3fv(r5.location, e3);
                  break;
                case 4:
                  t3.vertexAttrib4fv(r5.location, e3);
                  break;
                default:
                  t3.vertexAttrib1fv(r5.location, e3);
              }
            }
          }
        }
        p3();
      }(n3, r3, l2, f2), null !== g4 && t3.bindBuffer(t3.ELEMENT_ARRAY_BUFFER, e2.get(g4).buffer));
    }, reset: f, resetDefaultState: g3, dispose: function() {
      f();
      for (const t4 in i2) {
        const e3 = i2[t4];
        for (const t5 in e3) {
          const n3 = e3[t5];
          for (const t6 in n3) l(n3[t6].object), delete n3[t6];
          delete e3[t5];
        }
        delete i2[t4];
      }
    }, releaseStatesOfGeometry: function(t4) {
      if (void 0 === i2[t4.id]) return;
      const e3 = i2[t4.id];
      for (const t5 in e3) {
        const n3 = e3[t5];
        for (const t6 in n3) l(n3[t6].object), delete n3[t6];
        delete e3[t5];
      }
      delete i2[t4.id];
    }, releaseStatesOfProgram: function(t4) {
      for (const e3 in i2) {
        const n3 = i2[e3];
        if (void 0 === n3[t4.id]) continue;
        const r3 = n3[t4.id];
        for (const t5 in r3) l(r3[t5].object), delete r3[t5];
        delete n3[t4.id];
      }
    }, initAttributes: h2, enableAttribute: u3, disableUnusedAttributes: p3 };
  }
  function xa(t3, e2, n2) {
    let i2;
    function r2(e3, r3, s2) {
      0 !== s2 && (t3.drawArraysInstanced(i2, e3, r3, s2), n2.update(r3, i2, s2));
    }
    this.setMode = function(t4) {
      i2 = t4;
    }, this.render = function(e3, r3) {
      t3.drawArrays(i2, e3, r3), n2.update(r3, i2, 1);
    }, this.renderInstances = r2, this.renderMultiDraw = function(t4, r3, s2) {
      if (0 === s2) return;
      e2.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i2, t4, 0, r3, 0, s2);
      let a2 = 0;
      for (let t5 = 0; t5 < s2; t5++) a2 += r3[t5];
      n2.update(a2, i2, 1);
    }, this.renderMultiDrawInstances = function(t4, s2, a2, o2) {
      if (0 === a2) return;
      const l = e2.get("WEBGL_multi_draw");
      if (null === l) for (let e3 = 0; e3 < t4.length; e3++) r2(t4[e3], s2[e3], o2[e3]);
      else {
        l.multiDrawArraysInstancedWEBGL(i2, t4, 0, s2, 0, o2, 0, a2);
        let e3 = 0;
        for (let t5 = 0; t5 < a2; t5++) e3 += s2[t5] * o2[t5];
        n2.update(e3, i2, 1);
      }
    };
  }
  function ya(t3, e2, n2, i2) {
    let r2;
    function s2(e3) {
      if ("highp" === e3) {
        if (t3.getShaderPrecisionFormat(t3.VERTEX_SHADER, t3.HIGH_FLOAT).precision > 0 && t3.getShaderPrecisionFormat(t3.FRAGMENT_SHADER, t3.HIGH_FLOAT).precision > 0) return "highp";
        e3 = "mediump";
      }
      return "mediump" === e3 && t3.getShaderPrecisionFormat(t3.VERTEX_SHADER, t3.MEDIUM_FLOAT).precision > 0 && t3.getShaderPrecisionFormat(t3.FRAGMENT_SHADER, t3.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let a2 = void 0 !== n2.precision ? n2.precision : "highp";
    const o2 = s2(a2);
    o2 !== a2 && (console.warn("THREE.WebGLRenderer:", a2, "not supported, using", o2, "instead."), a2 = o2);
    const l = true === n2.logarithmicDepthBuffer, c2 = true === n2.reverseDepthBuffer && e2.has("EXT_clip_control"), h2 = t3.getParameter(t3.MAX_TEXTURE_IMAGE_UNITS), u3 = t3.getParameter(t3.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
    return { isWebGL2: true, getMaxAnisotropy: function() {
      if (void 0 !== r2) return r2;
      if (true === e2.has("EXT_texture_filter_anisotropic")) {
        const n3 = e2.get("EXT_texture_filter_anisotropic");
        r2 = t3.getParameter(n3.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else r2 = 0;
      return r2;
    }, getMaxPrecision: s2, textureFormatReadable: function(e3) {
      return e3 === kt || i2.convert(e3) === t3.getParameter(t3.IMPLEMENTATION_COLOR_READ_FORMAT);
    }, textureTypeReadable: function(n3) {
      const r3 = n3 === Ut && (e2.has("EXT_color_buffer_half_float") || e2.has("EXT_color_buffer_float"));
      return !(n3 !== Et && i2.convert(n3) !== t3.getParameter(t3.IMPLEMENTATION_COLOR_READ_TYPE) && n3 !== Lt && !r3);
    }, precision: a2, logarithmicDepthBuffer: l, reverseDepthBuffer: c2, maxTextures: h2, maxVertexTextures: u3, maxTextureSize: t3.getParameter(t3.MAX_TEXTURE_SIZE), maxCubemapSize: t3.getParameter(t3.MAX_CUBE_MAP_TEXTURE_SIZE), maxAttributes: t3.getParameter(t3.MAX_VERTEX_ATTRIBS), maxVertexUniforms: t3.getParameter(t3.MAX_VERTEX_UNIFORM_VECTORS), maxVaryings: t3.getParameter(t3.MAX_VARYING_VECTORS), maxFragmentUniforms: t3.getParameter(t3.MAX_FRAGMENT_UNIFORM_VECTORS), vertexTextures: u3 > 0, maxSamples: t3.getParameter(t3.MAX_SAMPLES) };
  }
  function Ma(t3) {
    const e2 = this;
    let n2 = null, i2 = 0, r2 = false, s2 = false;
    const a2 = new ra(), o2 = new Kn(), l = { value: null, needsUpdate: false };
    function c2(t4, n3, i3, r3) {
      const s3 = null !== t4 ? t4.length : 0;
      let c3 = null;
      if (0 !== s3) {
        if (c3 = l.value, true !== r3 || null === c3) {
          const e3 = i3 + 4 * s3, r4 = n3.matrixWorldInverse;
          o2.getNormalMatrix(r4), (null === c3 || c3.length < e3) && (c3 = new Float32Array(e3));
          for (let e4 = 0, n4 = i3; e4 !== s3; ++e4, n4 += 4) a2.copy(t4[e4]).applyMatrix4(r4, o2), a2.normal.toArray(c3, n4), c3[n4 + 3] = a2.constant;
        }
        l.value = c3, l.needsUpdate = true;
      }
      return e2.numPlanes = s3, e2.numIntersection = 0, c3;
    }
    this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(t4, e3) {
      const n3 = 0 !== t4.length || e3 || 0 !== i2 || r2;
      return r2 = e3, i2 = t4.length, n3;
    }, this.beginShadows = function() {
      s2 = true, c2(null);
    }, this.endShadows = function() {
      s2 = false;
    }, this.setGlobalState = function(t4, e3) {
      n2 = c2(t4, e3, 0);
    }, this.setState = function(a3, o3, h2) {
      const u3 = a3.clippingPlanes, d2 = a3.clipIntersection, p3 = a3.clipShadows, m2 = t3.get(a3);
      if (!r2 || null === u3 || 0 === u3.length || s2 && !p3) s2 ? c2(null) : function() {
        l.value !== n2 && (l.value = n2, l.needsUpdate = i2 > 0);
        e2.numPlanes = i2, e2.numIntersection = 0;
      }();
      else {
        const t4 = s2 ? 0 : i2, e3 = 4 * t4;
        let r3 = m2.clippingState || null;
        l.value = r3, r3 = c2(u3, o3, e3, h2);
        for (let t5 = 0; t5 !== e3; ++t5) r3[t5] = n2[t5];
        m2.clippingState = r3, this.numIntersection = d2 ? this.numPlanes : 0, this.numPlanes += t4;
      }
    };
  }
  function Sa(t3) {
    let e2 = /* @__PURE__ */ new WeakMap();
    function n2(t4, e3) {
      return e3 === ht ? t4.mapping = lt : e3 === ut && (t4.mapping = ct), t4;
    }
    function i2(t4) {
      const n3 = t4.target;
      n3.removeEventListener("dispose", i2);
      const r2 = e2.get(n3);
      void 0 !== r2 && (e2.delete(n3), r2.dispose());
    }
    return { get: function(r2) {
      if (r2 && r2.isTexture) {
        const s2 = r2.mapping;
        if (s2 === ht || s2 === ut) {
          if (e2.has(r2)) {
            return n2(e2.get(r2).texture, r2.mapping);
          }
          {
            const s3 = r2.image;
            if (s3 && s3.height > 0) {
              const a2 = new ta(s3.height);
              return a2.fromEquirectangularTexture(t3, r2), e2.set(r2, a2), r2.addEventListener("dispose", i2), n2(a2.texture, r2.mapping);
            }
            return null;
          }
        }
      }
      return r2;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  var ba = class extends js {
    constructor(t3 = -1, e2 = 1, n2 = 1, i2 = -1, r2 = 0.1, s2 = 2e3) {
      super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t3, this.right = e2, this.top = n2, this.bottom = i2, this.near = r2, this.far = s2, this.updateProjectionMatrix();
    }
    copy(t3, e2) {
      return super.copy(t3, e2), this.left = t3.left, this.right = t3.right, this.top = t3.top, this.bottom = t3.bottom, this.near = t3.near, this.far = t3.far, this.zoom = t3.zoom, this.view = null === t3.view ? null : Object.assign({}, t3.view), this;
    }
    setViewOffset(t3, e2, n2, i2, r2, s2) {
      null === this.view && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t3, this.view.fullHeight = e2, this.view.offsetX = n2, this.view.offsetY = i2, this.view.width = r2, this.view.height = s2, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      null !== this.view && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      const t3 = (this.right - this.left) / (2 * this.zoom), e2 = (this.top - this.bottom) / (2 * this.zoom), n2 = (this.right + this.left) / 2, i2 = (this.top + this.bottom) / 2;
      let r2 = n2 - t3, s2 = n2 + t3, a2 = i2 + e2, o2 = i2 - e2;
      if (null !== this.view && this.view.enabled) {
        const t4 = (this.right - this.left) / this.view.fullWidth / this.zoom, e3 = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        r2 += t4 * this.view.offsetX, s2 = r2 + t4 * this.view.width, a2 -= e3 * this.view.offsetY, o2 = a2 - e3 * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(r2, s2, a2, o2, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t3) {
      const e2 = super.toJSON(t3);
      return e2.object.zoom = this.zoom, e2.object.left = this.left, e2.object.right = this.right, e2.object.top = this.top, e2.object.bottom = this.bottom, e2.object.near = this.near, e2.object.far = this.far, null !== this.view && (e2.object.view = Object.assign({}, this.view)), e2;
    }
  };
  var Ta = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
  var wa = 20;
  var Ea = new ba();
  var Aa = new Kr();
  var Ra = null;
  var Ca = 0;
  var Ia = 0;
  var Pa = false;
  var La = (1 + Math.sqrt(5)) / 2;
  var Ua = 1 / La;
  var Da = [new Ci(-La, Ua, 0), new Ci(La, Ua, 0), new Ci(-Ua, 0, La), new Ci(Ua, 0, La), new Ci(0, La, -Ua), new Ci(0, La, Ua), new Ci(-1, 1, -1), new Ci(1, 1, -1), new Ci(-1, 1, 1), new Ci(1, 1, 1)];
  var Na = class {
    constructor(t3) {
      this._renderer = t3, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(t3, e2 = 0, n2 = 0.1, i2 = 100) {
      Ra = this._renderer.getRenderTarget(), Ca = this._renderer.getActiveCubeFace(), Ia = this._renderer.getActiveMipmapLevel(), Pa = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(256);
      const r2 = this._allocateTargets();
      return r2.depthBuffer = true, this._sceneToCubeUV(t3, n2, i2, r2), e2 > 0 && this._blur(r2, 0, 0, e2), this._applyPMREM(r2), this._cleanup(r2), r2;
    }
    fromEquirectangular(t3, e2 = null) {
      return this._fromTexture(t3, e2);
    }
    fromCubemap(t3, e2 = null) {
      return this._fromTexture(t3, e2);
    }
    compileCubemapShader() {
      null === this._cubemapMaterial && (this._cubemapMaterial = za(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      null === this._equirectMaterial && (this._equirectMaterial = Ba(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(), null !== this._cubemapMaterial && this._cubemapMaterial.dispose(), null !== this._equirectMaterial && this._equirectMaterial.dispose();
    }
    _setSize(t3) {
      this._lodMax = Math.floor(Math.log2(t3)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
      null !== this._blurMaterial && this._blurMaterial.dispose(), null !== this._pingPongRenderTarget && this._pingPongRenderTarget.dispose();
      for (let t3 = 0; t3 < this._lodPlanes.length; t3++) this._lodPlanes[t3].dispose();
    }
    _cleanup(t3) {
      this._renderer.setRenderTarget(Ra, Ca, Ia), this._renderer.xr.enabled = Pa, t3.scissorTest = false, Fa(t3, 0, 0, t3.width, t3.height);
    }
    _fromTexture(t3, e2) {
      t3.mapping === lt || t3.mapping === ct ? this._setSize(0 === t3.image.length ? 16 : t3.image[0].width || t3.image[0].image.width) : this._setSize(t3.image.width / 4), Ra = this._renderer.getRenderTarget(), Ca = this._renderer.getActiveCubeFace(), Ia = this._renderer.getActiveMipmapLevel(), Pa = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
      const n2 = e2 || this._allocateTargets();
      return this._textureToCubeUV(t3, n2), this._applyPMREM(n2), this._cleanup(n2), n2;
    }
    _allocateTargets() {
      const t3 = 3 * Math.max(this._cubeSize, 112), e2 = 4 * this._cubeSize, n2 = { magFilter: Mt, minFilter: Mt, generateMipmaps: false, type: Ut, format: kt, colorSpace: Ke, depthBuffer: false }, i2 = Oa(t3, e2, n2);
      if (null === this._pingPongRenderTarget || this._pingPongRenderTarget.width !== t3 || this._pingPongRenderTarget.height !== e2) {
        null !== this._pingPongRenderTarget && this._dispose(), this._pingPongRenderTarget = Oa(t3, e2, n2);
        const { _lodMax: i3 } = this;
        ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = function(t4) {
          const e3 = [], n3 = [], i4 = [];
          let r2 = t4;
          const s2 = t4 - 4 + 1 + Ta.length;
          for (let a2 = 0; a2 < s2; a2++) {
            const s3 = Math.pow(2, r2);
            n3.push(s3);
            let o2 = 1 / s3;
            a2 > t4 - 4 ? o2 = Ta[a2 - t4 + 4 - 1] : 0 === a2 && (o2 = 0), i4.push(o2);
            const l = 1 / (s3 - 2), c2 = -l, h2 = 1 + l, u3 = [c2, c2, h2, c2, h2, h2, c2, c2, h2, h2, c2, h2], d2 = 6, p3 = 6, m2 = 3, f = 2, g3 = 1, v2 = new Float32Array(m2 * p3 * d2), _2 = new Float32Array(f * p3 * d2), x2 = new Float32Array(g3 * p3 * d2);
            for (let t5 = 0; t5 < d2; t5++) {
              const e4 = t5 % 3 * 2 / 3 - 1, n4 = t5 > 2 ? 0 : -1, i5 = [e4, n4, 0, e4 + 2 / 3, n4, 0, e4 + 2 / 3, n4 + 1, 0, e4, n4, 0, e4 + 2 / 3, n4 + 1, 0, e4, n4 + 1, 0];
              v2.set(i5, m2 * p3 * t5), _2.set(u3, f * p3 * t5);
              const r3 = [t5, t5, t5, t5, t5, t5];
              x2.set(r3, g3 * p3 * t5);
            }
            const y3 = new Es();
            y3.setAttribute("position", new cs(v2, m2)), y3.setAttribute("uv", new cs(_2, f)), y3.setAttribute("faceIndex", new cs(x2, g3)), e3.push(y3), r2 > 4 && r2--;
          }
          return { lodPlanes: e3, sizeLods: n3, sigmas: i4 };
        }(i3)), this._blurMaterial = function(t4, e3, n3) {
          const i4 = new Float32Array(wa), r2 = new Ci(0, 1, 0), s2 = new Xs({ name: "SphericalGaussianBlur", defines: { n: wa, CUBEUV_TEXEL_WIDTH: 1 / e3, CUBEUV_TEXEL_HEIGHT: 1 / n3, CUBEUV_MAX_MIP: `${t4}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: i4 }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: r2 } }, vertexShader: ka(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n			uniform int samples;\n			uniform float weights[ n ];\n			uniform bool latitudinal;\n			uniform float dTheta;\n			uniform float mipInt;\n			uniform vec3 poleAxis;\n\n			#define ENVMAP_TYPE_CUBE_UV\n			#include <cube_uv_reflection_fragment>\n\n			vec3 getSample( float theta, vec3 axis ) {\n\n				float cosTheta = cos( theta );\n				// Rodrigues' axis-angle rotation\n				vec3 sampleDirection = vOutputDirection * cosTheta\n					+ cross( axis, vOutputDirection ) * sin( theta )\n					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n				return bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n			}\n\n			void main() {\n\n				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n				}\n\n				axis = normalize( axis );\n\n				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n				for ( int i = 1; i < n; i++ ) {\n\n					if ( i >= samples ) {\n\n						break;\n\n					}\n\n					float theta = dTheta * float( i );\n					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n				}\n\n			}\n		", blending: 0, depthTest: false, depthWrite: false });
          return s2;
        }(i3, t3, e2);
      }
      return i2;
    }
    _compileMaterial(t3) {
      const e2 = new Bs(this._lodPlanes[0], t3);
      this._renderer.compile(e2, Ea);
    }
    _sceneToCubeUV(t3, e2, n2, i2) {
      const r2 = new Js(90, 1, e2, n2), s2 = [1, -1, 1, 1, 1, 1], a2 = [1, 1, 1, -1, -1, -1], o2 = this._renderer, l = o2.autoClear, c2 = o2.toneMapping;
      o2.getClearColor(Aa), o2.toneMapping = 0, o2.autoClear = false;
      const h2 = new es({ name: "PMREM.Background", side: 1, depthWrite: false, depthTest: false }), u3 = new Bs(new ks(), h2);
      let d2 = false;
      const p3 = t3.background;
      p3 ? p3.isColor && (h2.color.copy(p3), t3.background = null, d2 = true) : (h2.color.copy(Aa), d2 = true);
      for (let e3 = 0; e3 < 6; e3++) {
        const n3 = e3 % 3;
        0 === n3 ? (r2.up.set(0, s2[e3], 0), r2.lookAt(a2[e3], 0, 0)) : 1 === n3 ? (r2.up.set(0, 0, s2[e3]), r2.lookAt(0, a2[e3], 0)) : (r2.up.set(0, s2[e3], 0), r2.lookAt(0, 0, a2[e3]));
        const l2 = this._cubeSize;
        Fa(i2, n3 * l2, e3 > 2 ? l2 : 0, l2, l2), o2.setRenderTarget(i2), d2 && o2.render(u3, r2), o2.render(t3, r2);
      }
      u3.geometry.dispose(), u3.material.dispose(), o2.toneMapping = c2, o2.autoClear = l, t3.background = p3;
    }
    _textureToCubeUV(t3, e2) {
      const n2 = this._renderer, i2 = t3.mapping === lt || t3.mapping === ct;
      i2 ? (null === this._cubemapMaterial && (this._cubemapMaterial = za()), this._cubemapMaterial.uniforms.flipEnvMap.value = false === t3.isRenderTargetTexture ? -1 : 1) : null === this._equirectMaterial && (this._equirectMaterial = Ba());
      const r2 = i2 ? this._cubemapMaterial : this._equirectMaterial, s2 = new Bs(this._lodPlanes[0], r2);
      r2.uniforms.envMap.value = t3;
      const a2 = this._cubeSize;
      Fa(e2, 0, 0, 3 * a2, 2 * a2), n2.setRenderTarget(e2), n2.render(s2, Ea);
    }
    _applyPMREM(t3) {
      const e2 = this._renderer, n2 = e2.autoClear;
      e2.autoClear = false;
      const i2 = this._lodPlanes.length;
      for (let e3 = 1; e3 < i2; e3++) {
        const n3 = Math.sqrt(this._sigmas[e3] * this._sigmas[e3] - this._sigmas[e3 - 1] * this._sigmas[e3 - 1]), r2 = Da[(i2 - e3 - 1) % Da.length];
        this._blur(t3, e3 - 1, e3, n3, r2);
      }
      e2.autoClear = n2;
    }
    _blur(t3, e2, n2, i2, r2) {
      const s2 = this._pingPongRenderTarget;
      this._halfBlur(t3, s2, e2, n2, i2, "latitudinal", r2), this._halfBlur(s2, t3, n2, n2, i2, "longitudinal", r2);
    }
    _halfBlur(t3, e2, n2, i2, r2, s2, a2) {
      const o2 = this._renderer, l = this._blurMaterial;
      "latitudinal" !== s2 && "longitudinal" !== s2 && console.error("blur direction must be either latitudinal or longitudinal!");
      const c2 = new Bs(this._lodPlanes[i2], l), h2 = l.uniforms, u3 = this._sizeLods[n2] - 1, d2 = isFinite(r2) ? Math.PI / (2 * u3) : 2 * Math.PI / 39, p3 = r2 / d2, m2 = isFinite(r2) ? 1 + Math.floor(3 * p3) : wa;
      m2 > wa && console.warn(`sigmaRadians, ${r2}, is too large and will clip, as it requested ${m2} samples when the maximum is set to 20`);
      const f = [];
      let g3 = 0;
      for (let t4 = 0; t4 < wa; ++t4) {
        const e3 = t4 / p3, n3 = Math.exp(-e3 * e3 / 2);
        f.push(n3), 0 === t4 ? g3 += n3 : t4 < m2 && (g3 += 2 * n3);
      }
      for (let t4 = 0; t4 < f.length; t4++) f[t4] = f[t4] / g3;
      h2.envMap.value = t3.texture, h2.samples.value = m2, h2.weights.value = f, h2.latitudinal.value = "latitudinal" === s2, a2 && (h2.poleAxis.value = a2);
      const { _lodMax: v2 } = this;
      h2.dTheta.value = d2, h2.mipInt.value = v2 - n2;
      const _2 = this._sizeLods[i2];
      Fa(e2, 3 * _2 * (i2 > v2 - 4 ? i2 - v2 + 4 : 0), 4 * (this._cubeSize - _2), 3 * _2, 2 * _2), o2.setRenderTarget(e2), o2.render(c2, Ea);
    }
  };
  function Oa(t3, e2, n2) {
    const i2 = new bi(t3, e2, n2);
    return i2.texture.mapping = dt, i2.texture.name = "PMREM.cubeUv", i2.scissorTest = true, i2;
  }
  function Fa(t3, e2, n2, i2, r2) {
    t3.viewport.set(e2, n2, i2, r2), t3.scissor.set(e2, n2, i2, r2);
  }
  function Ba() {
    return new Xs({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: ka(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n\n			#include <common>\n\n			void main() {\n\n				vec3 outputDirection = normalize( vOutputDirection );\n				vec2 uv = equirectUv( outputDirection );\n\n				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n			}\n		", blending: 0, depthTest: false, depthWrite: false });
  }
  function za() {
    return new Xs({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: ka(), fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			uniform float flipEnvMap;\n\n			varying vec3 vOutputDirection;\n\n			uniform samplerCube envMap;\n\n			void main() {\n\n				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n			}\n		", blending: 0, depthTest: false, depthWrite: false });
  }
  function ka() {
    return "\n\n		precision mediump float;\n		precision mediump int;\n\n		attribute float faceIndex;\n\n		varying vec3 vOutputDirection;\n\n		// RH coordinate system; PMREM face-indexing convention\n		vec3 getDirection( vec2 uv, float face ) {\n\n			uv = 2.0 * uv - 1.0;\n\n			vec3 direction = vec3( uv, 1.0 );\n\n			if ( face == 0.0 ) {\n\n				direction = direction.zyx; // ( 1, v, u ) pos x\n\n			} else if ( face == 1.0 ) {\n\n				direction = direction.xzy;\n				direction.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n			} else if ( face == 2.0 ) {\n\n				direction.x *= -1.0; // ( -u, v, 1 ) pos z\n\n			} else if ( face == 3.0 ) {\n\n				direction = direction.zyx;\n				direction.xz *= -1.0; // ( -1, v, -u ) neg x\n\n			} else if ( face == 4.0 ) {\n\n				direction = direction.xzy;\n				direction.xy *= -1.0; // ( -u, -1, v ) neg y\n\n			} else if ( face == 5.0 ) {\n\n				direction.z *= -1.0; // ( u, v, -1 ) neg z\n\n			}\n\n			return direction;\n\n		}\n\n		void main() {\n\n			vOutputDirection = getDirection( uv, faceIndex );\n			gl_Position = vec4( position, 1.0 );\n\n		}\n	";
  }
  function Va(t3) {
    let e2 = /* @__PURE__ */ new WeakMap(), n2 = null;
    function i2(t4) {
      const n3 = t4.target;
      n3.removeEventListener("dispose", i2);
      const r2 = e2.get(n3);
      void 0 !== r2 && (e2.delete(n3), r2.dispose());
    }
    return { get: function(r2) {
      if (r2 && r2.isTexture) {
        const s2 = r2.mapping, a2 = s2 === ht || s2 === ut, o2 = s2 === lt || s2 === ct;
        if (a2 || o2) {
          let s3 = e2.get(r2);
          const l = void 0 !== s3 ? s3.texture.pmremVersion : 0;
          if (r2.isRenderTargetTexture && r2.pmremVersion !== l) return null === n2 && (n2 = new Na(t3)), s3 = a2 ? n2.fromEquirectangular(r2, s3) : n2.fromCubemap(r2, s3), s3.texture.pmremVersion = r2.pmremVersion, e2.set(r2, s3), s3.texture;
          if (void 0 !== s3) return s3.texture;
          {
            const l2 = r2.image;
            return a2 && l2 && l2.height > 0 || o2 && l2 && function(t4) {
              let e3 = 0;
              const n3 = 6;
              for (let i3 = 0; i3 < n3; i3++) void 0 !== t4[i3] && e3++;
              return e3 === n3;
            }(l2) ? (null === n2 && (n2 = new Na(t3)), s3 = a2 ? n2.fromEquirectangular(r2) : n2.fromCubemap(r2), s3.texture.pmremVersion = r2.pmremVersion, e2.set(r2, s3), r2.addEventListener("dispose", i2), s3.texture) : null;
          }
        }
      }
      return r2;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap(), null !== n2 && (n2.dispose(), n2 = null);
    } };
  }
  function Ha(t3) {
    const e2 = {};
    function n2(n3) {
      if (void 0 !== e2[n3]) return e2[n3];
      let i2;
      switch (n3) {
        case "WEBGL_depth_texture":
          i2 = t3.getExtension("WEBGL_depth_texture") || t3.getExtension("MOZ_WEBGL_depth_texture") || t3.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          i2 = t3.getExtension("EXT_texture_filter_anisotropic") || t3.getExtension("MOZ_EXT_texture_filter_anisotropic") || t3.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          i2 = t3.getExtension("WEBGL_compressed_texture_s3tc") || t3.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || t3.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          i2 = t3.getExtension("WEBGL_compressed_texture_pvrtc") || t3.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          i2 = t3.getExtension(n3);
      }
      return e2[n3] = i2, i2;
    }
    return { has: function(t4) {
      return null !== n2(t4);
    }, init: function() {
      n2("EXT_color_buffer_float"), n2("WEBGL_clip_cull_distance"), n2("OES_texture_float_linear"), n2("EXT_color_buffer_half_float"), n2("WEBGL_multisampled_render_to_texture"), n2("WEBGL_render_shared_exponent");
    }, get: function(t4) {
      const e3 = n2(t4);
      return null === e3 && si("THREE.WebGLRenderer: " + t4 + " extension not supported."), e3;
    } };
  }
  function Ga(t3, e2, n2, i2) {
    const r2 = {}, s2 = /* @__PURE__ */ new WeakMap();
    function a2(t4) {
      const o3 = t4.target;
      null !== o3.index && e2.remove(o3.index);
      for (const t5 in o3.attributes) e2.remove(o3.attributes[t5]);
      for (const t5 in o3.morphAttributes) {
        const n3 = o3.morphAttributes[t5];
        for (let t6 = 0, i3 = n3.length; t6 < i3; t6++) e2.remove(n3[t6]);
      }
      o3.removeEventListener("dispose", a2), delete r2[o3.id];
      const l = s2.get(o3);
      l && (e2.remove(l), s2.delete(o3)), i2.releaseStatesOfGeometry(o3), true === o3.isInstancedBufferGeometry && delete o3._maxInstanceCount, n2.memory.geometries--;
    }
    function o2(t4) {
      const n3 = [], i3 = t4.index, r3 = t4.attributes.position;
      let a3 = 0;
      if (null !== i3) {
        const t5 = i3.array;
        a3 = i3.version;
        for (let e3 = 0, i4 = t5.length; e3 < i4; e3 += 3) {
          const i5 = t5[e3 + 0], r4 = t5[e3 + 1], s3 = t5[e3 + 2];
          n3.push(i5, r4, r4, s3, s3, i5);
        }
      } else {
        if (void 0 === r3) return;
        {
          const t5 = r3.array;
          a3 = r3.version;
          for (let e3 = 0, i4 = t5.length / 3 - 1; e3 < i4; e3 += 3) {
            const t6 = e3 + 0, i5 = e3 + 1, r4 = e3 + 2;
            n3.push(t6, i5, i5, r4, r4, t6);
          }
        }
      }
      const o3 = new (Qn(n3) ? gs : ms)(n3, 1);
      o3.version = a3;
      const l = s2.get(t4);
      l && e2.remove(l), s2.set(t4, o3);
    }
    return { get: function(t4, e3) {
      return true === r2[e3.id] || (e3.addEventListener("dispose", a2), r2[e3.id] = true, n2.memory.geometries++), e3;
    }, update: function(n3) {
      const i3 = n3.attributes;
      for (const n4 in i3) e2.update(i3[n4], t3.ARRAY_BUFFER);
      const r3 = n3.morphAttributes;
      for (const n4 in r3) {
        const i4 = r3[n4];
        for (let n5 = 0, r4 = i4.length; n5 < r4; n5++) e2.update(i4[n5], t3.ARRAY_BUFFER);
      }
    }, getWireframeAttribute: function(t4) {
      const e3 = s2.get(t4);
      if (e3) {
        const n3 = t4.index;
        null !== n3 && e3.version < n3.version && o2(t4);
      } else o2(t4);
      return s2.get(t4);
    } };
  }
  function Wa(t3, e2, n2) {
    let i2, r2, s2;
    function a2(e3, a3, o2) {
      0 !== o2 && (t3.drawElementsInstanced(i2, a3, r2, e3 * s2, o2), n2.update(a3, i2, o2));
    }
    this.setMode = function(t4) {
      i2 = t4;
    }, this.setIndex = function(t4) {
      r2 = t4.type, s2 = t4.bytesPerElement;
    }, this.render = function(e3, a3) {
      t3.drawElements(i2, a3, r2, e3 * s2), n2.update(a3, i2, 1);
    }, this.renderInstances = a2, this.renderMultiDraw = function(t4, s3, a3) {
      if (0 === a3) return;
      e2.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i2, s3, 0, r2, t4, 0, a3);
      let o2 = 0;
      for (let t5 = 0; t5 < a3; t5++) o2 += s3[t5];
      n2.update(o2, i2, 1);
    }, this.renderMultiDrawInstances = function(t4, o2, l, c2) {
      if (0 === l) return;
      const h2 = e2.get("WEBGL_multi_draw");
      if (null === h2) for (let e3 = 0; e3 < t4.length; e3++) a2(t4[e3] / s2, o2[e3], c2[e3]);
      else {
        h2.multiDrawElementsInstancedWEBGL(i2, o2, 0, r2, t4, 0, c2, 0, l);
        let e3 = 0;
        for (let t5 = 0; t5 < l; t5++) e3 += o2[t5] * c2[t5];
        n2.update(e3, i2, 1);
      }
    };
  }
  function Xa(t3) {
    const e2 = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    return { memory: { geometries: 0, textures: 0 }, render: e2, programs: null, autoReset: true, reset: function() {
      e2.calls = 0, e2.triangles = 0, e2.points = 0, e2.lines = 0;
    }, update: function(n2, i2, r2) {
      switch (e2.calls++, i2) {
        case t3.TRIANGLES:
          e2.triangles += r2 * (n2 / 3);
          break;
        case t3.LINES:
          e2.lines += r2 * (n2 / 2);
          break;
        case t3.LINE_STRIP:
          e2.lines += r2 * (n2 - 1);
          break;
        case t3.LINE_LOOP:
          e2.lines += r2 * n2;
          break;
        case t3.POINTS:
          e2.points += r2 * n2;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", i2);
      }
    } };
  }
  function ja(t3, e2, n2) {
    const i2 = /* @__PURE__ */ new WeakMap(), r2 = new Mi();
    return { update: function(s2, a2, o2) {
      const l = s2.morphTargetInfluences, c2 = a2.morphAttributes.position || a2.morphAttributes.normal || a2.morphAttributes.color, h2 = void 0 !== c2 ? c2.length : 0;
      let u3 = i2.get(a2);
      if (void 0 === u3 || u3.count !== h2) {
        let T2 = function() {
          S4.dispose(), i2.delete(a2), a2.removeEventListener("dispose", T2);
        };
        void 0 !== u3 && u3.texture.dispose();
        const d2 = void 0 !== a2.morphAttributes.position, p3 = void 0 !== a2.morphAttributes.normal, m2 = void 0 !== a2.morphAttributes.color, f = a2.morphAttributes.position || [], g3 = a2.morphAttributes.normal || [], v2 = a2.morphAttributes.color || [];
        let _2 = 0;
        true === d2 && (_2 = 1), true === p3 && (_2 = 2), true === m2 && (_2 = 3);
        let x2 = a2.attributes.position.count * _2, y3 = 1;
        x2 > e2.maxTextureSize && (y3 = Math.ceil(x2 / e2.maxTextureSize), x2 = e2.maxTextureSize);
        const M3 = new Float32Array(x2 * y3 * 4 * h2), S4 = new Ti(M3, x2, y3, h2);
        S4.type = Lt, S4.needsUpdate = true;
        const b2 = 4 * _2;
        for (let w3 = 0; w3 < h2; w3++) {
          const E3 = f[w3], A3 = g3[w3], R4 = v2[w3], C3 = x2 * y3 * 4 * w3;
          for (let I3 = 0; I3 < E3.count; I3++) {
            const P4 = I3 * b2;
            true === d2 && (r2.fromBufferAttribute(E3, I3), M3[C3 + P4 + 0] = r2.x, M3[C3 + P4 + 1] = r2.y, M3[C3 + P4 + 2] = r2.z, M3[C3 + P4 + 3] = 0), true === p3 && (r2.fromBufferAttribute(A3, I3), M3[C3 + P4 + 4] = r2.x, M3[C3 + P4 + 5] = r2.y, M3[C3 + P4 + 6] = r2.z, M3[C3 + P4 + 7] = 0), true === m2 && (r2.fromBufferAttribute(R4, I3), M3[C3 + P4 + 8] = r2.x, M3[C3 + P4 + 9] = r2.y, M3[C3 + P4 + 10] = r2.z, M3[C3 + P4 + 11] = 4 === R4.itemSize ? r2.w : 1);
          }
        }
        u3 = { count: h2, texture: S4, size: new Jn(x2, y3) }, i2.set(a2, u3), a2.addEventListener("dispose", T2);
      }
      if (true === s2.isInstancedMesh && null !== s2.morphTexture) o2.getUniforms().setValue(t3, "morphTexture", s2.morphTexture, n2);
      else {
        let L3 = 0;
        for (let D3 = 0; D3 < l.length; D3++) L3 += l[D3];
        const U3 = a2.morphTargetsRelative ? 1 : 1 - L3;
        o2.getUniforms().setValue(t3, "morphTargetBaseInfluence", U3), o2.getUniforms().setValue(t3, "morphTargetInfluences", l);
      }
      o2.getUniforms().setValue(t3, "morphTargetsTexture", u3.texture, n2), o2.getUniforms().setValue(t3, "morphTargetsTextureSize", u3.size);
    } };
  }
  function qa(t3, e2, n2, i2) {
    let r2 = /* @__PURE__ */ new WeakMap();
    function s2(t4) {
      const e3 = t4.target;
      e3.removeEventListener("dispose", s2), n2.remove(e3.instanceMatrix), null !== e3.instanceColor && n2.remove(e3.instanceColor);
    }
    return { update: function(a2) {
      const o2 = i2.render.frame, l = a2.geometry, c2 = e2.get(a2, l);
      if (r2.get(c2) !== o2 && (e2.update(c2), r2.set(c2, o2)), a2.isInstancedMesh && (false === a2.hasEventListener("dispose", s2) && a2.addEventListener("dispose", s2), r2.get(a2) !== o2 && (n2.update(a2.instanceMatrix, t3.ARRAY_BUFFER), null !== a2.instanceColor && n2.update(a2.instanceColor, t3.ARRAY_BUFFER), r2.set(a2, o2))), a2.isSkinnedMesh) {
        const t4 = a2.skeleton;
        r2.get(t4) !== o2 && (t4.update(), r2.set(t4, o2));
      }
      return c2;
    }, dispose: function() {
      r2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  var Ya = class extends yi {
    constructor(t3, e2, n2, i2, r2, s2, a2, o2, l, c2 = 1026) {
      if (c2 !== Gt && c2 !== Wt) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      void 0 === n2 && c2 === Gt && (n2 = Pt), void 0 === n2 && c2 === Wt && (n2 = Ot), super(null, i2, r2, s2, a2, o2, c2, n2, l), this.isDepthTexture = true, this.image = { width: t3, height: e2 }, this.magFilter = void 0 !== a2 ? a2 : gt, this.minFilter = void 0 !== o2 ? o2 : gt, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
    }
    copy(t3) {
      return super.copy(t3), this.compareFunction = t3.compareFunction, this;
    }
    toJSON(t3) {
      const e2 = super.toJSON(t3);
      return null !== this.compareFunction && (e2.compareFunction = this.compareFunction), e2;
    }
  };
  var Za = new yi();
  var Ja = new Ya(1, 1);
  var Ka = new Ti();
  var $a = new Ei();
  var Qa = new Qs();
  var to = [];
  var eo = [];
  var no = new Float32Array(16);
  var io = new Float32Array(9);
  var ro = new Float32Array(4);
  function so(t3, e2, n2) {
    const i2 = t3[0];
    if (i2 <= 0 || i2 > 0) return t3;
    const r2 = e2 * n2;
    let s2 = to[r2];
    if (void 0 === s2 && (s2 = new Float32Array(r2), to[r2] = s2), 0 !== e2) {
      i2.toArray(s2, 0);
      for (let i3 = 1, r3 = 0; i3 !== e2; ++i3) r3 += n2, t3[i3].toArray(s2, r3);
    }
    return s2;
  }
  function ao(t3, e2) {
    if (t3.length !== e2.length) return false;
    for (let n2 = 0, i2 = t3.length; n2 < i2; n2++) if (t3[n2] !== e2[n2]) return false;
    return true;
  }
  function oo(t3, e2) {
    for (let n2 = 0, i2 = e2.length; n2 < i2; n2++) t3[n2] = e2[n2];
  }
  function lo(t3, e2) {
    let n2 = eo[e2];
    void 0 === n2 && (n2 = new Int32Array(e2), eo[e2] = n2);
    for (let i2 = 0; i2 !== e2; ++i2) n2[i2] = t3.allocateTextureUnit();
    return n2;
  }
  function co(t3, e2) {
    const n2 = this.cache;
    n2[0] !== e2 && (t3.uniform1f(this.addr, e2), n2[0] = e2);
  }
  function ho(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y || (t3.uniform2f(this.addr, e2.x, e2.y), n2[0] = e2.x, n2[1] = e2.y);
    else {
      if (ao(n2, e2)) return;
      t3.uniform2fv(this.addr, e2), oo(n2, e2);
    }
  }
  function uo(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z || (t3.uniform3f(this.addr, e2.x, e2.y, e2.z), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z);
    else if (void 0 !== e2.r) n2[0] === e2.r && n2[1] === e2.g && n2[2] === e2.b || (t3.uniform3f(this.addr, e2.r, e2.g, e2.b), n2[0] = e2.r, n2[1] = e2.g, n2[2] = e2.b);
    else {
      if (ao(n2, e2)) return;
      t3.uniform3fv(this.addr, e2), oo(n2, e2);
    }
  }
  function po(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z && n2[3] === e2.w || (t3.uniform4f(this.addr, e2.x, e2.y, e2.z, e2.w), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z, n2[3] = e2.w);
    else {
      if (ao(n2, e2)) return;
      t3.uniform4fv(this.addr, e2), oo(n2, e2);
    }
  }
  function mo(t3, e2) {
    const n2 = this.cache, i2 = e2.elements;
    if (void 0 === i2) {
      if (ao(n2, e2)) return;
      t3.uniformMatrix2fv(this.addr, false, e2), oo(n2, e2);
    } else {
      if (ao(n2, i2)) return;
      ro.set(i2), t3.uniformMatrix2fv(this.addr, false, ro), oo(n2, i2);
    }
  }
  function fo(t3, e2) {
    const n2 = this.cache, i2 = e2.elements;
    if (void 0 === i2) {
      if (ao(n2, e2)) return;
      t3.uniformMatrix3fv(this.addr, false, e2), oo(n2, e2);
    } else {
      if (ao(n2, i2)) return;
      io.set(i2), t3.uniformMatrix3fv(this.addr, false, io), oo(n2, i2);
    }
  }
  function go(t3, e2) {
    const n2 = this.cache, i2 = e2.elements;
    if (void 0 === i2) {
      if (ao(n2, e2)) return;
      t3.uniformMatrix4fv(this.addr, false, e2), oo(n2, e2);
    } else {
      if (ao(n2, i2)) return;
      no.set(i2), t3.uniformMatrix4fv(this.addr, false, no), oo(n2, i2);
    }
  }
  function vo(t3, e2) {
    const n2 = this.cache;
    n2[0] !== e2 && (t3.uniform1i(this.addr, e2), n2[0] = e2);
  }
  function _o(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y || (t3.uniform2i(this.addr, e2.x, e2.y), n2[0] = e2.x, n2[1] = e2.y);
    else {
      if (ao(n2, e2)) return;
      t3.uniform2iv(this.addr, e2), oo(n2, e2);
    }
  }
  function xo(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z || (t3.uniform3i(this.addr, e2.x, e2.y, e2.z), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z);
    else {
      if (ao(n2, e2)) return;
      t3.uniform3iv(this.addr, e2), oo(n2, e2);
    }
  }
  function yo(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z && n2[3] === e2.w || (t3.uniform4i(this.addr, e2.x, e2.y, e2.z, e2.w), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z, n2[3] = e2.w);
    else {
      if (ao(n2, e2)) return;
      t3.uniform4iv(this.addr, e2), oo(n2, e2);
    }
  }
  function Mo(t3, e2) {
    const n2 = this.cache;
    n2[0] !== e2 && (t3.uniform1ui(this.addr, e2), n2[0] = e2);
  }
  function So(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y || (t3.uniform2ui(this.addr, e2.x, e2.y), n2[0] = e2.x, n2[1] = e2.y);
    else {
      if (ao(n2, e2)) return;
      t3.uniform2uiv(this.addr, e2), oo(n2, e2);
    }
  }
  function bo(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z || (t3.uniform3ui(this.addr, e2.x, e2.y, e2.z), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z);
    else {
      if (ao(n2, e2)) return;
      t3.uniform3uiv(this.addr, e2), oo(n2, e2);
    }
  }
  function To(t3, e2) {
    const n2 = this.cache;
    if (void 0 !== e2.x) n2[0] === e2.x && n2[1] === e2.y && n2[2] === e2.z && n2[3] === e2.w || (t3.uniform4ui(this.addr, e2.x, e2.y, e2.z, e2.w), n2[0] = e2.x, n2[1] = e2.y, n2[2] = e2.z, n2[3] = e2.w);
    else {
      if (ao(n2, e2)) return;
      t3.uniform4uiv(this.addr, e2), oo(n2, e2);
    }
  }
  function wo(t3, e2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    let s2;
    i2[0] !== r2 && (t3.uniform1i(this.addr, r2), i2[0] = r2), this.type === t3.SAMPLER_2D_SHADOW ? (Ja.compareFunction = 515, s2 = Ja) : s2 = Za, n2.setTexture2D(e2 || s2, r2);
  }
  function Eo(t3, e2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    i2[0] !== r2 && (t3.uniform1i(this.addr, r2), i2[0] = r2), n2.setTexture3D(e2 || $a, r2);
  }
  function Ao(t3, e2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    i2[0] !== r2 && (t3.uniform1i(this.addr, r2), i2[0] = r2), n2.setTextureCube(e2 || Qa, r2);
  }
  function Ro(t3, e2, n2) {
    const i2 = this.cache, r2 = n2.allocateTextureUnit();
    i2[0] !== r2 && (t3.uniform1i(this.addr, r2), i2[0] = r2), n2.setTexture2DArray(e2 || Ka, r2);
  }
  function Co(t3, e2) {
    t3.uniform1fv(this.addr, e2);
  }
  function Io(t3, e2) {
    const n2 = so(e2, this.size, 2);
    t3.uniform2fv(this.addr, n2);
  }
  function Po(t3, e2) {
    const n2 = so(e2, this.size, 3);
    t3.uniform3fv(this.addr, n2);
  }
  function Lo(t3, e2) {
    const n2 = so(e2, this.size, 4);
    t3.uniform4fv(this.addr, n2);
  }
  function Uo(t3, e2) {
    const n2 = so(e2, this.size, 4);
    t3.uniformMatrix2fv(this.addr, false, n2);
  }
  function Do(t3, e2) {
    const n2 = so(e2, this.size, 9);
    t3.uniformMatrix3fv(this.addr, false, n2);
  }
  function No(t3, e2) {
    const n2 = so(e2, this.size, 16);
    t3.uniformMatrix4fv(this.addr, false, n2);
  }
  function Oo(t3, e2) {
    t3.uniform1iv(this.addr, e2);
  }
  function Fo(t3, e2) {
    t3.uniform2iv(this.addr, e2);
  }
  function Bo(t3, e2) {
    t3.uniform3iv(this.addr, e2);
  }
  function zo(t3, e2) {
    t3.uniform4iv(this.addr, e2);
  }
  function ko(t3, e2) {
    t3.uniform1uiv(this.addr, e2);
  }
  function Vo(t3, e2) {
    t3.uniform2uiv(this.addr, e2);
  }
  function Ho(t3, e2) {
    t3.uniform3uiv(this.addr, e2);
  }
  function Go(t3, e2) {
    t3.uniform4uiv(this.addr, e2);
  }
  function Wo(t3, e2, n2) {
    const i2 = this.cache, r2 = e2.length, s2 = lo(n2, r2);
    ao(i2, s2) || (t3.uniform1iv(this.addr, s2), oo(i2, s2));
    for (let t4 = 0; t4 !== r2; ++t4) n2.setTexture2D(e2[t4] || Za, s2[t4]);
  }
  function Xo(t3, e2, n2) {
    const i2 = this.cache, r2 = e2.length, s2 = lo(n2, r2);
    ao(i2, s2) || (t3.uniform1iv(this.addr, s2), oo(i2, s2));
    for (let t4 = 0; t4 !== r2; ++t4) n2.setTexture3D(e2[t4] || $a, s2[t4]);
  }
  function jo(t3, e2, n2) {
    const i2 = this.cache, r2 = e2.length, s2 = lo(n2, r2);
    ao(i2, s2) || (t3.uniform1iv(this.addr, s2), oo(i2, s2));
    for (let t4 = 0; t4 !== r2; ++t4) n2.setTextureCube(e2[t4] || Qa, s2[t4]);
  }
  function qo(t3, e2, n2) {
    const i2 = this.cache, r2 = e2.length, s2 = lo(n2, r2);
    ao(i2, s2) || (t3.uniform1iv(this.addr, s2), oo(i2, s2));
    for (let t4 = 0; t4 !== r2; ++t4) n2.setTexture2DArray(e2[t4] || Ka, s2[t4]);
  }
  var Yo = class {
    constructor(t3, e2, n2) {
      this.id = t3, this.addr = n2, this.cache = [], this.type = e2.type, this.setValue = function(t4) {
        switch (t4) {
          case 5126:
            return co;
          case 35664:
            return ho;
          case 35665:
            return uo;
          case 35666:
            return po;
          case 35674:
            return mo;
          case 35675:
            return fo;
          case 35676:
            return go;
          case 5124:
          case 35670:
            return vo;
          case 35667:
          case 35671:
            return _o;
          case 35668:
          case 35672:
            return xo;
          case 35669:
          case 35673:
            return yo;
          case 5125:
            return Mo;
          case 36294:
            return So;
          case 36295:
            return bo;
          case 36296:
            return To;
          case 35678:
          case 36198:
          case 36298:
          case 36306:
          case 35682:
            return wo;
          case 35679:
          case 36299:
          case 36307:
            return Eo;
          case 35680:
          case 36300:
          case 36308:
          case 36293:
            return Ao;
          case 36289:
          case 36303:
          case 36311:
          case 36292:
            return Ro;
        }
      }(e2.type);
    }
  };
  var Zo = class {
    constructor(t3, e2, n2) {
      this.id = t3, this.addr = n2, this.cache = [], this.type = e2.type, this.size = e2.size, this.setValue = function(t4) {
        switch (t4) {
          case 5126:
            return Co;
          case 35664:
            return Io;
          case 35665:
            return Po;
          case 35666:
            return Lo;
          case 35674:
            return Uo;
          case 35675:
            return Do;
          case 35676:
            return No;
          case 5124:
          case 35670:
            return Oo;
          case 35667:
          case 35671:
            return Fo;
          case 35668:
          case 35672:
            return Bo;
          case 35669:
          case 35673:
            return zo;
          case 5125:
            return ko;
          case 36294:
            return Vo;
          case 36295:
            return Ho;
          case 36296:
            return Go;
          case 35678:
          case 36198:
          case 36298:
          case 36306:
          case 35682:
            return Wo;
          case 35679:
          case 36299:
          case 36307:
            return Xo;
          case 35680:
          case 36300:
          case 36308:
          case 36293:
            return jo;
          case 36289:
          case 36303:
          case 36311:
          case 36292:
            return qo;
        }
      }(e2.type);
    }
  };
  var Jo = class {
    constructor(t3) {
      this.id = t3, this.seq = [], this.map = {};
    }
    setValue(t3, e2, n2) {
      const i2 = this.seq;
      for (let r2 = 0, s2 = i2.length; r2 !== s2; ++r2) {
        const s3 = i2[r2];
        s3.setValue(t3, e2[s3.id], n2);
      }
    }
  };
  var Ko = /(\w+)(\])?(\[|\.)?/g;
  function $o(t3, e2) {
    t3.seq.push(e2), t3.map[e2.id] = e2;
  }
  function Qo(t3, e2, n2) {
    const i2 = t3.name, r2 = i2.length;
    for (Ko.lastIndex = 0; ; ) {
      const s2 = Ko.exec(i2), a2 = Ko.lastIndex;
      let o2 = s2[1];
      const l = "]" === s2[2], c2 = s2[3];
      if (l && (o2 |= 0), void 0 === c2 || "[" === c2 && a2 + 2 === r2) {
        $o(n2, void 0 === c2 ? new Yo(o2, t3, e2) : new Zo(o2, t3, e2));
        break;
      }
      {
        let t4 = n2.map[o2];
        void 0 === t4 && (t4 = new Jo(o2), $o(n2, t4)), n2 = t4;
      }
    }
  }
  var tl = class {
    constructor(t3, e2) {
      this.seq = [], this.map = {};
      const n2 = t3.getProgramParameter(e2, t3.ACTIVE_UNIFORMS);
      for (let i2 = 0; i2 < n2; ++i2) {
        const n3 = t3.getActiveUniform(e2, i2);
        Qo(n3, t3.getUniformLocation(e2, n3.name), this);
      }
    }
    setValue(t3, e2, n2, i2) {
      const r2 = this.map[e2];
      void 0 !== r2 && r2.setValue(t3, n2, i2);
    }
    setOptional(t3, e2, n2) {
      const i2 = e2[n2];
      void 0 !== i2 && this.setValue(t3, n2, i2);
    }
    static upload(t3, e2, n2, i2) {
      for (let r2 = 0, s2 = e2.length; r2 !== s2; ++r2) {
        const s3 = e2[r2], a2 = n2[s3.id];
        false !== a2.needsUpdate && s3.setValue(t3, a2.value, i2);
      }
    }
    static seqWithValue(t3, e2) {
      const n2 = [];
      for (let i2 = 0, r2 = t3.length; i2 !== r2; ++i2) {
        const r3 = t3[i2];
        r3.id in e2 && n2.push(r3);
      }
      return n2;
    }
  };
  function el(t3, e2, n2) {
    const i2 = t3.createShader(e2);
    return t3.shaderSource(i2, n2), t3.compileShader(i2), i2;
  }
  var nl = 0;
  var il = new Kn();
  function rl(t3, e2, n2) {
    const i2 = t3.getShaderParameter(e2, t3.COMPILE_STATUS), r2 = t3.getShaderInfoLog(e2).trim();
    if (i2 && "" === r2) return "";
    const s2 = /ERROR: 0:(\d+)/.exec(r2);
    if (s2) {
      const i3 = parseInt(s2[1]);
      return n2.toUpperCase() + "\n\n" + r2 + "\n\n" + function(t4, e3) {
        const n3 = t4.split("\n"), i4 = [], r3 = Math.max(e3 - 6, 0), s3 = Math.min(e3 + 6, n3.length);
        for (let t5 = r3; t5 < s3; t5++) {
          const r4 = t5 + 1;
          i4.push(`${r4 === e3 ? ">" : " "} ${r4}: ${n3[t5]}`);
        }
        return i4.join("\n");
      }(t3.getShaderSource(e2), i3);
    }
    return r2;
  }
  function sl(t3, e2) {
    const n2 = function(t4) {
      ai._getMatrix(il, ai.workingColorSpace, t4);
      const e3 = `mat3( ${il.elements.map((t5) => t5.toFixed(4))} )`;
      switch (ai.getTransfer(t4)) {
        case $e:
          return [e3, "LinearTransferOETF"];
        case Qe:
          return [e3, "sRGBTransferOETF"];
        default:
          return console.warn("THREE.WebGLProgram: Unsupported color space: ", t4), [e3, "LinearTransferOETF"];
      }
    }(e2);
    return [`vec4 ${t3}( vec4 value ) {`, `	return ${n2[1]}( vec4( value.rgb * ${n2[0]}, value.a ) );`, "}"].join("\n");
  }
  function al(t3, e2) {
    let n2;
    switch (e2) {
      case 1:
        n2 = "Linear";
        break;
      case 2:
        n2 = "Reinhard";
        break;
      case 3:
        n2 = "Cineon";
        break;
      case 4:
        n2 = "ACESFilmic";
        break;
      case 6:
        n2 = "AgX";
        break;
      case 7:
        n2 = "Neutral";
        break;
      case 5:
        n2 = "Custom";
        break;
      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e2), n2 = "Linear";
    }
    return "vec3 " + t3 + "( vec3 color ) { return " + n2 + "ToneMapping( color ); }";
  }
  var ol = new Ci();
  function ll() {
    ai.getLuminanceCoefficients(ol);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${ol.x.toFixed(4)}, ${ol.y.toFixed(4)}, ${ol.z.toFixed(4)} );`, "	return dot( weights, rgb );", "}"].join("\n");
  }
  function cl(t3) {
    return "" !== t3;
  }
  function hl(t3, e2) {
    const n2 = e2.numSpotLightShadows + e2.numSpotLightMaps - e2.numSpotLightShadowsWithMaps;
    return t3.replace(/NUM_DIR_LIGHTS/g, e2.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e2.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e2.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n2).replace(/NUM_RECT_AREA_LIGHTS/g, e2.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e2.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e2.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e2.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e2.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e2.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e2.numPointLightShadows);
  }
  function ul(t3, e2) {
    return t3.replace(/NUM_CLIPPING_PLANES/g, e2.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e2.numClippingPlanes - e2.numClipIntersection);
  }
  var dl = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function pl(t3) {
    return t3.replace(dl, fl);
  }
  var ml = /* @__PURE__ */ new Map();
  function fl(t3, e2) {
    let n2 = ua[e2];
    if (void 0 === n2) {
      const t4 = ml.get(e2);
      if (void 0 === t4) throw new Error("Can not resolve #include <" + e2 + ">");
      n2 = ua[t4], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e2, t4);
    }
    return pl(n2);
  }
  var gl = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function vl(t3) {
    return t3.replace(gl, _l);
  }
  function _l(t3, e2, n2, i2) {
    let r2 = "";
    for (let t4 = parseInt(e2); t4 < parseInt(n2); t4++) r2 += i2.replace(/\[\s*i\s*\]/g, "[ " + t4 + " ]").replace(/UNROLLED_LOOP_INDEX/g, t4);
    return r2;
  }
  function xl(t3) {
    let e2 = `precision ${t3.precision} float;
	precision ${t3.precision} int;
	precision ${t3.precision} sampler2D;
	precision ${t3.precision} samplerCube;
	precision ${t3.precision} sampler3D;
	precision ${t3.precision} sampler2DArray;
	precision ${t3.precision} sampler2DShadow;
	precision ${t3.precision} samplerCubeShadow;
	precision ${t3.precision} sampler2DArrayShadow;
	precision ${t3.precision} isampler2D;
	precision ${t3.precision} isampler3D;
	precision ${t3.precision} isamplerCube;
	precision ${t3.precision} isampler2DArray;
	precision ${t3.precision} usampler2D;
	precision ${t3.precision} usampler3D;
	precision ${t3.precision} usamplerCube;
	precision ${t3.precision} usampler2DArray;
	`;
    return "highp" === t3.precision ? e2 += "\n#define HIGH_PRECISION" : "mediump" === t3.precision ? e2 += "\n#define MEDIUM_PRECISION" : "lowp" === t3.precision && (e2 += "\n#define LOW_PRECISION"), e2;
  }
  function yl(t3, e2, n2, i2) {
    const r2 = t3.getContext(), s2 = n2.defines;
    let a2 = n2.vertexShader, o2 = n2.fragmentShader;
    const l = function(t4) {
      let e3 = "SHADOWMAP_TYPE_BASIC";
      return 1 === t4.shadowMapType ? e3 = "SHADOWMAP_TYPE_PCF" : 2 === t4.shadowMapType ? e3 = "SHADOWMAP_TYPE_PCF_SOFT" : 3 === t4.shadowMapType && (e3 = "SHADOWMAP_TYPE_VSM"), e3;
    }(n2), c2 = function(t4) {
      let e3 = "ENVMAP_TYPE_CUBE";
      if (t4.envMap) switch (t4.envMapMode) {
        case lt:
        case ct:
          e3 = "ENVMAP_TYPE_CUBE";
          break;
        case dt:
          e3 = "ENVMAP_TYPE_CUBE_UV";
      }
      return e3;
    }(n2), h2 = function(t4) {
      let e3 = "ENVMAP_MODE_REFLECTION";
      t4.envMap && t4.envMapMode === ct && (e3 = "ENVMAP_MODE_REFRACTION");
      return e3;
    }(n2), u3 = function(t4) {
      let e3 = "ENVMAP_BLENDING_NONE";
      if (t4.envMap) switch (t4.combine) {
        case 0:
          e3 = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case 1:
          e3 = "ENVMAP_BLENDING_MIX";
          break;
        case 2:
          e3 = "ENVMAP_BLENDING_ADD";
      }
      return e3;
    }(n2), d2 = function(t4) {
      const e3 = t4.envMapCubeUVHeight;
      if (null === e3) return null;
      const n3 = Math.log2(e3) - 2, i3 = 1 / e3;
      return { texelWidth: 1 / (3 * Math.max(Math.pow(2, n3), 112)), texelHeight: i3, maxMip: n3 };
    }(n2), p3 = function(t4) {
      return [t4.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", t4.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(cl).join("\n");
    }(n2), m2 = function(t4) {
      const e3 = [];
      for (const n3 in t4) {
        const i3 = t4[n3];
        false !== i3 && e3.push("#define " + n3 + " " + i3);
      }
      return e3.join("\n");
    }(s2), f = r2.createProgram();
    let g3, v2, _2 = n2.glslVersion ? "#version " + n2.glslVersion + "\n" : "";
    n2.isRawShaderMaterial ? (g3 = ["#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m2].filter(cl).join("\n"), g3.length > 0 && (g3 += "\n"), v2 = ["#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m2].filter(cl).join("\n"), v2.length > 0 && (v2 += "\n")) : (g3 = [xl(n2), "#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m2, n2.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", n2.batching ? "#define USE_BATCHING" : "", n2.batchingColor ? "#define USE_BATCHING_COLOR" : "", n2.instancing ? "#define USE_INSTANCING" : "", n2.instancingColor ? "#define USE_INSTANCING_COLOR" : "", n2.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", n2.useFog && n2.fog ? "#define USE_FOG" : "", n2.useFog && n2.fogExp2 ? "#define FOG_EXP2" : "", n2.map ? "#define USE_MAP" : "", n2.envMap ? "#define USE_ENVMAP" : "", n2.envMap ? "#define " + h2 : "", n2.lightMap ? "#define USE_LIGHTMAP" : "", n2.aoMap ? "#define USE_AOMAP" : "", n2.bumpMap ? "#define USE_BUMPMAP" : "", n2.normalMap ? "#define USE_NORMALMAP" : "", n2.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n2.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n2.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", n2.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n2.anisotropy ? "#define USE_ANISOTROPY" : "", n2.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n2.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n2.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n2.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n2.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n2.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n2.specularMap ? "#define USE_SPECULARMAP" : "", n2.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n2.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n2.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n2.metalnessMap ? "#define USE_METALNESSMAP" : "", n2.alphaMap ? "#define USE_ALPHAMAP" : "", n2.alphaHash ? "#define USE_ALPHAHASH" : "", n2.transmission ? "#define USE_TRANSMISSION" : "", n2.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n2.thicknessMap ? "#define USE_THICKNESSMAP" : "", n2.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n2.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n2.mapUv ? "#define MAP_UV " + n2.mapUv : "", n2.alphaMapUv ? "#define ALPHAMAP_UV " + n2.alphaMapUv : "", n2.lightMapUv ? "#define LIGHTMAP_UV " + n2.lightMapUv : "", n2.aoMapUv ? "#define AOMAP_UV " + n2.aoMapUv : "", n2.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n2.emissiveMapUv : "", n2.bumpMapUv ? "#define BUMPMAP_UV " + n2.bumpMapUv : "", n2.normalMapUv ? "#define NORMALMAP_UV " + n2.normalMapUv : "", n2.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n2.displacementMapUv : "", n2.metalnessMapUv ? "#define METALNESSMAP_UV " + n2.metalnessMapUv : "", n2.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n2.roughnessMapUv : "", n2.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n2.anisotropyMapUv : "", n2.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n2.clearcoatMapUv : "", n2.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n2.clearcoatNormalMapUv : "", n2.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n2.clearcoatRoughnessMapUv : "", n2.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n2.iridescenceMapUv : "", n2.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n2.iridescenceThicknessMapUv : "", n2.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n2.sheenColorMapUv : "", n2.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n2.sheenRoughnessMapUv : "", n2.specularMapUv ? "#define SPECULARMAP_UV " + n2.specularMapUv : "", n2.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n2.specularColorMapUv : "", n2.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n2.specularIntensityMapUv : "", n2.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n2.transmissionMapUv : "", n2.thicknessMapUv ? "#define THICKNESSMAP_UV " + n2.thicknessMapUv : "", n2.vertexTangents && false === n2.flatShading ? "#define USE_TANGENT" : "", n2.vertexColors ? "#define USE_COLOR" : "", n2.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n2.vertexUv1s ? "#define USE_UV1" : "", n2.vertexUv2s ? "#define USE_UV2" : "", n2.vertexUv3s ? "#define USE_UV3" : "", n2.pointsUvs ? "#define USE_POINTS_UV" : "", n2.flatShading ? "#define FLAT_SHADED" : "", n2.skinning ? "#define USE_SKINNING" : "", n2.morphTargets ? "#define USE_MORPHTARGETS" : "", n2.morphNormals && false === n2.flatShading ? "#define USE_MORPHNORMALS" : "", n2.morphColors ? "#define USE_MORPHCOLORS" : "", n2.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n2.morphTextureStride : "", n2.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n2.morphTargetsCount : "", n2.doubleSided ? "#define DOUBLE_SIDED" : "", n2.flipSided ? "#define FLIP_SIDED" : "", n2.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n2.shadowMapEnabled ? "#define " + l : "", n2.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", n2.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n2.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", n2.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", "\n"].filter(cl).join("\n"), v2 = [xl(n2), "#define SHADER_TYPE " + n2.shaderType, "#define SHADER_NAME " + n2.shaderName, m2, n2.useFog && n2.fog ? "#define USE_FOG" : "", n2.useFog && n2.fogExp2 ? "#define FOG_EXP2" : "", n2.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", n2.map ? "#define USE_MAP" : "", n2.matcap ? "#define USE_MATCAP" : "", n2.envMap ? "#define USE_ENVMAP" : "", n2.envMap ? "#define " + c2 : "", n2.envMap ? "#define " + h2 : "", n2.envMap ? "#define " + u3 : "", d2 ? "#define CUBEUV_TEXEL_WIDTH " + d2.texelWidth : "", d2 ? "#define CUBEUV_TEXEL_HEIGHT " + d2.texelHeight : "", d2 ? "#define CUBEUV_MAX_MIP " + d2.maxMip + ".0" : "", n2.lightMap ? "#define USE_LIGHTMAP" : "", n2.aoMap ? "#define USE_AOMAP" : "", n2.bumpMap ? "#define USE_BUMPMAP" : "", n2.normalMap ? "#define USE_NORMALMAP" : "", n2.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n2.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n2.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n2.anisotropy ? "#define USE_ANISOTROPY" : "", n2.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n2.clearcoat ? "#define USE_CLEARCOAT" : "", n2.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n2.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n2.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n2.dispersion ? "#define USE_DISPERSION" : "", n2.iridescence ? "#define USE_IRIDESCENCE" : "", n2.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n2.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n2.specularMap ? "#define USE_SPECULARMAP" : "", n2.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n2.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n2.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n2.metalnessMap ? "#define USE_METALNESSMAP" : "", n2.alphaMap ? "#define USE_ALPHAMAP" : "", n2.alphaTest ? "#define USE_ALPHATEST" : "", n2.alphaHash ? "#define USE_ALPHAHASH" : "", n2.sheen ? "#define USE_SHEEN" : "", n2.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n2.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n2.transmission ? "#define USE_TRANSMISSION" : "", n2.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n2.thicknessMap ? "#define USE_THICKNESSMAP" : "", n2.vertexTangents && false === n2.flatShading ? "#define USE_TANGENT" : "", n2.vertexColors || n2.instancingColor || n2.batchingColor ? "#define USE_COLOR" : "", n2.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n2.vertexUv1s ? "#define USE_UV1" : "", n2.vertexUv2s ? "#define USE_UV2" : "", n2.vertexUv3s ? "#define USE_UV3" : "", n2.pointsUvs ? "#define USE_POINTS_UV" : "", n2.gradientMap ? "#define USE_GRADIENTMAP" : "", n2.flatShading ? "#define FLAT_SHADED" : "", n2.doubleSided ? "#define DOUBLE_SIDED" : "", n2.flipSided ? "#define FLIP_SIDED" : "", n2.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n2.shadowMapEnabled ? "#define " + l : "", n2.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", n2.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n2.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", n2.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", n2.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", n2.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", 0 !== n2.toneMapping ? "#define TONE_MAPPING" : "", 0 !== n2.toneMapping ? ua.tonemapping_pars_fragment : "", 0 !== n2.toneMapping ? al("toneMapping", n2.toneMapping) : "", n2.dithering ? "#define DITHERING" : "", n2.opaque ? "#define OPAQUE" : "", ua.colorspace_pars_fragment, sl("linearToOutputTexel", n2.outputColorSpace), ll(), n2.useDepthPacking ? "#define DEPTH_PACKING " + n2.depthPacking : "", "\n"].filter(cl).join("\n")), a2 = pl(a2), a2 = hl(a2, n2), a2 = ul(a2, n2), o2 = pl(o2), o2 = hl(o2, n2), o2 = ul(o2, n2), a2 = vl(a2), o2 = vl(o2), true !== n2.isRawShaderMaterial && (_2 = "#version 300 es\n", g3 = [p3, "#define attribute in", "#define varying out", "#define texture2D texture"].join("\n") + "\n" + g3, v2 = ["#define varying in", n2.glslVersion === Nn ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", n2.glslVersion === Nn ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join("\n") + "\n" + v2);
    const x2 = _2 + g3 + a2, y3 = _2 + v2 + o2, M3 = el(r2, r2.VERTEX_SHADER, x2), S4 = el(r2, r2.FRAGMENT_SHADER, y3);
    function b2(e3) {
      if (t3.debug.checkShaderErrors) {
        const n3 = r2.getProgramInfoLog(f).trim(), i3 = r2.getShaderInfoLog(M3).trim(), s3 = r2.getShaderInfoLog(S4).trim();
        let a3 = true, o3 = true;
        if (false === r2.getProgramParameter(f, r2.LINK_STATUS)) if (a3 = false, "function" == typeof t3.debug.onShaderError) t3.debug.onShaderError(r2, f, M3, S4);
        else {
          const t4 = rl(r2, M3, "vertex"), i4 = rl(r2, S4, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + r2.getError() + " - VALIDATE_STATUS " + r2.getProgramParameter(f, r2.VALIDATE_STATUS) + "\n\nMaterial Name: " + e3.name + "\nMaterial Type: " + e3.type + "\n\nProgram Info Log: " + n3 + "\n" + t4 + "\n" + i4);
        }
        else "" !== n3 ? console.warn("THREE.WebGLProgram: Program Info Log:", n3) : "" !== i3 && "" !== s3 || (o3 = false);
        o3 && (e3.diagnostics = { runnable: a3, programLog: n3, vertexShader: { log: i3, prefix: g3 }, fragmentShader: { log: s3, prefix: v2 } });
      }
      r2.deleteShader(M3), r2.deleteShader(S4), T2 = new tl(r2, f), w3 = function(t4, e4) {
        const n3 = {}, i3 = t4.getProgramParameter(e4, t4.ACTIVE_ATTRIBUTES);
        for (let r3 = 0; r3 < i3; r3++) {
          const i4 = t4.getActiveAttrib(e4, r3), s3 = i4.name;
          let a3 = 1;
          i4.type === t4.FLOAT_MAT2 && (a3 = 2), i4.type === t4.FLOAT_MAT3 && (a3 = 3), i4.type === t4.FLOAT_MAT4 && (a3 = 4), n3[s3] = { type: i4.type, location: t4.getAttribLocation(e4, s3), locationSize: a3 };
        }
        return n3;
      }(r2, f);
    }
    let T2, w3;
    r2.attachShader(f, M3), r2.attachShader(f, S4), void 0 !== n2.index0AttributeName ? r2.bindAttribLocation(f, 0, n2.index0AttributeName) : true === n2.morphTargets && r2.bindAttribLocation(f, 0, "position"), r2.linkProgram(f), this.getUniforms = function() {
      return void 0 === T2 && b2(this), T2;
    }, this.getAttributes = function() {
      return void 0 === w3 && b2(this), w3;
    };
    let E3 = false === n2.rendererExtensionParallelShaderCompile;
    return this.isReady = function() {
      return false === E3 && (E3 = r2.getProgramParameter(f, 37297)), E3;
    }, this.destroy = function() {
      i2.releaseStatesOfProgram(this), r2.deleteProgram(f), this.program = void 0;
    }, this.type = n2.shaderType, this.name = n2.shaderName, this.id = nl++, this.cacheKey = e2, this.usedTimes = 1, this.program = f, this.vertexShader = M3, this.fragmentShader = S4, this;
  }
  var Ml = 0;
  var Sl = class {
    constructor() {
      this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
    }
    update(t3) {
      const e2 = t3.vertexShader, n2 = t3.fragmentShader, i2 = this._getShaderStage(e2), r2 = this._getShaderStage(n2), s2 = this._getShaderCacheForMaterial(t3);
      return false === s2.has(i2) && (s2.add(i2), i2.usedTimes++), false === s2.has(r2) && (s2.add(r2), r2.usedTimes++), this;
    }
    remove(t3) {
      const e2 = this.materialCache.get(t3);
      for (const t4 of e2) t4.usedTimes--, 0 === t4.usedTimes && this.shaderCache.delete(t4.code);
      return this.materialCache.delete(t3), this;
    }
    getVertexShaderID(t3) {
      return this._getShaderStage(t3.vertexShader).id;
    }
    getFragmentShaderID(t3) {
      return this._getShaderStage(t3.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(t3) {
      const e2 = this.materialCache;
      let n2 = e2.get(t3);
      return void 0 === n2 && (n2 = /* @__PURE__ */ new Set(), e2.set(t3, n2)), n2;
    }
    _getShaderStage(t3) {
      const e2 = this.shaderCache;
      let n2 = e2.get(t3);
      return void 0 === n2 && (n2 = new bl(t3), e2.set(t3, n2)), n2;
    }
  };
  var bl = class {
    constructor(t3) {
      this.id = Ml++, this.code = t3, this.usedTimes = 0;
    }
  };
  function Tl(t3, e2, n2, i2, r2, s2, a2) {
    const o2 = new gr(), l = new Sl(), c2 = /* @__PURE__ */ new Set(), h2 = [], u3 = r2.logarithmicDepthBuffer, d2 = r2.vertexTextures;
    let p3 = r2.precision;
    const m2 = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
    function f(t4) {
      return c2.add(t4), 0 === t4 ? "uv" : `uv${t4}`;
    }
    return { getParameters: function(s3, o3, h3, g3, v2) {
      const _2 = g3.fog, x2 = v2.geometry, y3 = s3.isMeshStandardMaterial ? g3.environment : null, M3 = (s3.isMeshStandardMaterial ? n2 : e2).get(s3.envMap || y3), S4 = M3 && M3.mapping === dt ? M3.image.height : null, b2 = m2[s3.type];
      null !== s3.precision && (p3 = r2.getMaxPrecision(s3.precision), p3 !== s3.precision && console.warn("THREE.WebGLProgram.getParameters:", s3.precision, "not supported, using", p3, "instead."));
      const T2 = x2.morphAttributes.position || x2.morphAttributes.normal || x2.morphAttributes.color, w3 = void 0 !== T2 ? T2.length : 0;
      let E3, A3, R4, C3, I3 = 0;
      if (void 0 !== x2.morphAttributes.position && (I3 = 1), void 0 !== x2.morphAttributes.normal && (I3 = 2), void 0 !== x2.morphAttributes.color && (I3 = 3), b2) {
        const t4 = pa[b2];
        E3 = t4.vertexShader, A3 = t4.fragmentShader;
      } else E3 = s3.vertexShader, A3 = s3.fragmentShader, l.update(s3), R4 = l.getVertexShaderID(s3), C3 = l.getFragmentShaderID(s3);
      const P4 = t3.getRenderTarget(), L3 = t3.state.buffers.depth.getReversed(), U3 = true === v2.isInstancedMesh, D3 = true === v2.isBatchedMesh, N3 = !!s3.map, O3 = !!s3.matcap, F3 = !!M3, B3 = !!s3.aoMap, z3 = !!s3.lightMap, k3 = !!s3.bumpMap, V3 = !!s3.normalMap, H4 = !!s3.displacementMap, G3 = !!s3.emissiveMap, W4 = !!s3.metalnessMap, X3 = !!s3.roughnessMap, j3 = s3.anisotropy > 0, q3 = s3.clearcoat > 0, Y2 = s3.dispersion > 0, Z2 = s3.iridescence > 0, J2 = s3.sheen > 0, K2 = s3.transmission > 0, $3 = j3 && !!s3.anisotropyMap, Q2 = q3 && !!s3.clearcoatMap, tt2 = q3 && !!s3.clearcoatNormalMap, et3 = q3 && !!s3.clearcoatRoughnessMap, nt2 = Z2 && !!s3.iridescenceMap, it2 = Z2 && !!s3.iridescenceThicknessMap, rt2 = J2 && !!s3.sheenColorMap, st2 = J2 && !!s3.sheenRoughnessMap, at2 = !!s3.specularMap, ot3 = !!s3.specularColorMap, lt3 = !!s3.specularIntensityMap, ct3 = K2 && !!s3.transmissionMap, ht3 = K2 && !!s3.thicknessMap, ut3 = !!s3.gradientMap, pt3 = !!s3.alphaMap, mt4 = s3.alphaTest > 0, ft3 = !!s3.alphaHash, gt3 = !!s3.extensions;
      let vt3 = 0;
      s3.toneMapped && (null !== P4 && true !== P4.isXRRenderTarget || (vt3 = t3.toneMapping));
      const _t2 = { shaderID: b2, shaderType: s3.type, shaderName: s3.name, vertexShader: E3, fragmentShader: A3, defines: s3.defines, customVertexShaderID: R4, customFragmentShaderID: C3, isRawShaderMaterial: true === s3.isRawShaderMaterial, glslVersion: s3.glslVersion, precision: p3, batching: D3, batchingColor: D3 && null !== v2._colorsTexture, instancing: U3, instancingColor: U3 && null !== v2.instanceColor, instancingMorph: U3 && null !== v2.morphTexture, supportsVertexTextures: d2, outputColorSpace: null === P4 ? t3.outputColorSpace : true === P4.isXRRenderTarget ? P4.texture.colorSpace : Ke, alphaToCoverage: !!s3.alphaToCoverage, map: N3, matcap: O3, envMap: F3, envMapMode: F3 && M3.mapping, envMapCubeUVHeight: S4, aoMap: B3, lightMap: z3, bumpMap: k3, normalMap: V3, displacementMap: d2 && H4, emissiveMap: G3, normalMapObjectSpace: V3 && 1 === s3.normalMapType, normalMapTangentSpace: V3 && 0 === s3.normalMapType, metalnessMap: W4, roughnessMap: X3, anisotropy: j3, anisotropyMap: $3, clearcoat: q3, clearcoatMap: Q2, clearcoatNormalMap: tt2, clearcoatRoughnessMap: et3, dispersion: Y2, iridescence: Z2, iridescenceMap: nt2, iridescenceThicknessMap: it2, sheen: J2, sheenColorMap: rt2, sheenRoughnessMap: st2, specularMap: at2, specularColorMap: ot3, specularIntensityMap: lt3, transmission: K2, transmissionMap: ct3, thicknessMap: ht3, gradientMap: ut3, opaque: false === s3.transparent && 1 === s3.blending && false === s3.alphaToCoverage, alphaMap: pt3, alphaTest: mt4, alphaHash: ft3, combine: s3.combine, mapUv: N3 && f(s3.map.channel), aoMapUv: B3 && f(s3.aoMap.channel), lightMapUv: z3 && f(s3.lightMap.channel), bumpMapUv: k3 && f(s3.bumpMap.channel), normalMapUv: V3 && f(s3.normalMap.channel), displacementMapUv: H4 && f(s3.displacementMap.channel), emissiveMapUv: G3 && f(s3.emissiveMap.channel), metalnessMapUv: W4 && f(s3.metalnessMap.channel), roughnessMapUv: X3 && f(s3.roughnessMap.channel), anisotropyMapUv: $3 && f(s3.anisotropyMap.channel), clearcoatMapUv: Q2 && f(s3.clearcoatMap.channel), clearcoatNormalMapUv: tt2 && f(s3.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: et3 && f(s3.clearcoatRoughnessMap.channel), iridescenceMapUv: nt2 && f(s3.iridescenceMap.channel), iridescenceThicknessMapUv: it2 && f(s3.iridescenceThicknessMap.channel), sheenColorMapUv: rt2 && f(s3.sheenColorMap.channel), sheenRoughnessMapUv: st2 && f(s3.sheenRoughnessMap.channel), specularMapUv: at2 && f(s3.specularMap.channel), specularColorMapUv: ot3 && f(s3.specularColorMap.channel), specularIntensityMapUv: lt3 && f(s3.specularIntensityMap.channel), transmissionMapUv: ct3 && f(s3.transmissionMap.channel), thicknessMapUv: ht3 && f(s3.thicknessMap.channel), alphaMapUv: pt3 && f(s3.alphaMap.channel), vertexTangents: !!x2.attributes.tangent && (V3 || j3), vertexColors: s3.vertexColors, vertexAlphas: true === s3.vertexColors && !!x2.attributes.color && 4 === x2.attributes.color.itemSize, pointsUvs: true === v2.isPoints && !!x2.attributes.uv && (N3 || pt3), fog: !!_2, useFog: true === s3.fog, fogExp2: !!_2 && _2.isFogExp2, flatShading: true === s3.flatShading, sizeAttenuation: true === s3.sizeAttenuation, logarithmicDepthBuffer: u3, reverseDepthBuffer: L3, skinning: true === v2.isSkinnedMesh, morphTargets: void 0 !== x2.morphAttributes.position, morphNormals: void 0 !== x2.morphAttributes.normal, morphColors: void 0 !== x2.morphAttributes.color, morphTargetsCount: w3, morphTextureStride: I3, numDirLights: o3.directional.length, numPointLights: o3.point.length, numSpotLights: o3.spot.length, numSpotLightMaps: o3.spotLightMap.length, numRectAreaLights: o3.rectArea.length, numHemiLights: o3.hemi.length, numDirLightShadows: o3.directionalShadowMap.length, numPointLightShadows: o3.pointShadowMap.length, numSpotLightShadows: o3.spotShadowMap.length, numSpotLightShadowsWithMaps: o3.numSpotLightShadowsWithMaps, numLightProbes: o3.numLightProbes, numClippingPlanes: a2.numPlanes, numClipIntersection: a2.numIntersection, dithering: s3.dithering, shadowMapEnabled: t3.shadowMap.enabled && h3.length > 0, shadowMapType: t3.shadowMap.type, toneMapping: vt3, decodeVideoTexture: N3 && true === s3.map.isVideoTexture && ai.getTransfer(s3.map.colorSpace) === Qe, decodeVideoTextureEmissive: G3 && true === s3.emissiveMap.isVideoTexture && ai.getTransfer(s3.emissiveMap.colorSpace) === Qe, premultipliedAlpha: s3.premultipliedAlpha, doubleSided: 2 === s3.side, flipSided: 1 === s3.side, useDepthPacking: s3.depthPacking >= 0, depthPacking: s3.depthPacking || 0, index0AttributeName: s3.index0AttributeName, extensionClipCullDistance: gt3 && true === s3.extensions.clipCullDistance && i2.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (gt3 && true === s3.extensions.multiDraw || D3) && i2.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: i2.has("KHR_parallel_shader_compile"), customProgramCacheKey: s3.customProgramCacheKey() };
      return _t2.vertexUv1s = c2.has(1), _t2.vertexUv2s = c2.has(2), _t2.vertexUv3s = c2.has(3), c2.clear(), _t2;
    }, getProgramCacheKey: function(e3) {
      const n3 = [];
      if (e3.shaderID ? n3.push(e3.shaderID) : (n3.push(e3.customVertexShaderID), n3.push(e3.customFragmentShaderID)), void 0 !== e3.defines) for (const t4 in e3.defines) n3.push(t4), n3.push(e3.defines[t4]);
      return false === e3.isRawShaderMaterial && (!function(t4, e4) {
        t4.push(e4.precision), t4.push(e4.outputColorSpace), t4.push(e4.envMapMode), t4.push(e4.envMapCubeUVHeight), t4.push(e4.mapUv), t4.push(e4.alphaMapUv), t4.push(e4.lightMapUv), t4.push(e4.aoMapUv), t4.push(e4.bumpMapUv), t4.push(e4.normalMapUv), t4.push(e4.displacementMapUv), t4.push(e4.emissiveMapUv), t4.push(e4.metalnessMapUv), t4.push(e4.roughnessMapUv), t4.push(e4.anisotropyMapUv), t4.push(e4.clearcoatMapUv), t4.push(e4.clearcoatNormalMapUv), t4.push(e4.clearcoatRoughnessMapUv), t4.push(e4.iridescenceMapUv), t4.push(e4.iridescenceThicknessMapUv), t4.push(e4.sheenColorMapUv), t4.push(e4.sheenRoughnessMapUv), t4.push(e4.specularMapUv), t4.push(e4.specularColorMapUv), t4.push(e4.specularIntensityMapUv), t4.push(e4.transmissionMapUv), t4.push(e4.thicknessMapUv), t4.push(e4.combine), t4.push(e4.fogExp2), t4.push(e4.sizeAttenuation), t4.push(e4.morphTargetsCount), t4.push(e4.morphAttributeCount), t4.push(e4.numDirLights), t4.push(e4.numPointLights), t4.push(e4.numSpotLights), t4.push(e4.numSpotLightMaps), t4.push(e4.numHemiLights), t4.push(e4.numRectAreaLights), t4.push(e4.numDirLightShadows), t4.push(e4.numPointLightShadows), t4.push(e4.numSpotLightShadows), t4.push(e4.numSpotLightShadowsWithMaps), t4.push(e4.numLightProbes), t4.push(e4.shadowMapType), t4.push(e4.toneMapping), t4.push(e4.numClippingPlanes), t4.push(e4.numClipIntersection), t4.push(e4.depthPacking);
      }(n3, e3), function(t4, e4) {
        o2.disableAll(), e4.supportsVertexTextures && o2.enable(0);
        e4.instancing && o2.enable(1);
        e4.instancingColor && o2.enable(2);
        e4.instancingMorph && o2.enable(3);
        e4.matcap && o2.enable(4);
        e4.envMap && o2.enable(5);
        e4.normalMapObjectSpace && o2.enable(6);
        e4.normalMapTangentSpace && o2.enable(7);
        e4.clearcoat && o2.enable(8);
        e4.iridescence && o2.enable(9);
        e4.alphaTest && o2.enable(10);
        e4.vertexColors && o2.enable(11);
        e4.vertexAlphas && o2.enable(12);
        e4.vertexUv1s && o2.enable(13);
        e4.vertexUv2s && o2.enable(14);
        e4.vertexUv3s && o2.enable(15);
        e4.vertexTangents && o2.enable(16);
        e4.anisotropy && o2.enable(17);
        e4.alphaHash && o2.enable(18);
        e4.batching && o2.enable(19);
        e4.dispersion && o2.enable(20);
        e4.batchingColor && o2.enable(21);
        t4.push(o2.mask), o2.disableAll(), e4.fog && o2.enable(0);
        e4.useFog && o2.enable(1);
        e4.flatShading && o2.enable(2);
        e4.logarithmicDepthBuffer && o2.enable(3);
        e4.reverseDepthBuffer && o2.enable(4);
        e4.skinning && o2.enable(5);
        e4.morphTargets && o2.enable(6);
        e4.morphNormals && o2.enable(7);
        e4.morphColors && o2.enable(8);
        e4.premultipliedAlpha && o2.enable(9);
        e4.shadowMapEnabled && o2.enable(10);
        e4.doubleSided && o2.enable(11);
        e4.flipSided && o2.enable(12);
        e4.useDepthPacking && o2.enable(13);
        e4.dithering && o2.enable(14);
        e4.transmission && o2.enable(15);
        e4.sheen && o2.enable(16);
        e4.opaque && o2.enable(17);
        e4.pointsUvs && o2.enable(18);
        e4.decodeVideoTexture && o2.enable(19);
        e4.decodeVideoTextureEmissive && o2.enable(20);
        e4.alphaToCoverage && o2.enable(21);
        t4.push(o2.mask);
      }(n3, e3), n3.push(t3.outputColorSpace)), n3.push(e3.customProgramCacheKey), n3.join();
    }, getUniforms: function(t4) {
      const e3 = m2[t4.type];
      let n3;
      if (e3) {
        const t5 = pa[e3];
        n3 = Ws.clone(t5.uniforms);
      } else n3 = t4.uniforms;
      return n3;
    }, acquireProgram: function(e3, n3) {
      let i3;
      for (let t4 = 0, e4 = h2.length; t4 < e4; t4++) {
        const e5 = h2[t4];
        if (e5.cacheKey === n3) {
          i3 = e5, ++i3.usedTimes;
          break;
        }
      }
      return void 0 === i3 && (i3 = new yl(t3, n3, e3, s2), h2.push(i3)), i3;
    }, releaseProgram: function(t4) {
      if (0 == --t4.usedTimes) {
        const e3 = h2.indexOf(t4);
        h2[e3] = h2[h2.length - 1], h2.pop(), t4.destroy();
      }
    }, releaseShaderCache: function(t4) {
      l.remove(t4);
    }, programs: h2, dispose: function() {
      l.dispose();
    } };
  }
  function wl() {
    let t3 = /* @__PURE__ */ new WeakMap();
    return { has: function(e2) {
      return t3.has(e2);
    }, get: function(e2) {
      let n2 = t3.get(e2);
      return void 0 === n2 && (n2 = {}, t3.set(e2, n2)), n2;
    }, remove: function(e2) {
      t3.delete(e2);
    }, update: function(e2, n2, i2) {
      t3.get(e2)[n2] = i2;
    }, dispose: function() {
      t3 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function El(t3, e2) {
    return t3.groupOrder !== e2.groupOrder ? t3.groupOrder - e2.groupOrder : t3.renderOrder !== e2.renderOrder ? t3.renderOrder - e2.renderOrder : t3.material.id !== e2.material.id ? t3.material.id - e2.material.id : t3.z !== e2.z ? t3.z - e2.z : t3.id - e2.id;
  }
  function Al(t3, e2) {
    return t3.groupOrder !== e2.groupOrder ? t3.groupOrder - e2.groupOrder : t3.renderOrder !== e2.renderOrder ? t3.renderOrder - e2.renderOrder : t3.z !== e2.z ? e2.z - t3.z : t3.id - e2.id;
  }
  function Rl() {
    const t3 = [];
    let e2 = 0;
    const n2 = [], i2 = [], r2 = [];
    function s2(n3, i3, r3, s3, a2, o2) {
      let l = t3[e2];
      return void 0 === l ? (l = { id: n3.id, object: n3, geometry: i3, material: r3, groupOrder: s3, renderOrder: n3.renderOrder, z: a2, group: o2 }, t3[e2] = l) : (l.id = n3.id, l.object = n3, l.geometry = i3, l.material = r3, l.groupOrder = s3, l.renderOrder = n3.renderOrder, l.z = a2, l.group = o2), e2++, l;
    }
    return { opaque: n2, transmissive: i2, transparent: r2, init: function() {
      e2 = 0, n2.length = 0, i2.length = 0, r2.length = 0;
    }, push: function(t4, e3, a2, o2, l, c2) {
      const h2 = s2(t4, e3, a2, o2, l, c2);
      a2.transmission > 0 ? i2.push(h2) : true === a2.transparent ? r2.push(h2) : n2.push(h2);
    }, unshift: function(t4, e3, a2, o2, l, c2) {
      const h2 = s2(t4, e3, a2, o2, l, c2);
      a2.transmission > 0 ? i2.unshift(h2) : true === a2.transparent ? r2.unshift(h2) : n2.unshift(h2);
    }, finish: function() {
      for (let n3 = e2, i3 = t3.length; n3 < i3; n3++) {
        const e3 = t3[n3];
        if (null === e3.id) break;
        e3.id = null, e3.object = null, e3.geometry = null, e3.material = null, e3.group = null;
      }
    }, sort: function(t4, e3) {
      n2.length > 1 && n2.sort(t4 || El), i2.length > 1 && i2.sort(e3 || Al), r2.length > 1 && r2.sort(e3 || Al);
    } };
  }
  function Cl() {
    let t3 = /* @__PURE__ */ new WeakMap();
    return { get: function(e2, n2) {
      const i2 = t3.get(e2);
      let r2;
      return void 0 === i2 ? (r2 = new Rl(), t3.set(e2, [r2])) : n2 >= i2.length ? (r2 = new Rl(), i2.push(r2)) : r2 = i2[n2], r2;
    }, dispose: function() {
      t3 = /* @__PURE__ */ new WeakMap();
    } };
  }
  function Il() {
    const t3 = {};
    return { get: function(e2) {
      if (void 0 !== t3[e2.id]) return t3[e2.id];
      let n2;
      switch (e2.type) {
        case "DirectionalLight":
          n2 = { direction: new Ci(), color: new Kr() };
          break;
        case "SpotLight":
          n2 = { position: new Ci(), direction: new Ci(), color: new Kr(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case "PointLight":
          n2 = { position: new Ci(), color: new Kr(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          n2 = { direction: new Ci(), skyColor: new Kr(), groundColor: new Kr() };
          break;
        case "RectAreaLight":
          n2 = { color: new Kr(), position: new Ci(), halfWidth: new Ci(), halfHeight: new Ci() };
      }
      return t3[e2.id] = n2, n2;
    } };
  }
  var Pl = 0;
  function Ll(t3, e2) {
    return (e2.castShadow ? 2 : 0) - (t3.castShadow ? 2 : 0) + (e2.map ? 1 : 0) - (t3.map ? 1 : 0);
  }
  function Ul(t3) {
    const e2 = new Il(), n2 = /* @__PURE__ */ function() {
      const t4 = {};
      return { get: function(e3) {
        if (void 0 !== t4[e3.id]) return t4[e3.id];
        let n3;
        switch (e3.type) {
          case "DirectionalLight":
          case "SpotLight":
            n3 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Jn() };
            break;
          case "PointLight":
            n3 = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Jn(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        }
        return t4[e3.id] = n3, n3;
      } };
    }(), i2 = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
    for (let t4 = 0; t4 < 9; t4++) i2.probe.push(new Ci());
    const r2 = new Ci(), s2 = new sr(), a2 = new sr();
    return { setup: function(r3) {
      let s3 = 0, a3 = 0, o2 = 0;
      for (let t4 = 0; t4 < 9; t4++) i2.probe[t4].set(0, 0, 0);
      let l = 0, c2 = 0, h2 = 0, u3 = 0, d2 = 0, p3 = 0, m2 = 0, f = 0, g3 = 0, v2 = 0, _2 = 0;
      r3.sort(Ll);
      for (let t4 = 0, x3 = r3.length; t4 < x3; t4++) {
        const x4 = r3[t4], y3 = x4.color, M3 = x4.intensity, S4 = x4.distance, b2 = x4.shadow && x4.shadow.map ? x4.shadow.map.texture : null;
        if (x4.isAmbientLight) s3 += y3.r * M3, a3 += y3.g * M3, o2 += y3.b * M3;
        else if (x4.isLightProbe) {
          for (let t5 = 0; t5 < 9; t5++) i2.probe[t5].addScaledVector(x4.sh.coefficients[t5], M3);
          _2++;
        } else if (x4.isDirectionalLight) {
          const t5 = e2.get(x4);
          if (t5.color.copy(x4.color).multiplyScalar(x4.intensity), x4.castShadow) {
            const t6 = x4.shadow, e3 = n2.get(x4);
            e3.shadowIntensity = t6.intensity, e3.shadowBias = t6.bias, e3.shadowNormalBias = t6.normalBias, e3.shadowRadius = t6.radius, e3.shadowMapSize = t6.mapSize, i2.directionalShadow[l] = e3, i2.directionalShadowMap[l] = b2, i2.directionalShadowMatrix[l] = x4.shadow.matrix, p3++;
          }
          i2.directional[l] = t5, l++;
        } else if (x4.isSpotLight) {
          const t5 = e2.get(x4);
          t5.position.setFromMatrixPosition(x4.matrixWorld), t5.color.copy(y3).multiplyScalar(M3), t5.distance = S4, t5.coneCos = Math.cos(x4.angle), t5.penumbraCos = Math.cos(x4.angle * (1 - x4.penumbra)), t5.decay = x4.decay, i2.spot[h2] = t5;
          const r4 = x4.shadow;
          if (x4.map && (i2.spotLightMap[g3] = x4.map, g3++, r4.updateMatrices(x4), x4.castShadow && v2++), i2.spotLightMatrix[h2] = r4.matrix, x4.castShadow) {
            const t6 = n2.get(x4);
            t6.shadowIntensity = r4.intensity, t6.shadowBias = r4.bias, t6.shadowNormalBias = r4.normalBias, t6.shadowRadius = r4.radius, t6.shadowMapSize = r4.mapSize, i2.spotShadow[h2] = t6, i2.spotShadowMap[h2] = b2, f++;
          }
          h2++;
        } else if (x4.isRectAreaLight) {
          const t5 = e2.get(x4);
          t5.color.copy(y3).multiplyScalar(M3), t5.halfWidth.set(0.5 * x4.width, 0, 0), t5.halfHeight.set(0, 0.5 * x4.height, 0), i2.rectArea[u3] = t5, u3++;
        } else if (x4.isPointLight) {
          const t5 = e2.get(x4);
          if (t5.color.copy(x4.color).multiplyScalar(x4.intensity), t5.distance = x4.distance, t5.decay = x4.decay, x4.castShadow) {
            const t6 = x4.shadow, e3 = n2.get(x4);
            e3.shadowIntensity = t6.intensity, e3.shadowBias = t6.bias, e3.shadowNormalBias = t6.normalBias, e3.shadowRadius = t6.radius, e3.shadowMapSize = t6.mapSize, e3.shadowCameraNear = t6.camera.near, e3.shadowCameraFar = t6.camera.far, i2.pointShadow[c2] = e3, i2.pointShadowMap[c2] = b2, i2.pointShadowMatrix[c2] = x4.shadow.matrix, m2++;
          }
          i2.point[c2] = t5, c2++;
        } else if (x4.isHemisphereLight) {
          const t5 = e2.get(x4);
          t5.skyColor.copy(x4.color).multiplyScalar(M3), t5.groundColor.copy(x4.groundColor).multiplyScalar(M3), i2.hemi[d2] = t5, d2++;
        }
      }
      u3 > 0 && (true === t3.has("OES_texture_float_linear") ? (i2.rectAreaLTC1 = da.LTC_FLOAT_1, i2.rectAreaLTC2 = da.LTC_FLOAT_2) : (i2.rectAreaLTC1 = da.LTC_HALF_1, i2.rectAreaLTC2 = da.LTC_HALF_2)), i2.ambient[0] = s3, i2.ambient[1] = a3, i2.ambient[2] = o2;
      const x2 = i2.hash;
      x2.directionalLength === l && x2.pointLength === c2 && x2.spotLength === h2 && x2.rectAreaLength === u3 && x2.hemiLength === d2 && x2.numDirectionalShadows === p3 && x2.numPointShadows === m2 && x2.numSpotShadows === f && x2.numSpotMaps === g3 && x2.numLightProbes === _2 || (i2.directional.length = l, i2.spot.length = h2, i2.rectArea.length = u3, i2.point.length = c2, i2.hemi.length = d2, i2.directionalShadow.length = p3, i2.directionalShadowMap.length = p3, i2.pointShadow.length = m2, i2.pointShadowMap.length = m2, i2.spotShadow.length = f, i2.spotShadowMap.length = f, i2.directionalShadowMatrix.length = p3, i2.pointShadowMatrix.length = m2, i2.spotLightMatrix.length = f + g3 - v2, i2.spotLightMap.length = g3, i2.numSpotLightShadowsWithMaps = v2, i2.numLightProbes = _2, x2.directionalLength = l, x2.pointLength = c2, x2.spotLength = h2, x2.rectAreaLength = u3, x2.hemiLength = d2, x2.numDirectionalShadows = p3, x2.numPointShadows = m2, x2.numSpotShadows = f, x2.numSpotMaps = g3, x2.numLightProbes = _2, i2.version = Pl++);
    }, setupView: function(t4, e3) {
      let n3 = 0, o2 = 0, l = 0, c2 = 0, h2 = 0;
      const u3 = e3.matrixWorldInverse;
      for (let e4 = 0, d2 = t4.length; e4 < d2; e4++) {
        const d3 = t4[e4];
        if (d3.isDirectionalLight) {
          const t5 = i2.directional[n3];
          t5.direction.setFromMatrixPosition(d3.matrixWorld), r2.setFromMatrixPosition(d3.target.matrixWorld), t5.direction.sub(r2), t5.direction.transformDirection(u3), n3++;
        } else if (d3.isSpotLight) {
          const t5 = i2.spot[l];
          t5.position.setFromMatrixPosition(d3.matrixWorld), t5.position.applyMatrix4(u3), t5.direction.setFromMatrixPosition(d3.matrixWorld), r2.setFromMatrixPosition(d3.target.matrixWorld), t5.direction.sub(r2), t5.direction.transformDirection(u3), l++;
        } else if (d3.isRectAreaLight) {
          const t5 = i2.rectArea[c2];
          t5.position.setFromMatrixPosition(d3.matrixWorld), t5.position.applyMatrix4(u3), a2.identity(), s2.copy(d3.matrixWorld), s2.premultiply(u3), a2.extractRotation(s2), t5.halfWidth.set(0.5 * d3.width, 0, 0), t5.halfHeight.set(0, 0.5 * d3.height, 0), t5.halfWidth.applyMatrix4(a2), t5.halfHeight.applyMatrix4(a2), c2++;
        } else if (d3.isPointLight) {
          const t5 = i2.point[o2];
          t5.position.setFromMatrixPosition(d3.matrixWorld), t5.position.applyMatrix4(u3), o2++;
        } else if (d3.isHemisphereLight) {
          const t5 = i2.hemi[h2];
          t5.direction.setFromMatrixPosition(d3.matrixWorld), t5.direction.transformDirection(u3), h2++;
        }
      }
    }, state: i2 };
  }
  function Dl(t3) {
    const e2 = new Ul(t3), n2 = [], i2 = [];
    const r2 = { lightsArray: n2, shadowsArray: i2, camera: null, lights: e2, transmissionRenderTarget: {} };
    return { init: function(t4) {
      r2.camera = t4, n2.length = 0, i2.length = 0;
    }, state: r2, setupLights: function() {
      e2.setup(n2);
    }, setupLightsView: function(t4) {
      e2.setupView(n2, t4);
    }, pushLight: function(t4) {
      n2.push(t4);
    }, pushShadow: function(t4) {
      i2.push(t4);
    } };
  }
  function Nl(t3) {
    let e2 = /* @__PURE__ */ new WeakMap();
    return { get: function(n2, i2 = 0) {
      const r2 = e2.get(n2);
      let s2;
      return void 0 === r2 ? (s2 = new Dl(t3), e2.set(n2, [s2])) : i2 >= r2.length ? (s2 = new Dl(t3), r2.push(s2)) : s2 = r2[i2], s2;
    }, dispose: function() {
      e2 = /* @__PURE__ */ new WeakMap();
    } };
  }
  var Ol = class extends ts {
    static get type() {
      return "MeshDepthMaterial";
    }
    constructor(t3) {
      super(), this.isMeshDepthMaterial = true, this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t3);
    }
    copy(t3) {
      return super.copy(t3), this.depthPacking = t3.depthPacking, this.map = t3.map, this.alphaMap = t3.alphaMap, this.displacementMap = t3.displacementMap, this.displacementScale = t3.displacementScale, this.displacementBias = t3.displacementBias, this.wireframe = t3.wireframe, this.wireframeLinewidth = t3.wireframeLinewidth, this;
    }
  };
  var Fl = class extends ts {
    static get type() {
      return "MeshDistanceMaterial";
    }
    constructor(t3) {
      super(), this.isMeshDistanceMaterial = true, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t3);
    }
    copy(t3) {
      return super.copy(t3), this.map = t3.map, this.alphaMap = t3.alphaMap, this.displacementMap = t3.displacementMap, this.displacementScale = t3.displacementScale, this.displacementBias = t3.displacementBias, this;
    }
  };
  function Bl(t3, e2, n2) {
    let i2 = new oa();
    const r2 = new Jn(), s2 = new Jn(), a2 = new Mi(), o2 = new Ol({ depthPacking: 3201 }), l = new Fl(), c2 = {}, h2 = n2.maxTextureSize, m2 = { [u]: 1, [d]: 0, [p]: 2 }, f = new Xs({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Jn() }, radius: { value: 4 } }, vertexShader: "void main() {\n	gl_Position = vec4( position, 1.0 );\n}", fragmentShader: "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( squared_mean - mean * mean );\n	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}" }), g3 = f.clone();
    g3.defines.HORIZONTAL_PASS = 1;
    const v2 = new Es();
    v2.setAttribute("position", new cs(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    const _2 = new Bs(v2, f), x2 = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = 1;
    let y3 = this.type;
    function M3(n3, i3) {
      const s3 = e2.update(_2);
      f.defines.VSM_SAMPLES !== n3.blurSamples && (f.defines.VSM_SAMPLES = n3.blurSamples, g3.defines.VSM_SAMPLES = n3.blurSamples, f.needsUpdate = true, g3.needsUpdate = true), null === n3.mapPass && (n3.mapPass = new bi(r2.x, r2.y)), f.uniforms.shadow_pass.value = n3.map.texture, f.uniforms.resolution.value = n3.mapSize, f.uniforms.radius.value = n3.radius, t3.setRenderTarget(n3.mapPass), t3.clear(), t3.renderBufferDirect(i3, null, s3, f, _2, null), g3.uniforms.shadow_pass.value = n3.mapPass.texture, g3.uniforms.resolution.value = n3.mapSize, g3.uniforms.radius.value = n3.radius, t3.setRenderTarget(n3.map), t3.clear(), t3.renderBufferDirect(i3, null, s3, g3, _2, null);
    }
    function S4(e3, n3, i3, r3) {
      let s3 = null;
      const a3 = true === i3.isPointLight ? e3.customDistanceMaterial : e3.customDepthMaterial;
      if (void 0 !== a3) s3 = a3;
      else if (s3 = true === i3.isPointLight ? l : o2, t3.localClippingEnabled && true === n3.clipShadows && Array.isArray(n3.clippingPlanes) && 0 !== n3.clippingPlanes.length || n3.displacementMap && 0 !== n3.displacementScale || n3.alphaMap && n3.alphaTest > 0 || n3.map && n3.alphaTest > 0) {
        const t4 = s3.uuid, e4 = n3.uuid;
        let i4 = c2[t4];
        void 0 === i4 && (i4 = {}, c2[t4] = i4);
        let r4 = i4[e4];
        void 0 === r4 && (r4 = s3.clone(), i4[e4] = r4, n3.addEventListener("dispose", T2)), s3 = r4;
      }
      if (s3.visible = n3.visible, s3.wireframe = n3.wireframe, s3.side = 3 === r3 ? null !== n3.shadowSide ? n3.shadowSide : n3.side : null !== n3.shadowSide ? n3.shadowSide : m2[n3.side], s3.alphaMap = n3.alphaMap, s3.alphaTest = n3.alphaTest, s3.map = n3.map, s3.clipShadows = n3.clipShadows, s3.clippingPlanes = n3.clippingPlanes, s3.clipIntersection = n3.clipIntersection, s3.displacementMap = n3.displacementMap, s3.displacementScale = n3.displacementScale, s3.displacementBias = n3.displacementBias, s3.wireframeLinewidth = n3.wireframeLinewidth, s3.linewidth = n3.linewidth, true === i3.isPointLight && true === s3.isMeshDistanceMaterial) {
        t3.properties.get(s3).light = i3;
      }
      return s3;
    }
    function b2(n3, r3, s3, a3, o3) {
      if (false === n3.visible) return;
      if (n3.layers.test(r3.layers) && (n3.isMesh || n3.isLine || n3.isPoints) && (n3.castShadow || n3.receiveShadow && 3 === o3) && (!n3.frustumCulled || i2.intersectsObject(n3))) {
        n3.modelViewMatrix.multiplyMatrices(s3.matrixWorldInverse, n3.matrixWorld);
        const i3 = e2.update(n3), l3 = n3.material;
        if (Array.isArray(l3)) {
          const e3 = i3.groups;
          for (let c3 = 0, h3 = e3.length; c3 < h3; c3++) {
            const h4 = e3[c3], u3 = l3[h4.materialIndex];
            if (u3 && u3.visible) {
              const e4 = S4(n3, u3, a3, o3);
              n3.onBeforeShadow(t3, n3, r3, s3, i3, e4, h4), t3.renderBufferDirect(s3, null, i3, e4, n3, h4), n3.onAfterShadow(t3, n3, r3, s3, i3, e4, h4);
            }
          }
        } else if (l3.visible) {
          const e3 = S4(n3, l3, a3, o3);
          n3.onBeforeShadow(t3, n3, r3, s3, i3, e3, null), t3.renderBufferDirect(s3, null, i3, e3, n3, null), n3.onAfterShadow(t3, n3, r3, s3, i3, e3, null);
        }
      }
      const l2 = n3.children;
      for (let t4 = 0, e3 = l2.length; t4 < e3; t4++) b2(l2[t4], r3, s3, a3, o3);
    }
    function T2(t4) {
      t4.target.removeEventListener("dispose", T2);
      for (const e3 in c2) {
        const n3 = c2[e3], i3 = t4.target.uuid;
        if (i3 in n3) {
          n3[i3].dispose(), delete n3[i3];
        }
      }
    }
    this.render = function(e3, n3, o3) {
      if (false === x2.enabled) return;
      if (false === x2.autoUpdate && false === x2.needsUpdate) return;
      if (0 === e3.length) return;
      const l2 = t3.getRenderTarget(), c3 = t3.getActiveCubeFace(), u3 = t3.getActiveMipmapLevel(), d2 = t3.state;
      d2.setBlending(0), d2.buffers.color.setClear(1, 1, 1, 1), d2.buffers.depth.setTest(true), d2.setScissorTest(false);
      const p3 = 3 !== y3 && 3 === this.type, m3 = 3 === y3 && 3 !== this.type;
      for (let l3 = 0, c4 = e3.length; l3 < c4; l3++) {
        const c5 = e3[l3], u4 = c5.shadow;
        if (void 0 === u4) {
          console.warn("THREE.WebGLShadowMap:", c5, "has no shadow.");
          continue;
        }
        if (false === u4.autoUpdate && false === u4.needsUpdate) continue;
        r2.copy(u4.mapSize);
        const f2 = u4.getFrameExtents();
        if (r2.multiply(f2), s2.copy(u4.mapSize), (r2.x > h2 || r2.y > h2) && (r2.x > h2 && (s2.x = Math.floor(h2 / f2.x), r2.x = s2.x * f2.x, u4.mapSize.x = s2.x), r2.y > h2 && (s2.y = Math.floor(h2 / f2.y), r2.y = s2.y * f2.y, u4.mapSize.y = s2.y)), null === u4.map || true === p3 || true === m3) {
          const t4 = 3 !== this.type ? { minFilter: gt, magFilter: gt } : {};
          null !== u4.map && u4.map.dispose(), u4.map = new bi(r2.x, r2.y, t4), u4.map.texture.name = c5.name + ".shadowMap", u4.camera.updateProjectionMatrix();
        }
        t3.setRenderTarget(u4.map), t3.clear();
        const g4 = u4.getViewportCount();
        for (let t4 = 0; t4 < g4; t4++) {
          const e4 = u4.getViewport(t4);
          a2.set(s2.x * e4.x, s2.y * e4.y, s2.x * e4.z, s2.y * e4.w), d2.viewport(a2), u4.updateMatrices(c5, t4), i2 = u4.getFrustum(), b2(n3, o3, u4.camera, c5, this.type);
        }
        true !== u4.isPointLightShadow && 3 === this.type && M3(u4, o3), u4.needsUpdate = false;
      }
      y3 = this.type, x2.needsUpdate = false, t3.setRenderTarget(l2, c3, u3);
    };
  }
  var zl = { [k]: 1, [H]: 6, [W]: 7, [G]: 5, [V]: 0, [j]: 2, [q]: 4, [X]: 3 };
  function kl(t3, e2) {
    const n2 = new function() {
      let e3 = false;
      const n3 = new Mi();
      let i3 = null;
      const r3 = new Mi(0, 0, 0, 0);
      return { setMask: function(n4) {
        i3 === n4 || e3 || (t3.colorMask(n4, n4, n4, n4), i3 = n4);
      }, setLocked: function(t4) {
        e3 = t4;
      }, setClear: function(e4, i4, s3, a3, o3) {
        true === o3 && (e4 *= a3, i4 *= a3, s3 *= a3), n3.set(e4, i4, s3, a3), false === r3.equals(n3) && (t3.clearColor(e4, i4, s3, a3), r3.copy(n3));
      }, reset: function() {
        e3 = false, i3 = null, r3.set(-1, 0, 0, 0);
      } };
    }(), i2 = new function() {
      let n3 = false, i3 = false, r3 = null, s3 = null, a3 = null;
      return { setReversed: function(t4) {
        if (i3 !== t4) {
          const t5 = e2.get("EXT_clip_control");
          i3 ? t5.clipControlEXT(t5.LOWER_LEFT_EXT, t5.ZERO_TO_ONE_EXT) : t5.clipControlEXT(t5.LOWER_LEFT_EXT, t5.NEGATIVE_ONE_TO_ONE_EXT);
          const n4 = a3;
          a3 = null, this.setClear(n4);
        }
        i3 = t4;
      }, getReversed: function() {
        return i3;
      }, setTest: function(e3) {
        e3 ? rt2(t3.DEPTH_TEST) : st2(t3.DEPTH_TEST);
      }, setMask: function(e3) {
        r3 === e3 || n3 || (t3.depthMask(e3), r3 = e3);
      }, setFunc: function(e3) {
        if (i3 && (e3 = zl[e3]), s3 !== e3) {
          switch (e3) {
            case 0:
              t3.depthFunc(t3.NEVER);
              break;
            case 1:
              t3.depthFunc(t3.ALWAYS);
              break;
            case 2:
              t3.depthFunc(t3.LESS);
              break;
            case 3:
            default:
              t3.depthFunc(t3.LEQUAL);
              break;
            case 4:
              t3.depthFunc(t3.EQUAL);
              break;
            case 5:
              t3.depthFunc(t3.GEQUAL);
              break;
            case 6:
              t3.depthFunc(t3.GREATER);
              break;
            case 7:
              t3.depthFunc(t3.NOTEQUAL);
          }
          s3 = e3;
        }
      }, setLocked: function(t4) {
        n3 = t4;
      }, setClear: function(e3) {
        a3 !== e3 && (i3 && (e3 = 1 - e3), t3.clearDepth(e3), a3 = e3);
      }, reset: function() {
        n3 = false, r3 = null, s3 = null, a3 = null, i3 = false;
      } };
    }(), r2 = new function() {
      let e3 = false, n3 = null, i3 = null, r3 = null, s3 = null, a3 = null, o3 = null, l2 = null, c3 = null;
      return { setTest: function(n4) {
        e3 || (n4 ? rt2(t3.STENCIL_TEST) : st2(t3.STENCIL_TEST));
      }, setMask: function(i4) {
        n3 === i4 || e3 || (t3.stencilMask(i4), n3 = i4);
      }, setFunc: function(e4, n4, a4) {
        i3 === e4 && r3 === n4 && s3 === a4 || (t3.stencilFunc(e4, n4, a4), i3 = e4, r3 = n4, s3 = a4);
      }, setOp: function(e4, n4, i4) {
        a3 === e4 && o3 === n4 && l2 === i4 || (t3.stencilOp(e4, n4, i4), a3 = e4, o3 = n4, l2 = i4);
      }, setLocked: function(t4) {
        e3 = t4;
      }, setClear: function(e4) {
        c3 !== e4 && (t3.clearStencil(e4), c3 = e4);
      }, reset: function() {
        e3 = false, n3 = null, i3 = null, r3 = null, s3 = null, a3 = null, o3 = null, l2 = null, c3 = null;
      } };
    }(), s2 = /* @__PURE__ */ new WeakMap(), a2 = /* @__PURE__ */ new WeakMap();
    let o2 = {}, l = {}, c2 = /* @__PURE__ */ new WeakMap(), h2 = [], u3 = null, d2 = false, p3 = null, m2 = null, f = null, g3 = null, v2 = null, _2 = null, x2 = null, b2 = new Kr(0, 0, 0), T2 = 0, k3 = false, V3 = null, H4 = null, G3 = null, W4 = null, X3 = null;
    const j3 = t3.getParameter(t3.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
    let q3 = false, Y2 = 0;
    const Z2 = t3.getParameter(t3.VERSION);
    -1 !== Z2.indexOf("WebGL") ? (Y2 = parseFloat(/^WebGL (\d)/.exec(Z2)[1]), q3 = Y2 >= 1) : -1 !== Z2.indexOf("OpenGL ES") && (Y2 = parseFloat(/^OpenGL ES (\d)/.exec(Z2)[1]), q3 = Y2 >= 2);
    let J2 = null, K2 = {};
    const $3 = t3.getParameter(t3.SCISSOR_BOX), Q2 = t3.getParameter(t3.VIEWPORT), tt2 = new Mi().fromArray($3), et3 = new Mi().fromArray(Q2);
    function nt2(e3, n3, i3, r3) {
      const s3 = new Uint8Array(4), a3 = t3.createTexture();
      t3.bindTexture(e3, a3), t3.texParameteri(e3, t3.TEXTURE_MIN_FILTER, t3.NEAREST), t3.texParameteri(e3, t3.TEXTURE_MAG_FILTER, t3.NEAREST);
      for (let a4 = 0; a4 < i3; a4++) e3 === t3.TEXTURE_3D || e3 === t3.TEXTURE_2D_ARRAY ? t3.texImage3D(n3, 0, t3.RGBA, 1, 1, r3, 0, t3.RGBA, t3.UNSIGNED_BYTE, s3) : t3.texImage2D(n3 + a4, 0, t3.RGBA, 1, 1, 0, t3.RGBA, t3.UNSIGNED_BYTE, s3);
      return a3;
    }
    const it2 = {};
    function rt2(e3) {
      true !== o2[e3] && (t3.enable(e3), o2[e3] = true);
    }
    function st2(e3) {
      false !== o2[e3] && (t3.disable(e3), o2[e3] = false);
    }
    it2[t3.TEXTURE_2D] = nt2(t3.TEXTURE_2D, t3.TEXTURE_2D, 1), it2[t3.TEXTURE_CUBE_MAP] = nt2(t3.TEXTURE_CUBE_MAP, t3.TEXTURE_CUBE_MAP_POSITIVE_X, 6), it2[t3.TEXTURE_2D_ARRAY] = nt2(t3.TEXTURE_2D_ARRAY, t3.TEXTURE_2D_ARRAY, 1, 1), it2[t3.TEXTURE_3D] = nt2(t3.TEXTURE_3D, t3.TEXTURE_3D, 1, 1), n2.setClear(0, 0, 0, 1), i2.setClear(1), r2.setClear(0), rt2(t3.DEPTH_TEST), i2.setFunc(3), ct3(false), ht3(1), rt2(t3.CULL_FACE), lt3(0);
    const at2 = { [y]: t3.FUNC_ADD, [M]: t3.FUNC_SUBTRACT, [S]: t3.FUNC_REVERSE_SUBTRACT };
    at2[103] = t3.MIN, at2[104] = t3.MAX;
    const ot3 = { [w]: t3.ZERO, [E]: t3.ONE, [A]: t3.SRC_COLOR, [C]: t3.SRC_ALPHA, [N]: t3.SRC_ALPHA_SATURATE, [U]: t3.DST_COLOR, [P]: t3.DST_ALPHA, [R]: t3.ONE_MINUS_SRC_COLOR, [I]: t3.ONE_MINUS_SRC_ALPHA, [D]: t3.ONE_MINUS_DST_COLOR, [L]: t3.ONE_MINUS_DST_ALPHA, [O]: t3.CONSTANT_COLOR, [F]: t3.ONE_MINUS_CONSTANT_COLOR, [B]: t3.CONSTANT_ALPHA, [z]: t3.ONE_MINUS_CONSTANT_ALPHA };
    function lt3(e3, n3, i3, r3, s3, a3, o3, l2, c3, h3) {
      if (0 !== e3) {
        if (false === d2 && (rt2(t3.BLEND), d2 = true), 5 === e3) s3 = s3 || n3, a3 = a3 || i3, o3 = o3 || r3, n3 === m2 && s3 === v2 || (t3.blendEquationSeparate(at2[n3], at2[s3]), m2 = n3, v2 = s3), i3 === f && r3 === g3 && a3 === _2 && o3 === x2 || (t3.blendFuncSeparate(ot3[i3], ot3[r3], ot3[a3], ot3[o3]), f = i3, g3 = r3, _2 = a3, x2 = o3), false !== l2.equals(b2) && c3 === T2 || (t3.blendColor(l2.r, l2.g, l2.b, c3), b2.copy(l2), T2 = c3), p3 = e3, k3 = false;
        else if (e3 !== p3 || h3 !== k3) {
          if (m2 === y && v2 === y || (t3.blendEquation(t3.FUNC_ADD), m2 = y, v2 = y), h3) switch (e3) {
            case 1:
              t3.blendFuncSeparate(t3.ONE, t3.ONE_MINUS_SRC_ALPHA, t3.ONE, t3.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              t3.blendFunc(t3.ONE, t3.ONE);
              break;
            case 3:
              t3.blendFuncSeparate(t3.ZERO, t3.ONE_MINUS_SRC_COLOR, t3.ZERO, t3.ONE);
              break;
            case 4:
              t3.blendFuncSeparate(t3.ZERO, t3.SRC_COLOR, t3.ZERO, t3.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e3);
          }
          else switch (e3) {
            case 1:
              t3.blendFuncSeparate(t3.SRC_ALPHA, t3.ONE_MINUS_SRC_ALPHA, t3.ONE, t3.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              t3.blendFunc(t3.SRC_ALPHA, t3.ONE);
              break;
            case 3:
              t3.blendFuncSeparate(t3.ZERO, t3.ONE_MINUS_SRC_COLOR, t3.ZERO, t3.ONE);
              break;
            case 4:
              t3.blendFunc(t3.ZERO, t3.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e3);
          }
          f = null, g3 = null, _2 = null, x2 = null, b2.set(0, 0, 0), T2 = 0, p3 = e3, k3 = h3;
        }
      } else true === d2 && (st2(t3.BLEND), d2 = false);
    }
    function ct3(e3) {
      V3 !== e3 && (e3 ? t3.frontFace(t3.CW) : t3.frontFace(t3.CCW), V3 = e3);
    }
    function ht3(e3) {
      0 !== e3 ? (rt2(t3.CULL_FACE), e3 !== H4 && (1 === e3 ? t3.cullFace(t3.BACK) : 2 === e3 ? t3.cullFace(t3.FRONT) : t3.cullFace(t3.FRONT_AND_BACK))) : st2(t3.CULL_FACE), H4 = e3;
    }
    function ut3(e3, n3, i3) {
      e3 ? (rt2(t3.POLYGON_OFFSET_FILL), W4 === n3 && X3 === i3 || (t3.polygonOffset(n3, i3), W4 = n3, X3 = i3)) : st2(t3.POLYGON_OFFSET_FILL);
    }
    return { buffers: { color: n2, depth: i2, stencil: r2 }, enable: rt2, disable: st2, bindFramebuffer: function(e3, n3) {
      return l[e3] !== n3 && (t3.bindFramebuffer(e3, n3), l[e3] = n3, e3 === t3.DRAW_FRAMEBUFFER && (l[t3.FRAMEBUFFER] = n3), e3 === t3.FRAMEBUFFER && (l[t3.DRAW_FRAMEBUFFER] = n3), true);
    }, drawBuffers: function(e3, n3) {
      let i3 = h2, r3 = false;
      if (e3) {
        i3 = c2.get(n3), void 0 === i3 && (i3 = [], c2.set(n3, i3));
        const s3 = e3.textures;
        if (i3.length !== s3.length || i3[0] !== t3.COLOR_ATTACHMENT0) {
          for (let e4 = 0, n4 = s3.length; e4 < n4; e4++) i3[e4] = t3.COLOR_ATTACHMENT0 + e4;
          i3.length = s3.length, r3 = true;
        }
      } else i3[0] !== t3.BACK && (i3[0] = t3.BACK, r3 = true);
      r3 && t3.drawBuffers(i3);
    }, useProgram: function(e3) {
      return u3 !== e3 && (t3.useProgram(e3), u3 = e3, true);
    }, setBlending: lt3, setMaterial: function(e3, s3) {
      2 === e3.side ? st2(t3.CULL_FACE) : rt2(t3.CULL_FACE);
      let a3 = 1 === e3.side;
      s3 && (a3 = !a3), ct3(a3), 1 === e3.blending && false === e3.transparent ? lt3(0) : lt3(e3.blending, e3.blendEquation, e3.blendSrc, e3.blendDst, e3.blendEquationAlpha, e3.blendSrcAlpha, e3.blendDstAlpha, e3.blendColor, e3.blendAlpha, e3.premultipliedAlpha), i2.setFunc(e3.depthFunc), i2.setTest(e3.depthTest), i2.setMask(e3.depthWrite), n2.setMask(e3.colorWrite);
      const o3 = e3.stencilWrite;
      r2.setTest(o3), o3 && (r2.setMask(e3.stencilWriteMask), r2.setFunc(e3.stencilFunc, e3.stencilRef, e3.stencilFuncMask), r2.setOp(e3.stencilFail, e3.stencilZFail, e3.stencilZPass)), ut3(e3.polygonOffset, e3.polygonOffsetFactor, e3.polygonOffsetUnits), true === e3.alphaToCoverage ? rt2(t3.SAMPLE_ALPHA_TO_COVERAGE) : st2(t3.SAMPLE_ALPHA_TO_COVERAGE);
    }, setFlipSided: ct3, setCullFace: ht3, setLineWidth: function(e3) {
      e3 !== G3 && (q3 && t3.lineWidth(e3), G3 = e3);
    }, setPolygonOffset: ut3, setScissorTest: function(e3) {
      e3 ? rt2(t3.SCISSOR_TEST) : st2(t3.SCISSOR_TEST);
    }, activeTexture: function(e3) {
      void 0 === e3 && (e3 = t3.TEXTURE0 + j3 - 1), J2 !== e3 && (t3.activeTexture(e3), J2 = e3);
    }, bindTexture: function(e3, n3, i3) {
      void 0 === i3 && (i3 = null === J2 ? t3.TEXTURE0 + j3 - 1 : J2);
      let r3 = K2[i3];
      void 0 === r3 && (r3 = { type: void 0, texture: void 0 }, K2[i3] = r3), r3.type === e3 && r3.texture === n3 || (J2 !== i3 && (t3.activeTexture(i3), J2 = i3), t3.bindTexture(e3, n3 || it2[e3]), r3.type = e3, r3.texture = n3);
    }, unbindTexture: function() {
      const e3 = K2[J2];
      void 0 !== e3 && void 0 !== e3.type && (t3.bindTexture(e3.type, null), e3.type = void 0, e3.texture = void 0);
    }, compressedTexImage2D: function() {
      try {
        t3.compressedTexImage2D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, compressedTexImage3D: function() {
      try {
        t3.compressedTexImage3D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, texImage2D: function() {
      try {
        t3.texImage2D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, texImage3D: function() {
      try {
        t3.texImage3D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, updateUBOMapping: function(e3, n3) {
      let i3 = a2.get(n3);
      void 0 === i3 && (i3 = /* @__PURE__ */ new WeakMap(), a2.set(n3, i3));
      let r3 = i3.get(e3);
      void 0 === r3 && (r3 = t3.getUniformBlockIndex(n3, e3.name), i3.set(e3, r3));
    }, uniformBlockBinding: function(e3, n3) {
      const i3 = a2.get(n3).get(e3);
      s2.get(n3) !== i3 && (t3.uniformBlockBinding(n3, i3, e3.__bindingPointIndex), s2.set(n3, i3));
    }, texStorage2D: function() {
      try {
        t3.texStorage2D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, texStorage3D: function() {
      try {
        t3.texStorage3D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, texSubImage2D: function() {
      try {
        t3.texSubImage2D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, texSubImage3D: function() {
      try {
        t3.texSubImage3D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, compressedTexSubImage2D: function() {
      try {
        t3.compressedTexSubImage2D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, compressedTexSubImage3D: function() {
      try {
        t3.compressedTexSubImage3D.apply(t3, arguments);
      } catch (t4) {
        console.error("THREE.WebGLState:", t4);
      }
    }, scissor: function(e3) {
      false === tt2.equals(e3) && (t3.scissor(e3.x, e3.y, e3.z, e3.w), tt2.copy(e3));
    }, viewport: function(e3) {
      false === et3.equals(e3) && (t3.viewport(e3.x, e3.y, e3.z, e3.w), et3.copy(e3));
    }, reset: function() {
      t3.disable(t3.BLEND), t3.disable(t3.CULL_FACE), t3.disable(t3.DEPTH_TEST), t3.disable(t3.POLYGON_OFFSET_FILL), t3.disable(t3.SCISSOR_TEST), t3.disable(t3.STENCIL_TEST), t3.disable(t3.SAMPLE_ALPHA_TO_COVERAGE), t3.blendEquation(t3.FUNC_ADD), t3.blendFunc(t3.ONE, t3.ZERO), t3.blendFuncSeparate(t3.ONE, t3.ZERO, t3.ONE, t3.ZERO), t3.blendColor(0, 0, 0, 0), t3.colorMask(true, true, true, true), t3.clearColor(0, 0, 0, 0), t3.depthMask(true), t3.depthFunc(t3.LESS), i2.setReversed(false), t3.clearDepth(1), t3.stencilMask(4294967295), t3.stencilFunc(t3.ALWAYS, 0, 4294967295), t3.stencilOp(t3.KEEP, t3.KEEP, t3.KEEP), t3.clearStencil(0), t3.cullFace(t3.BACK), t3.frontFace(t3.CCW), t3.polygonOffset(0, 0), t3.activeTexture(t3.TEXTURE0), t3.bindFramebuffer(t3.FRAMEBUFFER, null), t3.bindFramebuffer(t3.DRAW_FRAMEBUFFER, null), t3.bindFramebuffer(t3.READ_FRAMEBUFFER, null), t3.useProgram(null), t3.lineWidth(1), t3.scissor(0, 0, t3.canvas.width, t3.canvas.height), t3.viewport(0, 0, t3.canvas.width, t3.canvas.height), o2 = {}, J2 = null, K2 = {}, l = {}, c2 = /* @__PURE__ */ new WeakMap(), h2 = [], u3 = null, d2 = false, p3 = null, m2 = null, f = null, g3 = null, v2 = null, _2 = null, x2 = null, b2 = new Kr(0, 0, 0), T2 = 0, k3 = false, V3 = null, H4 = null, G3 = null, W4 = null, X3 = null, tt2.set(0, 0, t3.canvas.width, t3.canvas.height), et3.set(0, 0, t3.canvas.width, t3.canvas.height), n2.reset(), i2.reset(), r2.reset();
    } };
  }
  function Vl(t3, e2, n2, i2) {
    const r2 = function(t4) {
      switch (t4) {
        case Et:
        case At:
          return { byteLength: 1, components: 1 };
        case Ct:
        case Rt:
        case Ut:
          return { byteLength: 2, components: 1 };
        case Dt:
        case Nt:
          return { byteLength: 2, components: 4 };
        case Pt:
        case It:
        case Lt:
          return { byteLength: 4, components: 1 };
        case Ft:
          return { byteLength: 4, components: 3 };
      }
      throw new Error(`Unknown texture type ${t4}.`);
    }(i2);
    switch (n2) {
      case Bt:
      case Vt:
        return t3 * e2;
      case Ht:
        return t3 * e2 * 2;
      case Xt:
      case jt:
        return t3 * e2 / r2.components * r2.byteLength;
      case qt:
      case Yt:
        return t3 * e2 * 2 / r2.components * r2.byteLength;
      case zt:
        return t3 * e2 * 3 / r2.components * r2.byteLength;
      case kt:
      case Jt:
        return t3 * e2 * 4 / r2.components * r2.byteLength;
      case Kt:
      case $t:
        return Math.floor((t3 + 3) / 4) * Math.floor((e2 + 3) / 4) * 8;
      case Qt:
      case te:
        return Math.floor((t3 + 3) / 4) * Math.floor((e2 + 3) / 4) * 16;
      case ne:
      case re:
        return Math.max(t3, 16) * Math.max(e2, 8) / 4;
      case ee:
      case ie:
        return Math.max(t3, 8) * Math.max(e2, 8) / 2;
      case se:
      case ae:
        return Math.floor((t3 + 3) / 4) * Math.floor((e2 + 3) / 4) * 8;
      case oe:
      case le:
        return Math.floor((t3 + 3) / 4) * Math.floor((e2 + 3) / 4) * 16;
      case ce:
        return Math.floor((t3 + 4) / 5) * Math.floor((e2 + 3) / 4) * 16;
      case he:
        return Math.floor((t3 + 4) / 5) * Math.floor((e2 + 4) / 5) * 16;
      case ue:
        return Math.floor((t3 + 5) / 6) * Math.floor((e2 + 4) / 5) * 16;
      case de:
        return Math.floor((t3 + 5) / 6) * Math.floor((e2 + 5) / 6) * 16;
      case pe:
        return Math.floor((t3 + 7) / 8) * Math.floor((e2 + 4) / 5) * 16;
      case me:
        return Math.floor((t3 + 7) / 8) * Math.floor((e2 + 5) / 6) * 16;
      case fe:
        return Math.floor((t3 + 7) / 8) * Math.floor((e2 + 7) / 8) * 16;
      case ge:
        return Math.floor((t3 + 9) / 10) * Math.floor((e2 + 4) / 5) * 16;
      case ve:
        return Math.floor((t3 + 9) / 10) * Math.floor((e2 + 5) / 6) * 16;
      case _e:
        return Math.floor((t3 + 9) / 10) * Math.floor((e2 + 7) / 8) * 16;
      case xe:
        return Math.floor((t3 + 9) / 10) * Math.floor((e2 + 9) / 10) * 16;
      case ye:
        return Math.floor((t3 + 11) / 12) * Math.floor((e2 + 9) / 10) * 16;
      case Me:
        return Math.floor((t3 + 11) / 12) * Math.floor((e2 + 11) / 12) * 16;
      case Se:
      case be:
      case Te:
        return Math.ceil(t3 / 4) * Math.ceil(e2 / 4) * 16;
      case we:
      case Ee:
        return Math.ceil(t3 / 4) * Math.ceil(e2 / 4) * 8;
      case Ae:
      case Re:
        return Math.ceil(t3 / 4) * Math.ceil(e2 / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${n2} format.`);
  }
  function Gl(t3, e2, n2, i2, r2, s2, a2) {
    const o2 = e2.has("WEBGL_multisampled_render_to_texture") ? e2.get("WEBGL_multisampled_render_to_texture") : null, l = "undefined" != typeof navigator && /OculusBrowser/g.test(navigator.userAgent), c2 = new Jn(), h2 = /* @__PURE__ */ new WeakMap();
    let u3;
    const d2 = /* @__PURE__ */ new WeakMap();
    let p3 = false;
    try {
      p3 = "undefined" != typeof OffscreenCanvas && null !== new OffscreenCanvas(1, 1).getContext("2d");
    } catch (t4) {
    }
    function m2(t4, e3) {
      return p3 ? new OffscreenCanvas(t4, e3) : ni("canvas");
    }
    function f(t4, e3, n3) {
      let i3 = 1;
      const r3 = V3(t4);
      if ((r3.width > n3 || r3.height > n3) && (i3 = n3 / Math.max(r3.width, r3.height)), i3 < 1) {
        if ("undefined" != typeof HTMLImageElement && t4 instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t4 instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t4 instanceof ImageBitmap || "undefined" != typeof VideoFrame && t4 instanceof VideoFrame) {
          const n4 = Math.floor(i3 * r3.width), s3 = Math.floor(i3 * r3.height);
          void 0 === u3 && (u3 = m2(n4, s3));
          const a3 = e3 ? m2(n4, s3) : u3;
          a3.width = n4, a3.height = s3;
          return a3.getContext("2d").drawImage(t4, 0, 0, n4, s3), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + r3.width + "x" + r3.height + ") to (" + n4 + "x" + s3 + ")."), a3;
        }
        return "data" in t4 && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + r3.width + "x" + r3.height + ")."), t4;
      }
      return t4;
    }
    function g3(t4) {
      return t4.generateMipmaps;
    }
    function v2(e3) {
      t3.generateMipmap(e3);
    }
    function _2(e3) {
      return e3.isWebGLCubeRenderTarget ? t3.TEXTURE_CUBE_MAP : e3.isWebGL3DRenderTarget ? t3.TEXTURE_3D : e3.isWebGLArrayRenderTarget || e3.isCompressedArrayTexture ? t3.TEXTURE_2D_ARRAY : t3.TEXTURE_2D;
    }
    function x2(n3, i3, r3, s3, a3 = false) {
      if (null !== n3) {
        if (void 0 !== t3[n3]) return t3[n3];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n3 + "'");
      }
      let o3 = i3;
      if (i3 === t3.RED && (r3 === t3.FLOAT && (o3 = t3.R32F), r3 === t3.HALF_FLOAT && (o3 = t3.R16F), r3 === t3.UNSIGNED_BYTE && (o3 = t3.R8)), i3 === t3.RED_INTEGER && (r3 === t3.UNSIGNED_BYTE && (o3 = t3.R8UI), r3 === t3.UNSIGNED_SHORT && (o3 = t3.R16UI), r3 === t3.UNSIGNED_INT && (o3 = t3.R32UI), r3 === t3.BYTE && (o3 = t3.R8I), r3 === t3.SHORT && (o3 = t3.R16I), r3 === t3.INT && (o3 = t3.R32I)), i3 === t3.RG && (r3 === t3.FLOAT && (o3 = t3.RG32F), r3 === t3.HALF_FLOAT && (o3 = t3.RG16F), r3 === t3.UNSIGNED_BYTE && (o3 = t3.RG8)), i3 === t3.RG_INTEGER && (r3 === t3.UNSIGNED_BYTE && (o3 = t3.RG8UI), r3 === t3.UNSIGNED_SHORT && (o3 = t3.RG16UI), r3 === t3.UNSIGNED_INT && (o3 = t3.RG32UI), r3 === t3.BYTE && (o3 = t3.RG8I), r3 === t3.SHORT && (o3 = t3.RG16I), r3 === t3.INT && (o3 = t3.RG32I)), i3 === t3.RGB_INTEGER && (r3 === t3.UNSIGNED_BYTE && (o3 = t3.RGB8UI), r3 === t3.UNSIGNED_SHORT && (o3 = t3.RGB16UI), r3 === t3.UNSIGNED_INT && (o3 = t3.RGB32UI), r3 === t3.BYTE && (o3 = t3.RGB8I), r3 === t3.SHORT && (o3 = t3.RGB16I), r3 === t3.INT && (o3 = t3.RGB32I)), i3 === t3.RGBA_INTEGER && (r3 === t3.UNSIGNED_BYTE && (o3 = t3.RGBA8UI), r3 === t3.UNSIGNED_SHORT && (o3 = t3.RGBA16UI), r3 === t3.UNSIGNED_INT && (o3 = t3.RGBA32UI), r3 === t3.BYTE && (o3 = t3.RGBA8I), r3 === t3.SHORT && (o3 = t3.RGBA16I), r3 === t3.INT && (o3 = t3.RGBA32I)), i3 === t3.RGB && r3 === t3.UNSIGNED_INT_5_9_9_9_REV && (o3 = t3.RGB9_E5), i3 === t3.RGBA) {
        const e3 = a3 ? $e : ai.getTransfer(s3);
        r3 === t3.FLOAT && (o3 = t3.RGBA32F), r3 === t3.HALF_FLOAT && (o3 = t3.RGBA16F), r3 === t3.UNSIGNED_BYTE && (o3 = e3 === Qe ? t3.SRGB8_ALPHA8 : t3.RGBA8), r3 === t3.UNSIGNED_SHORT_4_4_4_4 && (o3 = t3.RGBA4), r3 === t3.UNSIGNED_SHORT_5_5_5_1 && (o3 = t3.RGB5_A1);
      }
      return o3 !== t3.R16F && o3 !== t3.R32F && o3 !== t3.RG16F && o3 !== t3.RG32F && o3 !== t3.RGBA16F && o3 !== t3.RGBA32F || e2.get("EXT_color_buffer_float"), o3;
    }
    function y3(e3, n3) {
      let i3;
      return e3 ? null === n3 || n3 === Pt || n3 === Ot ? i3 = t3.DEPTH24_STENCIL8 : n3 === Lt ? i3 = t3.DEPTH32F_STENCIL8 : n3 === Ct && (i3 = t3.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : null === n3 || n3 === Pt || n3 === Ot ? i3 = t3.DEPTH_COMPONENT24 : n3 === Lt ? i3 = t3.DEPTH_COMPONENT32F : n3 === Ct && (i3 = t3.DEPTH_COMPONENT16), i3;
    }
    function M3(t4, e3) {
      return true === g3(t4) || t4.isFramebufferTexture && t4.minFilter !== gt && t4.minFilter !== Mt ? Math.log2(Math.max(e3.width, e3.height)) + 1 : void 0 !== t4.mipmaps && t4.mipmaps.length > 0 ? t4.mipmaps.length : t4.isCompressedTexture && Array.isArray(t4.image) ? e3.mipmaps.length : 1;
    }
    function S4(t4) {
      const e3 = t4.target;
      e3.removeEventListener("dispose", S4), function(t5) {
        const e4 = i2.get(t5);
        if (void 0 === e4.__webglInit) return;
        const n3 = t5.source, r3 = d2.get(n3);
        if (r3) {
          const i3 = r3[e4.__cacheKey];
          i3.usedTimes--, 0 === i3.usedTimes && T2(t5), 0 === Object.keys(r3).length && d2.delete(n3);
        }
        i2.remove(t5);
      }(e3), e3.isVideoTexture && h2.delete(e3);
    }
    function b2(e3) {
      const n3 = e3.target;
      n3.removeEventListener("dispose", b2), function(e4) {
        const n4 = i2.get(e4);
        e4.depthTexture && (e4.depthTexture.dispose(), i2.remove(e4.depthTexture));
        if (e4.isWebGLCubeRenderTarget) for (let e5 = 0; e5 < 6; e5++) {
          if (Array.isArray(n4.__webglFramebuffer[e5])) for (let i3 = 0; i3 < n4.__webglFramebuffer[e5].length; i3++) t3.deleteFramebuffer(n4.__webglFramebuffer[e5][i3]);
          else t3.deleteFramebuffer(n4.__webglFramebuffer[e5]);
          n4.__webglDepthbuffer && t3.deleteRenderbuffer(n4.__webglDepthbuffer[e5]);
        }
        else {
          if (Array.isArray(n4.__webglFramebuffer)) for (let e5 = 0; e5 < n4.__webglFramebuffer.length; e5++) t3.deleteFramebuffer(n4.__webglFramebuffer[e5]);
          else t3.deleteFramebuffer(n4.__webglFramebuffer);
          if (n4.__webglDepthbuffer && t3.deleteRenderbuffer(n4.__webglDepthbuffer), n4.__webglMultisampledFramebuffer && t3.deleteFramebuffer(n4.__webglMultisampledFramebuffer), n4.__webglColorRenderbuffer) for (let e5 = 0; e5 < n4.__webglColorRenderbuffer.length; e5++) n4.__webglColorRenderbuffer[e5] && t3.deleteRenderbuffer(n4.__webglColorRenderbuffer[e5]);
          n4.__webglDepthRenderbuffer && t3.deleteRenderbuffer(n4.__webglDepthRenderbuffer);
        }
        const r3 = e4.textures;
        for (let e5 = 0, n5 = r3.length; e5 < n5; e5++) {
          const n6 = i2.get(r3[e5]);
          n6.__webglTexture && (t3.deleteTexture(n6.__webglTexture), a2.memory.textures--), i2.remove(r3[e5]);
        }
        i2.remove(e4);
      }(n3);
    }
    function T2(e3) {
      const n3 = i2.get(e3);
      t3.deleteTexture(n3.__webglTexture);
      const r3 = e3.source;
      delete d2.get(r3)[n3.__cacheKey], a2.memory.textures--;
    }
    let w3 = 0;
    function E3(e3, r3) {
      const s3 = i2.get(e3);
      if (e3.isVideoTexture && function(t4) {
        const e4 = a2.render.frame;
        h2.get(t4) !== e4 && (h2.set(t4, e4), t4.update());
      }(e3), false === e3.isRenderTargetTexture && e3.version > 0 && s3.__version !== e3.version) {
        const t4 = e3.image;
        if (null === t4) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else {
          if (false !== t4.complete) return void L3(s3, e3, r3);
          console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        }
      }
      n2.bindTexture(t3.TEXTURE_2D, s3.__webglTexture, t3.TEXTURE0 + r3);
    }
    const A3 = { [pt]: t3.REPEAT, [mt]: t3.CLAMP_TO_EDGE, [ft]: t3.MIRRORED_REPEAT }, R4 = { [gt]: t3.NEAREST, [vt]: t3.NEAREST_MIPMAP_NEAREST, [xt]: t3.NEAREST_MIPMAP_LINEAR, [Mt]: t3.LINEAR, [St]: t3.LINEAR_MIPMAP_NEAREST, [Tt]: t3.LINEAR_MIPMAP_LINEAR }, C3 = { [vn]: t3.NEVER, [Tn]: t3.ALWAYS, [_n]: t3.LESS, [yn]: t3.LEQUAL, [xn]: t3.EQUAL, [bn]: t3.GEQUAL, [Mn]: t3.GREATER, [Sn]: t3.NOTEQUAL };
    function I3(n3, s3) {
      if (s3.type !== Lt || false !== e2.has("OES_texture_float_linear") || s3.magFilter !== Mt && s3.magFilter !== St && s3.magFilter !== xt && s3.magFilter !== Tt && s3.minFilter !== Mt && s3.minFilter !== St && s3.minFilter !== xt && s3.minFilter !== Tt || console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), t3.texParameteri(n3, t3.TEXTURE_WRAP_S, A3[s3.wrapS]), t3.texParameteri(n3, t3.TEXTURE_WRAP_T, A3[s3.wrapT]), n3 !== t3.TEXTURE_3D && n3 !== t3.TEXTURE_2D_ARRAY || t3.texParameteri(n3, t3.TEXTURE_WRAP_R, A3[s3.wrapR]), t3.texParameteri(n3, t3.TEXTURE_MAG_FILTER, R4[s3.magFilter]), t3.texParameteri(n3, t3.TEXTURE_MIN_FILTER, R4[s3.minFilter]), s3.compareFunction && (t3.texParameteri(n3, t3.TEXTURE_COMPARE_MODE, t3.COMPARE_REF_TO_TEXTURE), t3.texParameteri(n3, t3.TEXTURE_COMPARE_FUNC, C3[s3.compareFunction])), true === e2.has("EXT_texture_filter_anisotropic")) {
        if (s3.magFilter === gt) return;
        if (s3.minFilter !== xt && s3.minFilter !== Tt) return;
        if (s3.type === Lt && false === e2.has("OES_texture_float_linear")) return;
        if (s3.anisotropy > 1 || i2.get(s3).__currentAnisotropy) {
          const a3 = e2.get("EXT_texture_filter_anisotropic");
          t3.texParameterf(n3, a3.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(s3.anisotropy, r2.getMaxAnisotropy())), i2.get(s3).__currentAnisotropy = s3.anisotropy;
        }
      }
    }
    function P4(e3, n3) {
      let i3 = false;
      void 0 === e3.__webglInit && (e3.__webglInit = true, n3.addEventListener("dispose", S4));
      const r3 = n3.source;
      let s3 = d2.get(r3);
      void 0 === s3 && (s3 = {}, d2.set(r3, s3));
      const o3 = function(t4) {
        const e4 = [];
        return e4.push(t4.wrapS), e4.push(t4.wrapT), e4.push(t4.wrapR || 0), e4.push(t4.magFilter), e4.push(t4.minFilter), e4.push(t4.anisotropy), e4.push(t4.internalFormat), e4.push(t4.format), e4.push(t4.type), e4.push(t4.generateMipmaps), e4.push(t4.premultiplyAlpha), e4.push(t4.flipY), e4.push(t4.unpackAlignment), e4.push(t4.colorSpace), e4.join();
      }(n3);
      if (o3 !== e3.__cacheKey) {
        void 0 === s3[o3] && (s3[o3] = { texture: t3.createTexture(), usedTimes: 0 }, a2.memory.textures++, i3 = true), s3[o3].usedTimes++;
        const r4 = s3[e3.__cacheKey];
        void 0 !== r4 && (s3[e3.__cacheKey].usedTimes--, 0 === r4.usedTimes && T2(n3)), e3.__cacheKey = o3, e3.__webglTexture = s3[o3].texture;
      }
      return i3;
    }
    function L3(e3, a3, o3) {
      let l2 = t3.TEXTURE_2D;
      (a3.isDataArrayTexture || a3.isCompressedArrayTexture) && (l2 = t3.TEXTURE_2D_ARRAY), a3.isData3DTexture && (l2 = t3.TEXTURE_3D);
      const c3 = P4(e3, a3), h3 = a3.source;
      n2.bindTexture(l2, e3.__webglTexture, t3.TEXTURE0 + o3);
      const u4 = i2.get(h3);
      if (h3.version !== u4.__version || true === c3) {
        n2.activeTexture(t3.TEXTURE0 + o3);
        const e4 = ai.getPrimaries(ai.workingColorSpace), i3 = a3.colorSpace === Ze ? null : ai.getPrimaries(a3.colorSpace), d3 = a3.colorSpace === Ze || e4 === i3 ? t3.NONE : t3.BROWSER_DEFAULT_WEBGL;
        t3.pixelStorei(t3.UNPACK_FLIP_Y_WEBGL, a3.flipY), t3.pixelStorei(t3.UNPACK_PREMULTIPLY_ALPHA_WEBGL, a3.premultiplyAlpha), t3.pixelStorei(t3.UNPACK_ALIGNMENT, a3.unpackAlignment), t3.pixelStorei(t3.UNPACK_COLORSPACE_CONVERSION_WEBGL, d3);
        let p4 = f(a3.image, false, r2.maxTextureSize);
        p4 = k3(a3, p4);
        const m3 = s2.convert(a3.format, a3.colorSpace), _3 = s2.convert(a3.type);
        let S5, b3 = x2(a3.internalFormat, m3, _3, a3.colorSpace, a3.isVideoTexture);
        I3(l2, a3);
        const T3 = a3.mipmaps, w4 = true !== a3.isVideoTexture, E4 = void 0 === u4.__version || true === c3, A4 = h3.dataReady, R5 = M3(a3, p4);
        if (a3.isDepthTexture) b3 = y3(a3.format === Wt, a3.type), E4 && (w4 ? n2.texStorage2D(t3.TEXTURE_2D, 1, b3, p4.width, p4.height) : n2.texImage2D(t3.TEXTURE_2D, 0, b3, p4.width, p4.height, 0, m3, _3, null));
        else if (a3.isDataTexture) if (T3.length > 0) {
          w4 && E4 && n2.texStorage2D(t3.TEXTURE_2D, R5, b3, T3[0].width, T3[0].height);
          for (let e5 = 0, i4 = T3.length; e5 < i4; e5++) S5 = T3[e5], w4 ? A4 && n2.texSubImage2D(t3.TEXTURE_2D, e5, 0, 0, S5.width, S5.height, m3, _3, S5.data) : n2.texImage2D(t3.TEXTURE_2D, e5, b3, S5.width, S5.height, 0, m3, _3, S5.data);
          a3.generateMipmaps = false;
        } else w4 ? (E4 && n2.texStorage2D(t3.TEXTURE_2D, R5, b3, p4.width, p4.height), A4 && n2.texSubImage2D(t3.TEXTURE_2D, 0, 0, 0, p4.width, p4.height, m3, _3, p4.data)) : n2.texImage2D(t3.TEXTURE_2D, 0, b3, p4.width, p4.height, 0, m3, _3, p4.data);
        else if (a3.isCompressedTexture) if (a3.isCompressedArrayTexture) {
          w4 && E4 && n2.texStorage3D(t3.TEXTURE_2D_ARRAY, R5, b3, T3[0].width, T3[0].height, p4.depth);
          for (let e5 = 0, i4 = T3.length; e5 < i4; e5++) if (S5 = T3[e5], a3.format !== kt) if (null !== m3) if (w4) {
            if (A4) if (a3.layerUpdates.size > 0) {
              const i5 = Vl(S5.width, S5.height, a3.format, a3.type);
              for (const r3 of a3.layerUpdates) {
                const s3 = S5.data.subarray(r3 * i5 / S5.data.BYTES_PER_ELEMENT, (r3 + 1) * i5 / S5.data.BYTES_PER_ELEMENT);
                n2.compressedTexSubImage3D(t3.TEXTURE_2D_ARRAY, e5, 0, 0, r3, S5.width, S5.height, 1, m3, s3);
              }
              a3.clearLayerUpdates();
            } else n2.compressedTexSubImage3D(t3.TEXTURE_2D_ARRAY, e5, 0, 0, 0, S5.width, S5.height, p4.depth, m3, S5.data);
          } else n2.compressedTexImage3D(t3.TEXTURE_2D_ARRAY, e5, b3, S5.width, S5.height, p4.depth, 0, S5.data, 0, 0);
          else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
          else w4 ? A4 && n2.texSubImage3D(t3.TEXTURE_2D_ARRAY, e5, 0, 0, 0, S5.width, S5.height, p4.depth, m3, _3, S5.data) : n2.texImage3D(t3.TEXTURE_2D_ARRAY, e5, b3, S5.width, S5.height, p4.depth, 0, m3, _3, S5.data);
        } else {
          w4 && E4 && n2.texStorage2D(t3.TEXTURE_2D, R5, b3, T3[0].width, T3[0].height);
          for (let e5 = 0, i4 = T3.length; e5 < i4; e5++) S5 = T3[e5], a3.format !== kt ? null !== m3 ? w4 ? A4 && n2.compressedTexSubImage2D(t3.TEXTURE_2D, e5, 0, 0, S5.width, S5.height, m3, S5.data) : n2.compressedTexImage2D(t3.TEXTURE_2D, e5, b3, S5.width, S5.height, 0, S5.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : w4 ? A4 && n2.texSubImage2D(t3.TEXTURE_2D, e5, 0, 0, S5.width, S5.height, m3, _3, S5.data) : n2.texImage2D(t3.TEXTURE_2D, e5, b3, S5.width, S5.height, 0, m3, _3, S5.data);
        }
        else if (a3.isDataArrayTexture) if (w4) {
          if (E4 && n2.texStorage3D(t3.TEXTURE_2D_ARRAY, R5, b3, p4.width, p4.height, p4.depth), A4) if (a3.layerUpdates.size > 0) {
            const e5 = Vl(p4.width, p4.height, a3.format, a3.type);
            for (const i4 of a3.layerUpdates) {
              const r3 = p4.data.subarray(i4 * e5 / p4.data.BYTES_PER_ELEMENT, (i4 + 1) * e5 / p4.data.BYTES_PER_ELEMENT);
              n2.texSubImage3D(t3.TEXTURE_2D_ARRAY, 0, 0, 0, i4, p4.width, p4.height, 1, m3, _3, r3);
            }
            a3.clearLayerUpdates();
          } else n2.texSubImage3D(t3.TEXTURE_2D_ARRAY, 0, 0, 0, 0, p4.width, p4.height, p4.depth, m3, _3, p4.data);
        } else n2.texImage3D(t3.TEXTURE_2D_ARRAY, 0, b3, p4.width, p4.height, p4.depth, 0, m3, _3, p4.data);
        else if (a3.isData3DTexture) w4 ? (E4 && n2.texStorage3D(t3.TEXTURE_3D, R5, b3, p4.width, p4.height, p4.depth), A4 && n2.texSubImage3D(t3.TEXTURE_3D, 0, 0, 0, 0, p4.width, p4.height, p4.depth, m3, _3, p4.data)) : n2.texImage3D(t3.TEXTURE_3D, 0, b3, p4.width, p4.height, p4.depth, 0, m3, _3, p4.data);
        else if (a3.isFramebufferTexture) {
          if (E4) if (w4) n2.texStorage2D(t3.TEXTURE_2D, R5, b3, p4.width, p4.height);
          else {
            let e5 = p4.width, i4 = p4.height;
            for (let r3 = 0; r3 < R5; r3++) n2.texImage2D(t3.TEXTURE_2D, r3, b3, e5, i4, 0, m3, _3, null), e5 >>= 1, i4 >>= 1;
          }
        } else if (T3.length > 0) {
          if (w4 && E4) {
            const e5 = V3(T3[0]);
            n2.texStorage2D(t3.TEXTURE_2D, R5, b3, e5.width, e5.height);
          }
          for (let e5 = 0, i4 = T3.length; e5 < i4; e5++) S5 = T3[e5], w4 ? A4 && n2.texSubImage2D(t3.TEXTURE_2D, e5, 0, 0, m3, _3, S5) : n2.texImage2D(t3.TEXTURE_2D, e5, b3, m3, _3, S5);
          a3.generateMipmaps = false;
        } else if (w4) {
          if (E4) {
            const e5 = V3(p4);
            n2.texStorage2D(t3.TEXTURE_2D, R5, b3, e5.width, e5.height);
          }
          A4 && n2.texSubImage2D(t3.TEXTURE_2D, 0, 0, 0, m3, _3, p4);
        } else n2.texImage2D(t3.TEXTURE_2D, 0, b3, m3, _3, p4);
        g3(a3) && v2(l2), u4.__version = h3.version, a3.onUpdate && a3.onUpdate(a3);
      }
      e3.__version = a3.version;
    }
    function U3(e3, r3, a3, l2, c3, h3) {
      const u4 = s2.convert(a3.format, a3.colorSpace), d3 = s2.convert(a3.type), p4 = x2(a3.internalFormat, u4, d3, a3.colorSpace), m3 = i2.get(r3), f2 = i2.get(a3);
      if (f2.__renderTarget = r3, !m3.__hasExternalTextures) {
        const e4 = Math.max(1, r3.width >> h3), i3 = Math.max(1, r3.height >> h3);
        c3 === t3.TEXTURE_3D || c3 === t3.TEXTURE_2D_ARRAY ? n2.texImage3D(c3, h3, p4, e4, i3, r3.depth, 0, u4, d3, null) : n2.texImage2D(c3, h3, p4, e4, i3, 0, u4, d3, null);
      }
      n2.bindFramebuffer(t3.FRAMEBUFFER, e3), z3(r3) ? o2.framebufferTexture2DMultisampleEXT(t3.FRAMEBUFFER, l2, c3, f2.__webglTexture, 0, B3(r3)) : (c3 === t3.TEXTURE_2D || c3 >= t3.TEXTURE_CUBE_MAP_POSITIVE_X && c3 <= t3.TEXTURE_CUBE_MAP_NEGATIVE_Z) && t3.framebufferTexture2D(t3.FRAMEBUFFER, l2, c3, f2.__webglTexture, h3), n2.bindFramebuffer(t3.FRAMEBUFFER, null);
    }
    function D3(e3, n3, i3) {
      if (t3.bindRenderbuffer(t3.RENDERBUFFER, e3), n3.depthBuffer) {
        const r3 = n3.depthTexture, s3 = r3 && r3.isDepthTexture ? r3.type : null, a3 = y3(n3.stencilBuffer, s3), l2 = n3.stencilBuffer ? t3.DEPTH_STENCIL_ATTACHMENT : t3.DEPTH_ATTACHMENT, c3 = B3(n3);
        z3(n3) ? o2.renderbufferStorageMultisampleEXT(t3.RENDERBUFFER, c3, a3, n3.width, n3.height) : i3 ? t3.renderbufferStorageMultisample(t3.RENDERBUFFER, c3, a3, n3.width, n3.height) : t3.renderbufferStorage(t3.RENDERBUFFER, a3, n3.width, n3.height), t3.framebufferRenderbuffer(t3.FRAMEBUFFER, l2, t3.RENDERBUFFER, e3);
      } else {
        const e4 = n3.textures;
        for (let r3 = 0; r3 < e4.length; r3++) {
          const a3 = e4[r3], l2 = s2.convert(a3.format, a3.colorSpace), c3 = s2.convert(a3.type), h3 = x2(a3.internalFormat, l2, c3, a3.colorSpace), u4 = B3(n3);
          i3 && false === z3(n3) ? t3.renderbufferStorageMultisample(t3.RENDERBUFFER, u4, h3, n3.width, n3.height) : z3(n3) ? o2.renderbufferStorageMultisampleEXT(t3.RENDERBUFFER, u4, h3, n3.width, n3.height) : t3.renderbufferStorage(t3.RENDERBUFFER, h3, n3.width, n3.height);
        }
      }
      t3.bindRenderbuffer(t3.RENDERBUFFER, null);
    }
    function N3(e3) {
      const r3 = i2.get(e3), s3 = true === e3.isWebGLCubeRenderTarget;
      if (r3.__boundDepthTexture !== e3.depthTexture) {
        const t4 = e3.depthTexture;
        if (r3.__depthDisposeCallback && r3.__depthDisposeCallback(), t4) {
          const e4 = () => {
            delete r3.__boundDepthTexture, delete r3.__depthDisposeCallback, t4.removeEventListener("dispose", e4);
          };
          t4.addEventListener("dispose", e4), r3.__depthDisposeCallback = e4;
        }
        r3.__boundDepthTexture = t4;
      }
      if (e3.depthTexture && !r3.__autoAllocateDepthBuffer) {
        if (s3) throw new Error("target.depthTexture not supported in Cube render targets");
        !function(e4, r4) {
          if (r4 && r4.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
          if (n2.bindFramebuffer(t3.FRAMEBUFFER, e4), !r4.depthTexture || !r4.depthTexture.isDepthTexture) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
          const s4 = i2.get(r4.depthTexture);
          s4.__renderTarget = r4, s4.__webglTexture && r4.depthTexture.image.width === r4.width && r4.depthTexture.image.height === r4.height || (r4.depthTexture.image.width = r4.width, r4.depthTexture.image.height = r4.height, r4.depthTexture.needsUpdate = true), E3(r4.depthTexture, 0);
          const a3 = s4.__webglTexture, l2 = B3(r4);
          if (r4.depthTexture.format === Gt) z3(r4) ? o2.framebufferTexture2DMultisampleEXT(t3.FRAMEBUFFER, t3.DEPTH_ATTACHMENT, t3.TEXTURE_2D, a3, 0, l2) : t3.framebufferTexture2D(t3.FRAMEBUFFER, t3.DEPTH_ATTACHMENT, t3.TEXTURE_2D, a3, 0);
          else {
            if (r4.depthTexture.format !== Wt) throw new Error("Unknown depthTexture format");
            z3(r4) ? o2.framebufferTexture2DMultisampleEXT(t3.FRAMEBUFFER, t3.DEPTH_STENCIL_ATTACHMENT, t3.TEXTURE_2D, a3, 0, l2) : t3.framebufferTexture2D(t3.FRAMEBUFFER, t3.DEPTH_STENCIL_ATTACHMENT, t3.TEXTURE_2D, a3, 0);
          }
        }(r3.__webglFramebuffer, e3);
      } else if (s3) {
        r3.__webglDepthbuffer = [];
        for (let i3 = 0; i3 < 6; i3++) if (n2.bindFramebuffer(t3.FRAMEBUFFER, r3.__webglFramebuffer[i3]), void 0 === r3.__webglDepthbuffer[i3]) r3.__webglDepthbuffer[i3] = t3.createRenderbuffer(), D3(r3.__webglDepthbuffer[i3], e3, false);
        else {
          const n3 = e3.stencilBuffer ? t3.DEPTH_STENCIL_ATTACHMENT : t3.DEPTH_ATTACHMENT, s4 = r3.__webglDepthbuffer[i3];
          t3.bindRenderbuffer(t3.RENDERBUFFER, s4), t3.framebufferRenderbuffer(t3.FRAMEBUFFER, n3, t3.RENDERBUFFER, s4);
        }
      } else if (n2.bindFramebuffer(t3.FRAMEBUFFER, r3.__webglFramebuffer), void 0 === r3.__webglDepthbuffer) r3.__webglDepthbuffer = t3.createRenderbuffer(), D3(r3.__webglDepthbuffer, e3, false);
      else {
        const n3 = e3.stencilBuffer ? t3.DEPTH_STENCIL_ATTACHMENT : t3.DEPTH_ATTACHMENT, i3 = r3.__webglDepthbuffer;
        t3.bindRenderbuffer(t3.RENDERBUFFER, i3), t3.framebufferRenderbuffer(t3.FRAMEBUFFER, n3, t3.RENDERBUFFER, i3);
      }
      n2.bindFramebuffer(t3.FRAMEBUFFER, null);
    }
    const O3 = [], F3 = [];
    function B3(t4) {
      return Math.min(r2.maxSamples, t4.samples);
    }
    function z3(t4) {
      const n3 = i2.get(t4);
      return t4.samples > 0 && true === e2.has("WEBGL_multisampled_render_to_texture") && false !== n3.__useRenderToTexture;
    }
    function k3(t4, e3) {
      const n3 = t4.colorSpace, i3 = t4.format, r3 = t4.type;
      return true === t4.isCompressedTexture || true === t4.isVideoTexture || n3 !== Ke && n3 !== Ze && (ai.getTransfer(n3) === Qe ? i3 === kt && r3 === Et || console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", n3)), e3;
    }
    function V3(t4) {
      return "undefined" != typeof HTMLImageElement && t4 instanceof HTMLImageElement ? (c2.width = t4.naturalWidth || t4.width, c2.height = t4.naturalHeight || t4.height) : "undefined" != typeof VideoFrame && t4 instanceof VideoFrame ? (c2.width = t4.displayWidth, c2.height = t4.displayHeight) : (c2.width = t4.width, c2.height = t4.height), c2;
    }
    this.allocateTextureUnit = function() {
      const t4 = w3;
      return t4 >= r2.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + t4 + " texture units while this GPU supports only " + r2.maxTextures), w3 += 1, t4;
    }, this.resetTextureUnits = function() {
      w3 = 0;
    }, this.setTexture2D = E3, this.setTexture2DArray = function(e3, r3) {
      const s3 = i2.get(e3);
      e3.version > 0 && s3.__version !== e3.version ? L3(s3, e3, r3) : n2.bindTexture(t3.TEXTURE_2D_ARRAY, s3.__webglTexture, t3.TEXTURE0 + r3);
    }, this.setTexture3D = function(e3, r3) {
      const s3 = i2.get(e3);
      e3.version > 0 && s3.__version !== e3.version ? L3(s3, e3, r3) : n2.bindTexture(t3.TEXTURE_3D, s3.__webglTexture, t3.TEXTURE0 + r3);
    }, this.setTextureCube = function(e3, a3) {
      const o3 = i2.get(e3);
      e3.version > 0 && o3.__version !== e3.version ? function(e4, a4, o4) {
        if (6 !== a4.image.length) return;
        const l2 = P4(e4, a4), c3 = a4.source;
        n2.bindTexture(t3.TEXTURE_CUBE_MAP, e4.__webglTexture, t3.TEXTURE0 + o4);
        const h3 = i2.get(c3);
        if (c3.version !== h3.__version || true === l2) {
          n2.activeTexture(t3.TEXTURE0 + o4);
          const e5 = ai.getPrimaries(ai.workingColorSpace), i3 = a4.colorSpace === Ze ? null : ai.getPrimaries(a4.colorSpace), u4 = a4.colorSpace === Ze || e5 === i3 ? t3.NONE : t3.BROWSER_DEFAULT_WEBGL;
          t3.pixelStorei(t3.UNPACK_FLIP_Y_WEBGL, a4.flipY), t3.pixelStorei(t3.UNPACK_PREMULTIPLY_ALPHA_WEBGL, a4.premultiplyAlpha), t3.pixelStorei(t3.UNPACK_ALIGNMENT, a4.unpackAlignment), t3.pixelStorei(t3.UNPACK_COLORSPACE_CONVERSION_WEBGL, u4);
          const d3 = a4.isCompressedTexture || a4.image[0].isCompressedTexture, p4 = a4.image[0] && a4.image[0].isDataTexture, m3 = [];
          for (let t4 = 0; t4 < 6; t4++) m3[t4] = d3 || p4 ? p4 ? a4.image[t4].image : a4.image[t4] : f(a4.image[t4], true, r2.maxCubemapSize), m3[t4] = k3(a4, m3[t4]);
          const _3 = m3[0], y4 = s2.convert(a4.format, a4.colorSpace), S5 = s2.convert(a4.type), b3 = x2(a4.internalFormat, y4, S5, a4.colorSpace), T3 = true !== a4.isVideoTexture, w4 = void 0 === h3.__version || true === l2, E4 = c3.dataReady;
          let A4, R5 = M3(a4, _3);
          if (I3(t3.TEXTURE_CUBE_MAP, a4), d3) {
            T3 && w4 && n2.texStorage2D(t3.TEXTURE_CUBE_MAP, R5, b3, _3.width, _3.height);
            for (let e6 = 0; e6 < 6; e6++) {
              A4 = m3[e6].mipmaps;
              for (let i4 = 0; i4 < A4.length; i4++) {
                const r3 = A4[i4];
                a4.format !== kt ? null !== y4 ? T3 ? E4 && n2.compressedTexSubImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4, 0, 0, r3.width, r3.height, y4, r3.data) : n2.compressedTexImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4, b3, r3.width, r3.height, 0, r3.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : T3 ? E4 && n2.texSubImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4, 0, 0, r3.width, r3.height, y4, S5, r3.data) : n2.texImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4, b3, r3.width, r3.height, 0, y4, S5, r3.data);
              }
            }
          } else {
            if (A4 = a4.mipmaps, T3 && w4) {
              A4.length > 0 && R5++;
              const e6 = V3(m3[0]);
              n2.texStorage2D(t3.TEXTURE_CUBE_MAP, R5, b3, e6.width, e6.height);
            }
            for (let e6 = 0; e6 < 6; e6++) if (p4) {
              T3 ? E4 && n2.texSubImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, 0, 0, m3[e6].width, m3[e6].height, y4, S5, m3[e6].data) : n2.texImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, b3, m3[e6].width, m3[e6].height, 0, y4, S5, m3[e6].data);
              for (let i4 = 0; i4 < A4.length; i4++) {
                const r3 = A4[i4].image[e6].image;
                T3 ? E4 && n2.texSubImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4 + 1, 0, 0, r3.width, r3.height, y4, S5, r3.data) : n2.texImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4 + 1, b3, r3.width, r3.height, 0, y4, S5, r3.data);
              }
            } else {
              T3 ? E4 && n2.texSubImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, 0, 0, y4, S5, m3[e6]) : n2.texImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, 0, b3, y4, S5, m3[e6]);
              for (let i4 = 0; i4 < A4.length; i4++) {
                const r3 = A4[i4];
                T3 ? E4 && n2.texSubImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4 + 1, 0, 0, y4, S5, r3.image[e6]) : n2.texImage2D(t3.TEXTURE_CUBE_MAP_POSITIVE_X + e6, i4 + 1, b3, y4, S5, r3.image[e6]);
              }
            }
          }
          g3(a4) && v2(t3.TEXTURE_CUBE_MAP), h3.__version = c3.version, a4.onUpdate && a4.onUpdate(a4);
        }
        e4.__version = a4.version;
      }(o3, e3, a3) : n2.bindTexture(t3.TEXTURE_CUBE_MAP, o3.__webglTexture, t3.TEXTURE0 + a3);
    }, this.rebindTextures = function(e3, n3, r3) {
      const s3 = i2.get(e3);
      void 0 !== n3 && U3(s3.__webglFramebuffer, e3, e3.texture, t3.COLOR_ATTACHMENT0, t3.TEXTURE_2D, 0), void 0 !== r3 && N3(e3);
    }, this.setupRenderTarget = function(e3) {
      const r3 = e3.texture, o3 = i2.get(e3), l2 = i2.get(r3);
      e3.addEventListener("dispose", b2);
      const c3 = e3.textures, h3 = true === e3.isWebGLCubeRenderTarget, u4 = c3.length > 1;
      if (u4 || (void 0 === l2.__webglTexture && (l2.__webglTexture = t3.createTexture()), l2.__version = r3.version, a2.memory.textures++), h3) {
        o3.__webglFramebuffer = [];
        for (let e4 = 0; e4 < 6; e4++) if (r3.mipmaps && r3.mipmaps.length > 0) {
          o3.__webglFramebuffer[e4] = [];
          for (let n3 = 0; n3 < r3.mipmaps.length; n3++) o3.__webglFramebuffer[e4][n3] = t3.createFramebuffer();
        } else o3.__webglFramebuffer[e4] = t3.createFramebuffer();
      } else {
        if (r3.mipmaps && r3.mipmaps.length > 0) {
          o3.__webglFramebuffer = [];
          for (let e4 = 0; e4 < r3.mipmaps.length; e4++) o3.__webglFramebuffer[e4] = t3.createFramebuffer();
        } else o3.__webglFramebuffer = t3.createFramebuffer();
        if (u4) for (let e4 = 0, n3 = c3.length; e4 < n3; e4++) {
          const n4 = i2.get(c3[e4]);
          void 0 === n4.__webglTexture && (n4.__webglTexture = t3.createTexture(), a2.memory.textures++);
        }
        if (e3.samples > 0 && false === z3(e3)) {
          o3.__webglMultisampledFramebuffer = t3.createFramebuffer(), o3.__webglColorRenderbuffer = [], n2.bindFramebuffer(t3.FRAMEBUFFER, o3.__webglMultisampledFramebuffer);
          for (let n3 = 0; n3 < c3.length; n3++) {
            const i3 = c3[n3];
            o3.__webglColorRenderbuffer[n3] = t3.createRenderbuffer(), t3.bindRenderbuffer(t3.RENDERBUFFER, o3.__webglColorRenderbuffer[n3]);
            const r4 = s2.convert(i3.format, i3.colorSpace), a3 = s2.convert(i3.type), l3 = x2(i3.internalFormat, r4, a3, i3.colorSpace, true === e3.isXRRenderTarget), h4 = B3(e3);
            t3.renderbufferStorageMultisample(t3.RENDERBUFFER, h4, l3, e3.width, e3.height), t3.framebufferRenderbuffer(t3.FRAMEBUFFER, t3.COLOR_ATTACHMENT0 + n3, t3.RENDERBUFFER, o3.__webglColorRenderbuffer[n3]);
          }
          t3.bindRenderbuffer(t3.RENDERBUFFER, null), e3.depthBuffer && (o3.__webglDepthRenderbuffer = t3.createRenderbuffer(), D3(o3.__webglDepthRenderbuffer, e3, true)), n2.bindFramebuffer(t3.FRAMEBUFFER, null);
        }
      }
      if (h3) {
        n2.bindTexture(t3.TEXTURE_CUBE_MAP, l2.__webglTexture), I3(t3.TEXTURE_CUBE_MAP, r3);
        for (let n3 = 0; n3 < 6; n3++) if (r3.mipmaps && r3.mipmaps.length > 0) for (let i3 = 0; i3 < r3.mipmaps.length; i3++) U3(o3.__webglFramebuffer[n3][i3], e3, r3, t3.COLOR_ATTACHMENT0, t3.TEXTURE_CUBE_MAP_POSITIVE_X + n3, i3);
        else U3(o3.__webglFramebuffer[n3], e3, r3, t3.COLOR_ATTACHMENT0, t3.TEXTURE_CUBE_MAP_POSITIVE_X + n3, 0);
        g3(r3) && v2(t3.TEXTURE_CUBE_MAP), n2.unbindTexture();
      } else if (u4) {
        for (let r4 = 0, s3 = c3.length; r4 < s3; r4++) {
          const s4 = c3[r4], a3 = i2.get(s4);
          n2.bindTexture(t3.TEXTURE_2D, a3.__webglTexture), I3(t3.TEXTURE_2D, s4), U3(o3.__webglFramebuffer, e3, s4, t3.COLOR_ATTACHMENT0 + r4, t3.TEXTURE_2D, 0), g3(s4) && v2(t3.TEXTURE_2D);
        }
        n2.unbindTexture();
      } else {
        let i3 = t3.TEXTURE_2D;
        if ((e3.isWebGL3DRenderTarget || e3.isWebGLArrayRenderTarget) && (i3 = e3.isWebGL3DRenderTarget ? t3.TEXTURE_3D : t3.TEXTURE_2D_ARRAY), n2.bindTexture(i3, l2.__webglTexture), I3(i3, r3), r3.mipmaps && r3.mipmaps.length > 0) for (let n3 = 0; n3 < r3.mipmaps.length; n3++) U3(o3.__webglFramebuffer[n3], e3, r3, t3.COLOR_ATTACHMENT0, i3, n3);
        else U3(o3.__webglFramebuffer, e3, r3, t3.COLOR_ATTACHMENT0, i3, 0);
        g3(r3) && v2(i3), n2.unbindTexture();
      }
      e3.depthBuffer && N3(e3);
    }, this.updateRenderTargetMipmap = function(t4) {
      const e3 = t4.textures;
      for (let r3 = 0, s3 = e3.length; r3 < s3; r3++) {
        const s4 = e3[r3];
        if (g3(s4)) {
          const e4 = _2(t4), r4 = i2.get(s4).__webglTexture;
          n2.bindTexture(e4, r4), v2(e4), n2.unbindTexture();
        }
      }
    }, this.updateMultisampleRenderTarget = function(e3) {
      if (e3.samples > 0) {
        if (false === z3(e3)) {
          const r3 = e3.textures, s3 = e3.width, a3 = e3.height;
          let o3 = t3.COLOR_BUFFER_BIT;
          const c3 = e3.stencilBuffer ? t3.DEPTH_STENCIL_ATTACHMENT : t3.DEPTH_ATTACHMENT, h3 = i2.get(e3), u4 = r3.length > 1;
          if (u4) for (let e4 = 0; e4 < r3.length; e4++) n2.bindFramebuffer(t3.FRAMEBUFFER, h3.__webglMultisampledFramebuffer), t3.framebufferRenderbuffer(t3.FRAMEBUFFER, t3.COLOR_ATTACHMENT0 + e4, t3.RENDERBUFFER, null), n2.bindFramebuffer(t3.FRAMEBUFFER, h3.__webglFramebuffer), t3.framebufferTexture2D(t3.DRAW_FRAMEBUFFER, t3.COLOR_ATTACHMENT0 + e4, t3.TEXTURE_2D, null, 0);
          n2.bindFramebuffer(t3.READ_FRAMEBUFFER, h3.__webglMultisampledFramebuffer), n2.bindFramebuffer(t3.DRAW_FRAMEBUFFER, h3.__webglFramebuffer);
          for (let n3 = 0; n3 < r3.length; n3++) {
            if (e3.resolveDepthBuffer && (e3.depthBuffer && (o3 |= t3.DEPTH_BUFFER_BIT), e3.stencilBuffer && e3.resolveStencilBuffer && (o3 |= t3.STENCIL_BUFFER_BIT)), u4) {
              t3.framebufferRenderbuffer(t3.READ_FRAMEBUFFER, t3.COLOR_ATTACHMENT0, t3.RENDERBUFFER, h3.__webglColorRenderbuffer[n3]);
              const e4 = i2.get(r3[n3]).__webglTexture;
              t3.framebufferTexture2D(t3.DRAW_FRAMEBUFFER, t3.COLOR_ATTACHMENT0, t3.TEXTURE_2D, e4, 0);
            }
            t3.blitFramebuffer(0, 0, s3, a3, 0, 0, s3, a3, o3, t3.NEAREST), true === l && (O3.length = 0, F3.length = 0, O3.push(t3.COLOR_ATTACHMENT0 + n3), e3.depthBuffer && false === e3.resolveDepthBuffer && (O3.push(c3), F3.push(c3), t3.invalidateFramebuffer(t3.DRAW_FRAMEBUFFER, F3)), t3.invalidateFramebuffer(t3.READ_FRAMEBUFFER, O3));
          }
          if (n2.bindFramebuffer(t3.READ_FRAMEBUFFER, null), n2.bindFramebuffer(t3.DRAW_FRAMEBUFFER, null), u4) for (let e4 = 0; e4 < r3.length; e4++) {
            n2.bindFramebuffer(t3.FRAMEBUFFER, h3.__webglMultisampledFramebuffer), t3.framebufferRenderbuffer(t3.FRAMEBUFFER, t3.COLOR_ATTACHMENT0 + e4, t3.RENDERBUFFER, h3.__webglColorRenderbuffer[e4]);
            const s4 = i2.get(r3[e4]).__webglTexture;
            n2.bindFramebuffer(t3.FRAMEBUFFER, h3.__webglFramebuffer), t3.framebufferTexture2D(t3.DRAW_FRAMEBUFFER, t3.COLOR_ATTACHMENT0 + e4, t3.TEXTURE_2D, s4, 0);
          }
          n2.bindFramebuffer(t3.DRAW_FRAMEBUFFER, h3.__webglMultisampledFramebuffer);
        } else if (e3.depthBuffer && false === e3.resolveDepthBuffer && l) {
          const n3 = e3.stencilBuffer ? t3.DEPTH_STENCIL_ATTACHMENT : t3.DEPTH_ATTACHMENT;
          t3.invalidateFramebuffer(t3.DRAW_FRAMEBUFFER, [n3]);
        }
      }
    }, this.setupDepthRenderbuffer = N3, this.setupFrameBufferTexture = U3, this.useMultisampledRTT = z3;
  }
  function Wl(t3, e2) {
    return { convert: function(n2, i2 = "") {
      let r2;
      const s2 = ai.getTransfer(i2);
      if (n2 === Et) return t3.UNSIGNED_BYTE;
      if (n2 === Dt) return t3.UNSIGNED_SHORT_4_4_4_4;
      if (n2 === Nt) return t3.UNSIGNED_SHORT_5_5_5_1;
      if (n2 === Ft) return t3.UNSIGNED_INT_5_9_9_9_REV;
      if (n2 === At) return t3.BYTE;
      if (n2 === Rt) return t3.SHORT;
      if (n2 === Ct) return t3.UNSIGNED_SHORT;
      if (n2 === It) return t3.INT;
      if (n2 === Pt) return t3.UNSIGNED_INT;
      if (n2 === Lt) return t3.FLOAT;
      if (n2 === Ut) return t3.HALF_FLOAT;
      if (n2 === Bt) return t3.ALPHA;
      if (n2 === zt) return t3.RGB;
      if (n2 === kt) return t3.RGBA;
      if (n2 === Vt) return t3.LUMINANCE;
      if (n2 === Ht) return t3.LUMINANCE_ALPHA;
      if (n2 === Gt) return t3.DEPTH_COMPONENT;
      if (n2 === Wt) return t3.DEPTH_STENCIL;
      if (n2 === Xt) return t3.RED;
      if (n2 === jt) return t3.RED_INTEGER;
      if (n2 === qt) return t3.RG;
      if (n2 === Yt) return t3.RG_INTEGER;
      if (n2 === Jt) return t3.RGBA_INTEGER;
      if (n2 === Kt || n2 === $t || n2 === Qt || n2 === te) if (s2 === Qe) {
        if (r2 = e2.get("WEBGL_compressed_texture_s3tc_srgb"), null === r2) return null;
        if (n2 === Kt) return r2.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (n2 === $t) return r2.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (n2 === Qt) return r2.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (n2 === te) return r2.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else {
        if (r2 = e2.get("WEBGL_compressed_texture_s3tc"), null === r2) return null;
        if (n2 === Kt) return r2.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n2 === $t) return r2.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n2 === Qt) return r2.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n2 === te) return r2.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      }
      if (n2 === ee || n2 === ne || n2 === ie || n2 === re) {
        if (r2 = e2.get("WEBGL_compressed_texture_pvrtc"), null === r2) return null;
        if (n2 === ee) return r2.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n2 === ne) return r2.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n2 === ie) return r2.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n2 === re) return r2.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      }
      if (n2 === se || n2 === ae || n2 === oe) {
        if (r2 = e2.get("WEBGL_compressed_texture_etc"), null === r2) return null;
        if (n2 === se || n2 === ae) return s2 === Qe ? r2.COMPRESSED_SRGB8_ETC2 : r2.COMPRESSED_RGB8_ETC2;
        if (n2 === oe) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r2.COMPRESSED_RGBA8_ETC2_EAC;
      }
      if (n2 === le || n2 === ce || n2 === he || n2 === ue || n2 === de || n2 === pe || n2 === me || n2 === fe || n2 === ge || n2 === ve || n2 === _e || n2 === xe || n2 === ye || n2 === Me) {
        if (r2 = e2.get("WEBGL_compressed_texture_astc"), null === r2) return null;
        if (n2 === le) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r2.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n2 === ce) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r2.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n2 === he) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r2.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n2 === ue) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r2.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n2 === de) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r2.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n2 === pe) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r2.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n2 === me) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r2.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n2 === fe) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r2.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n2 === ge) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r2.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n2 === ve) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r2.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n2 === _e) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r2.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n2 === xe) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r2.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n2 === ye) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r2.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n2 === Me) return s2 === Qe ? r2.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r2.COMPRESSED_RGBA_ASTC_12x12_KHR;
      }
      if (n2 === Se || n2 === be || n2 === Te) {
        if (r2 = e2.get("EXT_texture_compression_bptc"), null === r2) return null;
        if (n2 === Se) return s2 === Qe ? r2.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r2.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n2 === be) return r2.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n2 === Te) return r2.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      }
      if (n2 === we || n2 === Ee || n2 === Ae || n2 === Re) {
        if (r2 = e2.get("EXT_texture_compression_rgtc"), null === r2) return null;
        if (n2 === Se) return r2.COMPRESSED_RED_RGTC1_EXT;
        if (n2 === Ee) return r2.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n2 === Ae) return r2.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n2 === Re) return r2.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      }
      return n2 === Ot ? t3.UNSIGNED_INT_24_8 : void 0 !== t3[n2] ? t3[n2] : null;
    } };
  }
  var Xl = class extends Js {
    constructor(t3 = []) {
      super(), this.isArrayCamera = true, this.cameras = t3;
    }
  };
  var jl = class extends Lr {
    constructor() {
      super(), this.isGroup = true, this.type = "Group";
    }
  };
  var ql = { type: "move" };
  var Yl = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return null === this._hand && (this._hand = new jl(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
    }
    getTargetRaySpace() {
      return null === this._targetRay && (this._targetRay = new jl(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new Ci(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new Ci()), this._targetRay;
    }
    getGripSpace() {
      return null === this._grip && (this._grip = new jl(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new Ci(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new Ci()), this._grip;
    }
    dispatchEvent(t3) {
      return null !== this._targetRay && this._targetRay.dispatchEvent(t3), null !== this._grip && this._grip.dispatchEvent(t3), null !== this._hand && this._hand.dispatchEvent(t3), this;
    }
    connect(t3) {
      if (t3 && t3.hand) {
        const e2 = this._hand;
        if (e2) for (const n2 of t3.hand.values()) this._getHandJoint(e2, n2);
      }
      return this.dispatchEvent({ type: "connected", data: t3 }), this;
    }
    disconnect(t3) {
      return this.dispatchEvent({ type: "disconnected", data: t3 }), null !== this._targetRay && (this._targetRay.visible = false), null !== this._grip && (this._grip.visible = false), null !== this._hand && (this._hand.visible = false), this;
    }
    update(t3, e2, n2) {
      let i2 = null, r2 = null, s2 = null;
      const a2 = this._targetRay, o2 = this._grip, l = this._hand;
      if (t3 && "visible-blurred" !== e2.session.visibilityState) {
        if (l && t3.hand) {
          s2 = true;
          for (const i4 of t3.hand.values()) {
            const t4 = e2.getJointPose(i4, n2), r4 = this._getHandJoint(l, i4);
            null !== t4 && (r4.matrix.fromArray(t4.transform.matrix), r4.matrix.decompose(r4.position, r4.rotation, r4.scale), r4.matrixWorldNeedsUpdate = true, r4.jointRadius = t4.radius), r4.visible = null !== t4;
          }
          const i3 = l.joints["index-finger-tip"], r3 = l.joints["thumb-tip"], a3 = i3.position.distanceTo(r3.position), o3 = 0.02, c2 = 5e-3;
          l.inputState.pinching && a3 > o3 + c2 ? (l.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t3.handedness, target: this })) : !l.inputState.pinching && a3 <= o3 - c2 && (l.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t3.handedness, target: this }));
        } else null !== o2 && t3.gripSpace && (r2 = e2.getPose(t3.gripSpace, n2), null !== r2 && (o2.matrix.fromArray(r2.transform.matrix), o2.matrix.decompose(o2.position, o2.rotation, o2.scale), o2.matrixWorldNeedsUpdate = true, r2.linearVelocity ? (o2.hasLinearVelocity = true, o2.linearVelocity.copy(r2.linearVelocity)) : o2.hasLinearVelocity = false, r2.angularVelocity ? (o2.hasAngularVelocity = true, o2.angularVelocity.copy(r2.angularVelocity)) : o2.hasAngularVelocity = false));
        null !== a2 && (i2 = e2.getPose(t3.targetRaySpace, n2), null === i2 && null !== r2 && (i2 = r2), null !== i2 && (a2.matrix.fromArray(i2.transform.matrix), a2.matrix.decompose(a2.position, a2.rotation, a2.scale), a2.matrixWorldNeedsUpdate = true, i2.linearVelocity ? (a2.hasLinearVelocity = true, a2.linearVelocity.copy(i2.linearVelocity)) : a2.hasLinearVelocity = false, i2.angularVelocity ? (a2.hasAngularVelocity = true, a2.angularVelocity.copy(i2.angularVelocity)) : a2.hasAngularVelocity = false, this.dispatchEvent(ql)));
      }
      return null !== a2 && (a2.visible = null !== i2), null !== o2 && (o2.visible = null !== r2), null !== l && (l.visible = null !== s2), this;
    }
    _getHandJoint(t3, e2) {
      if (void 0 === t3.joints[e2.jointName]) {
        const n2 = new jl();
        n2.matrixAutoUpdate = false, n2.visible = false, t3.joints[e2.jointName] = n2, t3.add(n2);
      }
      return t3.joints[e2.jointName];
    }
  };
  var Zl = class {
    constructor() {
      this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(t3, e2, n2) {
      if (null === this.texture) {
        const i2 = new yi();
        t3.properties.get(i2).__webglTexture = e2.texture, e2.depthNear == n2.depthNear && e2.depthFar == n2.depthFar || (this.depthNear = e2.depthNear, this.depthFar = e2.depthFar), this.texture = i2;
      }
    }
    getMesh(t3) {
      if (null !== this.texture && null === this.mesh) {
        const e2 = t3.cameras[0].viewport, n2 = new Xs({ vertexShader: "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}", fragmentShader: "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}", uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e2.z }, depthHeight: { value: e2.w } } });
        this.mesh = new Bs(new ha(20, 20), n2);
      }
      return this.mesh;
    }
    reset() {
      this.texture = null, this.mesh = null;
    }
    getDepthTexture() {
      return this.texture;
    }
  };
  var Jl = class extends Bn {
    constructor(t3, e2) {
      super();
      const n2 = this;
      let i2 = null, r2 = 1, s2 = null, a2 = "local-floor", o2 = 1, l = null, c2 = null, h2 = null, u3 = null, d2 = null, p3 = null;
      const m2 = new Zl(), f = e2.getContextAttributes();
      let g3 = null, v2 = null;
      const _2 = [], x2 = [], y3 = new Jn();
      let M3 = null;
      const S4 = new Js();
      S4.viewport = new Mi();
      const b2 = new Js();
      b2.viewport = new Mi();
      const T2 = [S4, b2], w3 = new Xl();
      let E3 = null, A3 = null;
      function R4(t4) {
        const e3 = x2.indexOf(t4.inputSource);
        if (-1 === e3) return;
        const n3 = _2[e3];
        void 0 !== n3 && (n3.update(t4.inputSource, t4.frame, l || s2), n3.dispatchEvent({ type: t4.type, data: t4.inputSource }));
      }
      function C3() {
        i2.removeEventListener("select", R4), i2.removeEventListener("selectstart", R4), i2.removeEventListener("selectend", R4), i2.removeEventListener("squeeze", R4), i2.removeEventListener("squeezestart", R4), i2.removeEventListener("squeezeend", R4), i2.removeEventListener("end", C3), i2.removeEventListener("inputsourceschange", I3);
        for (let t4 = 0; t4 < _2.length; t4++) {
          const e3 = x2[t4];
          null !== e3 && (x2[t4] = null, _2[t4].disconnect(e3));
        }
        E3 = null, A3 = null, m2.reset(), t3.setRenderTarget(g3), d2 = null, u3 = null, h2 = null, i2 = null, v2 = null, N3.stop(), n2.isPresenting = false, t3.setPixelRatio(M3), t3.setSize(y3.width, y3.height, false), n2.dispatchEvent({ type: "sessionend" });
      }
      function I3(t4) {
        for (let e3 = 0; e3 < t4.removed.length; e3++) {
          const n3 = t4.removed[e3], i3 = x2.indexOf(n3);
          i3 >= 0 && (x2[i3] = null, _2[i3].disconnect(n3));
        }
        for (let e3 = 0; e3 < t4.added.length; e3++) {
          const n3 = t4.added[e3];
          let i3 = x2.indexOf(n3);
          if (-1 === i3) {
            for (let t5 = 0; t5 < _2.length; t5++) {
              if (t5 >= x2.length) {
                x2.push(n3), i3 = t5;
                break;
              }
              if (null === x2[t5]) {
                x2[t5] = n3, i3 = t5;
                break;
              }
            }
            if (-1 === i3) break;
          }
          const r3 = _2[i3];
          r3 && r3.connect(n3);
        }
      }
      this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(t4) {
        let e3 = _2[t4];
        return void 0 === e3 && (e3 = new Yl(), _2[t4] = e3), e3.getTargetRaySpace();
      }, this.getControllerGrip = function(t4) {
        let e3 = _2[t4];
        return void 0 === e3 && (e3 = new Yl(), _2[t4] = e3), e3.getGripSpace();
      }, this.getHand = function(t4) {
        let e3 = _2[t4];
        return void 0 === e3 && (e3 = new Yl(), _2[t4] = e3), e3.getHandSpace();
      }, this.setFramebufferScaleFactor = function(t4) {
        r2 = t4, true === n2.isPresenting && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(t4) {
        a2 = t4, true === n2.isPresenting && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return l || s2;
      }, this.setReferenceSpace = function(t4) {
        l = t4;
      }, this.getBaseLayer = function() {
        return null !== u3 ? u3 : d2;
      }, this.getBinding = function() {
        return h2;
      }, this.getFrame = function() {
        return p3;
      }, this.getSession = function() {
        return i2;
      }, this.setSession = async function(c3) {
        if (i2 = c3, null !== i2) {
          if (g3 = t3.getRenderTarget(), i2.addEventListener("select", R4), i2.addEventListener("selectstart", R4), i2.addEventListener("selectend", R4), i2.addEventListener("squeeze", R4), i2.addEventListener("squeezestart", R4), i2.addEventListener("squeezeend", R4), i2.addEventListener("end", C3), i2.addEventListener("inputsourceschange", I3), true !== f.xrCompatible && await e2.makeXRCompatible(), M3 = t3.getPixelRatio(), t3.getSize(y3), void 0 === i2.renderState.layers) {
            const n3 = { antialias: f.antialias, alpha: true, depth: f.depth, stencil: f.stencil, framebufferScaleFactor: r2 };
            d2 = new XRWebGLLayer(i2, e2, n3), i2.updateRenderState({ baseLayer: d2 }), t3.setPixelRatio(1), t3.setSize(d2.framebufferWidth, d2.framebufferHeight, false), v2 = new bi(d2.framebufferWidth, d2.framebufferHeight, { format: kt, type: Et, colorSpace: t3.outputColorSpace, stencilBuffer: f.stencil });
          } else {
            let n3 = null, s3 = null, a3 = null;
            f.depth && (a3 = f.stencil ? e2.DEPTH24_STENCIL8 : e2.DEPTH_COMPONENT24, n3 = f.stencil ? Wt : Gt, s3 = f.stencil ? Ot : Pt);
            const o3 = { colorFormat: e2.RGBA8, depthFormat: a3, scaleFactor: r2 };
            h2 = new XRWebGLBinding(i2, e2), u3 = h2.createProjectionLayer(o3), i2.updateRenderState({ layers: [u3] }), t3.setPixelRatio(1), t3.setSize(u3.textureWidth, u3.textureHeight, false), v2 = new bi(u3.textureWidth, u3.textureHeight, { format: kt, type: Et, depthTexture: new Ya(u3.textureWidth, u3.textureHeight, s3, void 0, void 0, void 0, void 0, void 0, void 0, n3), stencilBuffer: f.stencil, colorSpace: t3.outputColorSpace, samples: f.antialias ? 4 : 0, resolveDepthBuffer: false === u3.ignoreDepthValues });
          }
          v2.isXRRenderTarget = true, this.setFoveation(o2), l = null, s2 = await i2.requestReferenceSpace(a2), N3.setContext(i2), N3.start(), n2.isPresenting = true, n2.dispatchEvent({ type: "sessionstart" });
        }
      }, this.getEnvironmentBlendMode = function() {
        if (null !== i2) return i2.environmentBlendMode;
      }, this.getDepthTexture = function() {
        return m2.getDepthTexture();
      };
      const P4 = new Ci(), L3 = new Ci();
      function U3(t4, e3) {
        null === e3 ? t4.matrixWorld.copy(t4.matrix) : t4.matrixWorld.multiplyMatrices(e3.matrixWorld, t4.matrix), t4.matrixWorldInverse.copy(t4.matrixWorld).invert();
      }
      this.updateCamera = function(t4) {
        if (null === i2) return;
        let e3 = t4.near, n3 = t4.far;
        null !== m2.texture && (m2.depthNear > 0 && (e3 = m2.depthNear), m2.depthFar > 0 && (n3 = m2.depthFar)), w3.near = b2.near = S4.near = e3, w3.far = b2.far = S4.far = n3, E3 === w3.near && A3 === w3.far || (i2.updateRenderState({ depthNear: w3.near, depthFar: w3.far }), E3 = w3.near, A3 = w3.far), S4.layers.mask = 2 | t4.layers.mask, b2.layers.mask = 4 | t4.layers.mask, w3.layers.mask = S4.layers.mask | b2.layers.mask;
        const r3 = t4.parent, s3 = w3.cameras;
        U3(w3, r3);
        for (let t5 = 0; t5 < s3.length; t5++) U3(s3[t5], r3);
        2 === s3.length ? function(t5, e4, n4) {
          P4.setFromMatrixPosition(e4.matrixWorld), L3.setFromMatrixPosition(n4.matrixWorld);
          const i3 = P4.distanceTo(L3), r4 = e4.projectionMatrix.elements, s4 = n4.projectionMatrix.elements, a3 = r4[14] / (r4[10] - 1), o3 = r4[14] / (r4[10] + 1), l2 = (r4[9] + 1) / r4[5], c3 = (r4[9] - 1) / r4[5], h3 = (r4[8] - 1) / r4[0], u4 = (s4[8] + 1) / s4[0], d3 = a3 * h3, p4 = a3 * u4, m3 = i3 / (-h3 + u4), f2 = m3 * -h3;
          if (e4.matrixWorld.decompose(t5.position, t5.quaternion, t5.scale), t5.translateX(f2), t5.translateZ(m3), t5.matrixWorld.compose(t5.position, t5.quaternion, t5.scale), t5.matrixWorldInverse.copy(t5.matrixWorld).invert(), -1 === r4[10]) t5.projectionMatrix.copy(e4.projectionMatrix), t5.projectionMatrixInverse.copy(e4.projectionMatrixInverse);
          else {
            const e5 = a3 + m3, n5 = o3 + m3, r5 = d3 - f2, s5 = p4 + (i3 - f2), h4 = l2 * o3 / n5 * e5, u5 = c3 * o3 / n5 * e5;
            t5.projectionMatrix.makePerspective(r5, s5, h4, u5, e5, n5), t5.projectionMatrixInverse.copy(t5.projectionMatrix).invert();
          }
        }(w3, S4, b2) : w3.projectionMatrix.copy(S4.projectionMatrix), function(t5, e4, n4) {
          null === n4 ? t5.matrix.copy(e4.matrixWorld) : (t5.matrix.copy(n4.matrixWorld), t5.matrix.invert(), t5.matrix.multiply(e4.matrixWorld));
          t5.matrix.decompose(t5.position, t5.quaternion, t5.scale), t5.updateMatrixWorld(true), t5.projectionMatrix.copy(e4.projectionMatrix), t5.projectionMatrixInverse.copy(e4.projectionMatrixInverse), t5.isPerspectiveCamera && (t5.fov = 2 * Hn * Math.atan(1 / t5.projectionMatrix.elements[5]), t5.zoom = 1);
        }(t4, w3, r3);
      }, this.getCamera = function() {
        return w3;
      }, this.getFoveation = function() {
        if (null !== u3 || null !== d2) return o2;
      }, this.setFoveation = function(t4) {
        o2 = t4, null !== u3 && (u3.fixedFoveation = t4), null !== d2 && void 0 !== d2.fixedFoveation && (d2.fixedFoveation = t4);
      }, this.hasDepthSensing = function() {
        return null !== m2.texture;
      }, this.getDepthSensingMesh = function() {
        return m2.getMesh(w3);
      };
      let D3 = null;
      const N3 = new la();
      N3.setAnimationLoop(function(e3, r3) {
        if (c2 = r3.getViewerPose(l || s2), p3 = r3, null !== c2) {
          const e4 = c2.views;
          null !== d2 && (t3.setRenderTargetFramebuffer(v2, d2.framebuffer), t3.setRenderTarget(v2));
          let n3 = false;
          e4.length !== w3.cameras.length && (w3.cameras.length = 0, n3 = true);
          for (let i3 = 0; i3 < e4.length; i3++) {
            const r5 = e4[i3];
            let s3 = null;
            if (null !== d2) s3 = d2.getViewport(r5);
            else {
              const e5 = h2.getViewSubImage(u3, r5);
              s3 = e5.viewport, 0 === i3 && (t3.setRenderTargetTextures(v2, e5.colorTexture, u3.ignoreDepthValues ? void 0 : e5.depthStencilTexture), t3.setRenderTarget(v2));
            }
            let a3 = T2[i3];
            void 0 === a3 && (a3 = new Js(), a3.layers.enable(i3), a3.viewport = new Mi(), T2[i3] = a3), a3.matrix.fromArray(r5.transform.matrix), a3.matrix.decompose(a3.position, a3.quaternion, a3.scale), a3.projectionMatrix.fromArray(r5.projectionMatrix), a3.projectionMatrixInverse.copy(a3.projectionMatrix).invert(), a3.viewport.set(s3.x, s3.y, s3.width, s3.height), 0 === i3 && (w3.matrix.copy(a3.matrix), w3.matrix.decompose(w3.position, w3.quaternion, w3.scale)), true === n3 && w3.cameras.push(a3);
          }
          const r4 = i2.enabledFeatures;
          if (r4 && r4.includes("depth-sensing")) {
            const n4 = h2.getDepthInformation(e4[0]);
            n4 && n4.isValid && n4.texture && m2.init(t3, n4, i2.renderState);
          }
        }
        for (let t4 = 0; t4 < _2.length; t4++) {
          const e4 = x2[t4], n3 = _2[t4];
          null !== e4 && void 0 !== n3 && n3.update(e4, r3, l || s2);
        }
        D3 && D3(e3, r3), r3.detectedPlanes && n2.dispatchEvent({ type: "planesdetected", data: r3 }), p3 = null;
      }), this.setAnimationLoop = function(t4) {
        D3 = t4;
      }, this.dispose = function() {
      };
    }
  };
  var Kl = new fr();
  var $l = new sr();
  function Ql(t3, e2) {
    function n2(t4, e3) {
      true === t4.matrixAutoUpdate && t4.updateMatrix(), e3.value.copy(t4.matrix);
    }
    function i2(t4, i3) {
      t4.opacity.value = i3.opacity, i3.color && t4.diffuse.value.copy(i3.color), i3.emissive && t4.emissive.value.copy(i3.emissive).multiplyScalar(i3.emissiveIntensity), i3.map && (t4.map.value = i3.map, n2(i3.map, t4.mapTransform)), i3.alphaMap && (t4.alphaMap.value = i3.alphaMap, n2(i3.alphaMap, t4.alphaMapTransform)), i3.bumpMap && (t4.bumpMap.value = i3.bumpMap, n2(i3.bumpMap, t4.bumpMapTransform), t4.bumpScale.value = i3.bumpScale, 1 === i3.side && (t4.bumpScale.value *= -1)), i3.normalMap && (t4.normalMap.value = i3.normalMap, n2(i3.normalMap, t4.normalMapTransform), t4.normalScale.value.copy(i3.normalScale), 1 === i3.side && t4.normalScale.value.negate()), i3.displacementMap && (t4.displacementMap.value = i3.displacementMap, n2(i3.displacementMap, t4.displacementMapTransform), t4.displacementScale.value = i3.displacementScale, t4.displacementBias.value = i3.displacementBias), i3.emissiveMap && (t4.emissiveMap.value = i3.emissiveMap, n2(i3.emissiveMap, t4.emissiveMapTransform)), i3.specularMap && (t4.specularMap.value = i3.specularMap, n2(i3.specularMap, t4.specularMapTransform)), i3.alphaTest > 0 && (t4.alphaTest.value = i3.alphaTest);
      const r2 = e2.get(i3), s2 = r2.envMap, a2 = r2.envMapRotation;
      s2 && (t4.envMap.value = s2, Kl.copy(a2), Kl.x *= -1, Kl.y *= -1, Kl.z *= -1, s2.isCubeTexture && false === s2.isRenderTargetTexture && (Kl.y *= -1, Kl.z *= -1), t4.envMapRotation.value.setFromMatrix4($l.makeRotationFromEuler(Kl)), t4.flipEnvMap.value = s2.isCubeTexture && false === s2.isRenderTargetTexture ? -1 : 1, t4.reflectivity.value = i3.reflectivity, t4.ior.value = i3.ior, t4.refractionRatio.value = i3.refractionRatio), i3.lightMap && (t4.lightMap.value = i3.lightMap, t4.lightMapIntensity.value = i3.lightMapIntensity, n2(i3.lightMap, t4.lightMapTransform)), i3.aoMap && (t4.aoMap.value = i3.aoMap, t4.aoMapIntensity.value = i3.aoMapIntensity, n2(i3.aoMap, t4.aoMapTransform));
    }
    return { refreshFogUniforms: function(e3, n3) {
      n3.color.getRGB(e3.fogColor.value, Gs(t3)), n3.isFog ? (e3.fogNear.value = n3.near, e3.fogFar.value = n3.far) : n3.isFogExp2 && (e3.fogDensity.value = n3.density);
    }, refreshMaterialUniforms: function(t4, r2, s2, a2, o2) {
      r2.isMeshBasicMaterial || r2.isMeshLambertMaterial ? i2(t4, r2) : r2.isMeshToonMaterial ? (i2(t4, r2), function(t5, e3) {
        e3.gradientMap && (t5.gradientMap.value = e3.gradientMap);
      }(t4, r2)) : r2.isMeshPhongMaterial ? (i2(t4, r2), function(t5, e3) {
        t5.specular.value.copy(e3.specular), t5.shininess.value = Math.max(e3.shininess, 1e-4);
      }(t4, r2)) : r2.isMeshStandardMaterial ? (i2(t4, r2), function(t5, e3) {
        t5.metalness.value = e3.metalness, e3.metalnessMap && (t5.metalnessMap.value = e3.metalnessMap, n2(e3.metalnessMap, t5.metalnessMapTransform));
        t5.roughness.value = e3.roughness, e3.roughnessMap && (t5.roughnessMap.value = e3.roughnessMap, n2(e3.roughnessMap, t5.roughnessMapTransform));
        e3.envMap && (t5.envMapIntensity.value = e3.envMapIntensity);
      }(t4, r2), r2.isMeshPhysicalMaterial && function(t5, e3, i3) {
        t5.ior.value = e3.ior, e3.sheen > 0 && (t5.sheenColor.value.copy(e3.sheenColor).multiplyScalar(e3.sheen), t5.sheenRoughness.value = e3.sheenRoughness, e3.sheenColorMap && (t5.sheenColorMap.value = e3.sheenColorMap, n2(e3.sheenColorMap, t5.sheenColorMapTransform)), e3.sheenRoughnessMap && (t5.sheenRoughnessMap.value = e3.sheenRoughnessMap, n2(e3.sheenRoughnessMap, t5.sheenRoughnessMapTransform)));
        e3.clearcoat > 0 && (t5.clearcoat.value = e3.clearcoat, t5.clearcoatRoughness.value = e3.clearcoatRoughness, e3.clearcoatMap && (t5.clearcoatMap.value = e3.clearcoatMap, n2(e3.clearcoatMap, t5.clearcoatMapTransform)), e3.clearcoatRoughnessMap && (t5.clearcoatRoughnessMap.value = e3.clearcoatRoughnessMap, n2(e3.clearcoatRoughnessMap, t5.clearcoatRoughnessMapTransform)), e3.clearcoatNormalMap && (t5.clearcoatNormalMap.value = e3.clearcoatNormalMap, n2(e3.clearcoatNormalMap, t5.clearcoatNormalMapTransform), t5.clearcoatNormalScale.value.copy(e3.clearcoatNormalScale), 1 === e3.side && t5.clearcoatNormalScale.value.negate()));
        e3.dispersion > 0 && (t5.dispersion.value = e3.dispersion);
        e3.iridescence > 0 && (t5.iridescence.value = e3.iridescence, t5.iridescenceIOR.value = e3.iridescenceIOR, t5.iridescenceThicknessMinimum.value = e3.iridescenceThicknessRange[0], t5.iridescenceThicknessMaximum.value = e3.iridescenceThicknessRange[1], e3.iridescenceMap && (t5.iridescenceMap.value = e3.iridescenceMap, n2(e3.iridescenceMap, t5.iridescenceMapTransform)), e3.iridescenceThicknessMap && (t5.iridescenceThicknessMap.value = e3.iridescenceThicknessMap, n2(e3.iridescenceThicknessMap, t5.iridescenceThicknessMapTransform)));
        e3.transmission > 0 && (t5.transmission.value = e3.transmission, t5.transmissionSamplerMap.value = i3.texture, t5.transmissionSamplerSize.value.set(i3.width, i3.height), e3.transmissionMap && (t5.transmissionMap.value = e3.transmissionMap, n2(e3.transmissionMap, t5.transmissionMapTransform)), t5.thickness.value = e3.thickness, e3.thicknessMap && (t5.thicknessMap.value = e3.thicknessMap, n2(e3.thicknessMap, t5.thicknessMapTransform)), t5.attenuationDistance.value = e3.attenuationDistance, t5.attenuationColor.value.copy(e3.attenuationColor));
        e3.anisotropy > 0 && (t5.anisotropyVector.value.set(e3.anisotropy * Math.cos(e3.anisotropyRotation), e3.anisotropy * Math.sin(e3.anisotropyRotation)), e3.anisotropyMap && (t5.anisotropyMap.value = e3.anisotropyMap, n2(e3.anisotropyMap, t5.anisotropyMapTransform)));
        t5.specularIntensity.value = e3.specularIntensity, t5.specularColor.value.copy(e3.specularColor), e3.specularColorMap && (t5.specularColorMap.value = e3.specularColorMap, n2(e3.specularColorMap, t5.specularColorMapTransform));
        e3.specularIntensityMap && (t5.specularIntensityMap.value = e3.specularIntensityMap, n2(e3.specularIntensityMap, t5.specularIntensityMapTransform));
      }(t4, r2, o2)) : r2.isMeshMatcapMaterial ? (i2(t4, r2), function(t5, e3) {
        e3.matcap && (t5.matcap.value = e3.matcap);
      }(t4, r2)) : r2.isMeshDepthMaterial ? i2(t4, r2) : r2.isMeshDistanceMaterial ? (i2(t4, r2), function(t5, n3) {
        const i3 = e2.get(n3).light;
        t5.referencePosition.value.setFromMatrixPosition(i3.matrixWorld), t5.nearDistance.value = i3.shadow.camera.near, t5.farDistance.value = i3.shadow.camera.far;
      }(t4, r2)) : r2.isMeshNormalMaterial ? i2(t4, r2) : r2.isLineBasicMaterial ? (function(t5, e3) {
        t5.diffuse.value.copy(e3.color), t5.opacity.value = e3.opacity, e3.map && (t5.map.value = e3.map, n2(e3.map, t5.mapTransform));
      }(t4, r2), r2.isLineDashedMaterial && function(t5, e3) {
        t5.dashSize.value = e3.dashSize, t5.totalSize.value = e3.dashSize + e3.gapSize, t5.scale.value = e3.scale;
      }(t4, r2)) : r2.isPointsMaterial ? function(t5, e3, i3, r3) {
        t5.diffuse.value.copy(e3.color), t5.opacity.value = e3.opacity, t5.size.value = e3.size * i3, t5.scale.value = 0.5 * r3, e3.map && (t5.map.value = e3.map, n2(e3.map, t5.uvTransform));
        e3.alphaMap && (t5.alphaMap.value = e3.alphaMap, n2(e3.alphaMap, t5.alphaMapTransform));
        e3.alphaTest > 0 && (t5.alphaTest.value = e3.alphaTest);
      }(t4, r2, s2, a2) : r2.isSpriteMaterial ? function(t5, e3) {
        t5.diffuse.value.copy(e3.color), t5.opacity.value = e3.opacity, t5.rotation.value = e3.rotation, e3.map && (t5.map.value = e3.map, n2(e3.map, t5.mapTransform));
        e3.alphaMap && (t5.alphaMap.value = e3.alphaMap, n2(e3.alphaMap, t5.alphaMapTransform));
        e3.alphaTest > 0 && (t5.alphaTest.value = e3.alphaTest);
      }(t4, r2) : r2.isShadowMaterial ? (t4.color.value.copy(r2.color), t4.opacity.value = r2.opacity) : r2.isShaderMaterial && (r2.uniformsNeedUpdate = false);
    } };
  }
  function tc(t3, e2, n2, i2) {
    let r2 = {}, s2 = {}, a2 = [];
    const o2 = t3.getParameter(t3.MAX_UNIFORM_BUFFER_BINDINGS);
    function l(t4, e3, n3, i3) {
      const r3 = t4.value, s3 = e3 + "_" + n3;
      if (void 0 === i3[s3]) return i3[s3] = "number" == typeof r3 || "boolean" == typeof r3 ? r3 : r3.clone(), true;
      {
        const t5 = i3[s3];
        if ("number" == typeof r3 || "boolean" == typeof r3) {
          if (t5 !== r3) return i3[s3] = r3, true;
        } else if (false === t5.equals(r3)) return t5.copy(r3), true;
      }
      return false;
    }
    function c2(t4) {
      const e3 = { boundary: 0, storage: 0 };
      return "number" == typeof t4 || "boolean" == typeof t4 ? (e3.boundary = 4, e3.storage = 4) : t4.isVector2 ? (e3.boundary = 8, e3.storage = 8) : t4.isVector3 || t4.isColor ? (e3.boundary = 16, e3.storage = 12) : t4.isVector4 ? (e3.boundary = 16, e3.storage = 16) : t4.isMatrix3 ? (e3.boundary = 48, e3.storage = 48) : t4.isMatrix4 ? (e3.boundary = 64, e3.storage = 64) : t4.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", t4), e3;
    }
    function h2(e3) {
      const n3 = e3.target;
      n3.removeEventListener("dispose", h2);
      const i3 = a2.indexOf(n3.__bindingPointIndex);
      a2.splice(i3, 1), t3.deleteBuffer(r2[n3.id]), delete r2[n3.id], delete s2[n3.id];
    }
    return { bind: function(t4, e3) {
      const n3 = e3.program;
      i2.uniformBlockBinding(t4, n3);
    }, update: function(n3, u3) {
      let d2 = r2[n3.id];
      void 0 === d2 && (!function(t4) {
        const e3 = t4.uniforms;
        let n4 = 0;
        const i3 = 16;
        for (let t5 = 0, r4 = e3.length; t5 < r4; t5++) {
          const r5 = Array.isArray(e3[t5]) ? e3[t5] : [e3[t5]];
          for (let t6 = 0, e4 = r5.length; t6 < e4; t6++) {
            const e5 = r5[t6], s3 = Array.isArray(e5.value) ? e5.value : [e5.value];
            for (let t7 = 0, r6 = s3.length; t7 < r6; t7++) {
              const r7 = c2(s3[t7]), a3 = n4 % i3, o3 = a3 % r7.boundary, l2 = a3 + o3;
              n4 += o3, 0 !== l2 && i3 - l2 < r7.storage && (n4 += i3 - l2), e5.__data = new Float32Array(r7.storage / Float32Array.BYTES_PER_ELEMENT), e5.__offset = n4, n4 += r7.storage;
            }
          }
        }
        const r3 = n4 % i3;
        r3 > 0 && (n4 += i3 - r3);
        t4.__size = n4, t4.__cache = {};
      }(n3), d2 = function(e3) {
        const n4 = function() {
          for (let t4 = 0; t4 < o2; t4++) if (-1 === a2.indexOf(t4)) return a2.push(t4), t4;
          return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
        }();
        e3.__bindingPointIndex = n4;
        const i3 = t3.createBuffer(), r3 = e3.__size, s3 = e3.usage;
        return t3.bindBuffer(t3.UNIFORM_BUFFER, i3), t3.bufferData(t3.UNIFORM_BUFFER, r3, s3), t3.bindBuffer(t3.UNIFORM_BUFFER, null), t3.bindBufferBase(t3.UNIFORM_BUFFER, n4, i3), i3;
      }(n3), r2[n3.id] = d2, n3.addEventListener("dispose", h2));
      const p3 = u3.program;
      i2.updateUBOMapping(n3, p3);
      const m2 = e2.render.frame;
      s2[n3.id] !== m2 && (!function(e3) {
        const n4 = r2[e3.id], i3 = e3.uniforms, s3 = e3.__cache;
        t3.bindBuffer(t3.UNIFORM_BUFFER, n4);
        for (let e4 = 0, n5 = i3.length; e4 < n5; e4++) {
          const n6 = Array.isArray(i3[e4]) ? i3[e4] : [i3[e4]];
          for (let i4 = 0, r3 = n6.length; i4 < r3; i4++) {
            const r4 = n6[i4];
            if (true === l(r4, e4, i4, s3)) {
              const e5 = r4.__offset, n7 = Array.isArray(r4.value) ? r4.value : [r4.value];
              let i5 = 0;
              for (let s4 = 0; s4 < n7.length; s4++) {
                const a3 = n7[s4], o3 = c2(a3);
                "number" == typeof a3 || "boolean" == typeof a3 ? (r4.__data[0] = a3, t3.bufferSubData(t3.UNIFORM_BUFFER, e5 + i5, r4.__data)) : a3.isMatrix3 ? (r4.__data[0] = a3.elements[0], r4.__data[1] = a3.elements[1], r4.__data[2] = a3.elements[2], r4.__data[3] = 0, r4.__data[4] = a3.elements[3], r4.__data[5] = a3.elements[4], r4.__data[6] = a3.elements[5], r4.__data[7] = 0, r4.__data[8] = a3.elements[6], r4.__data[9] = a3.elements[7], r4.__data[10] = a3.elements[8], r4.__data[11] = 0) : (a3.toArray(r4.__data, i5), i5 += o3.storage / Float32Array.BYTES_PER_ELEMENT);
              }
              t3.bufferSubData(t3.UNIFORM_BUFFER, e5, r4.__data);
            }
          }
        }
        t3.bindBuffer(t3.UNIFORM_BUFFER, null);
      }(n3), s2[n3.id] = m2);
    }, dispose: function() {
      for (const e3 in r2) t3.deleteBuffer(r2[e3]);
      a2 = [], r2 = {}, s2 = {};
    } };
  }
  var ec = class {
    constructor(e2 = {}) {
      const { canvas: n2 = ii(), context: i2 = null, depth: r2 = true, stencil: s2 = false, alpha: a2 = false, antialias: o2 = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c2 = false, powerPreference: h2 = "default", failIfMajorPerformanceCaveat: u3 = false, reverseDepthBuffer: d2 = false } = e2;
      let p3;
      if (this.isWebGLRenderer = true, null !== i2) {
        if ("undefined" != typeof WebGLRenderingContext && i2 instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        p3 = i2.getContextAttributes().alpha;
      } else p3 = a2;
      const m2 = new Uint32Array(4), f = new Int32Array(4);
      let g3 = null, v2 = null;
      const _2 = [], x2 = [];
      this.domElement = n2, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = Je, this.toneMapping = 0, this.toneMappingExposure = 1;
      const y3 = this;
      let M3 = false, S4 = 0, b2 = 0, T2 = null, w3 = -1, E3 = null;
      const A3 = new Mi(), R4 = new Mi();
      let C3 = null;
      const I3 = new Kr(0);
      let P4 = 0, L3 = n2.width, U3 = n2.height, D3 = 1, N3 = null, O3 = null;
      const F3 = new Mi(0, 0, L3, U3), B3 = new Mi(0, 0, L3, U3);
      let z3 = false;
      const k3 = new oa();
      let V3 = false, H4 = false;
      const G3 = new sr(), W4 = new sr(), X3 = new Ci(), j3 = new Mi(), q3 = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
      let Y2 = false;
      function Z2() {
        return null === T2 ? D3 : 1;
      }
      let J2, K2, $3, Q2, tt2, et3, nt2, it2, rt2, st2, at2, ot3, lt3, ct3, ht3, ut3, dt3, pt3, mt4, ft3, gt3, vt3, _t2, xt3, yt2 = i2;
      function Mt3(t3, e3) {
        return n2.getContext(t3, e3);
      }
      try {
        const e3 = { alpha: true, depth: r2, stencil: s2, antialias: o2, premultipliedAlpha: l, preserveDrawingBuffer: c2, powerPreference: h2, failIfMajorPerformanceCaveat: u3 };
        if ("setAttribute" in n2 && n2.setAttribute("data-engine", `three.js r${t}`), n2.addEventListener("webglcontextlost", wt2, false), n2.addEventListener("webglcontextrestored", At3, false), n2.addEventListener("webglcontextcreationerror", Rt3, false), null === yt2) {
          const t3 = "webgl2";
          if (yt2 = Mt3(t3, e3), null === yt2) throw Mt3(t3) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
        }
      } catch (t3) {
        throw console.error("THREE.WebGLRenderer: " + t3.message), t3;
      }
      function St3() {
        J2 = new Ha(yt2), J2.init(), vt3 = new Wl(yt2, J2), K2 = new ya(yt2, J2, e2, vt3), $3 = new kl(yt2, J2), K2.reverseDepthBuffer && d2 && $3.buffers.depth.setReversed(true), Q2 = new Xa(yt2), tt2 = new wl(), et3 = new Gl(yt2, J2, $3, tt2, K2, vt3, Q2), nt2 = new Sa(y3), it2 = new Va(y3), rt2 = new ca(yt2), _t2 = new _a(yt2, rt2), st2 = new Ga(yt2, rt2, Q2, _t2), at2 = new qa(yt2, st2, rt2, Q2), mt4 = new ja(yt2, K2, et3), ut3 = new Ma(tt2), ot3 = new Tl(y3, nt2, it2, J2, K2, _t2, ut3), lt3 = new Ql(y3, tt2), ct3 = new Cl(), ht3 = new Nl(J2), pt3 = new va(y3, nt2, it2, $3, at2, p3, l), dt3 = new Bl(y3, at2, K2), xt3 = new tc(yt2, Q2, K2, $3), ft3 = new xa(yt2, J2, Q2), gt3 = new Wa(yt2, J2, Q2), Q2.programs = ot3.programs, y3.capabilities = K2, y3.extensions = J2, y3.properties = tt2, y3.renderLists = ct3, y3.shadowMap = dt3, y3.state = $3, y3.info = Q2;
      }
      St3();
      const bt2 = new Jl(y3, yt2);
      function wt2(t3) {
        t3.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), M3 = true;
      }
      function At3() {
        console.log("THREE.WebGLRenderer: Context Restored."), M3 = false;
        const t3 = Q2.autoReset, e3 = dt3.enabled, n3 = dt3.autoUpdate, i3 = dt3.needsUpdate, r3 = dt3.type;
        St3(), Q2.autoReset = t3, dt3.enabled = e3, dt3.autoUpdate = n3, dt3.needsUpdate = i3, dt3.type = r3;
      }
      function Rt3(t3) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", t3.statusMessage);
      }
      function It3(t3) {
        const e3 = t3.target;
        e3.removeEventListener("dispose", It3), function(t4) {
          (function(t5) {
            const e4 = tt2.get(t5).programs;
            void 0 !== e4 && (e4.forEach(function(t6) {
              ot3.releaseProgram(t6);
            }), t5.isShaderMaterial && ot3.releaseShaderCache(t5));
          })(t4), tt2.remove(t4);
        }(e3);
      }
      function Lt3(t3, e3, n3) {
        true === t3.transparent && 2 === t3.side && false === t3.forceSinglePass ? (t3.side = 1, t3.needsUpdate = true, qt3(t3, e3, n3), t3.side = 0, t3.needsUpdate = true, qt3(t3, e3, n3), t3.side = 2) : qt3(t3, e3, n3);
      }
      this.xr = bt2, this.getContext = function() {
        return yt2;
      }, this.getContextAttributes = function() {
        return yt2.getContextAttributes();
      }, this.forceContextLoss = function() {
        const t3 = J2.get("WEBGL_lose_context");
        t3 && t3.loseContext();
      }, this.forceContextRestore = function() {
        const t3 = J2.get("WEBGL_lose_context");
        t3 && t3.restoreContext();
      }, this.getPixelRatio = function() {
        return D3;
      }, this.setPixelRatio = function(t3) {
        void 0 !== t3 && (D3 = t3, this.setSize(L3, U3, false));
      }, this.getSize = function(t3) {
        return t3.set(L3, U3);
      }, this.setSize = function(t3, e3, i3 = true) {
        bt2.isPresenting ? console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.") : (L3 = t3, U3 = e3, n2.width = Math.floor(t3 * D3), n2.height = Math.floor(e3 * D3), true === i3 && (n2.style.width = t3 + "px", n2.style.height = e3 + "px"), this.setViewport(0, 0, t3, e3));
      }, this.getDrawingBufferSize = function(t3) {
        return t3.set(L3 * D3, U3 * D3).floor();
      }, this.setDrawingBufferSize = function(t3, e3, i3) {
        L3 = t3, U3 = e3, D3 = i3, n2.width = Math.floor(t3 * i3), n2.height = Math.floor(e3 * i3), this.setViewport(0, 0, t3, e3);
      }, this.getCurrentViewport = function(t3) {
        return t3.copy(A3);
      }, this.getViewport = function(t3) {
        return t3.copy(F3);
      }, this.setViewport = function(t3, e3, n3, i3) {
        t3.isVector4 ? F3.set(t3.x, t3.y, t3.z, t3.w) : F3.set(t3, e3, n3, i3), $3.viewport(A3.copy(F3).multiplyScalar(D3).round());
      }, this.getScissor = function(t3) {
        return t3.copy(B3);
      }, this.setScissor = function(t3, e3, n3, i3) {
        t3.isVector4 ? B3.set(t3.x, t3.y, t3.z, t3.w) : B3.set(t3, e3, n3, i3), $3.scissor(R4.copy(B3).multiplyScalar(D3).round());
      }, this.getScissorTest = function() {
        return z3;
      }, this.setScissorTest = function(t3) {
        $3.setScissorTest(z3 = t3);
      }, this.setOpaqueSort = function(t3) {
        N3 = t3;
      }, this.setTransparentSort = function(t3) {
        O3 = t3;
      }, this.getClearColor = function(t3) {
        return t3.copy(pt3.getClearColor());
      }, this.setClearColor = function() {
        pt3.setClearColor.apply(pt3, arguments);
      }, this.getClearAlpha = function() {
        return pt3.getClearAlpha();
      }, this.setClearAlpha = function() {
        pt3.setClearAlpha.apply(pt3, arguments);
      }, this.clear = function(t3 = true, e3 = true, n3 = true) {
        let i3 = 0;
        if (t3) {
          let t4 = false;
          if (null !== T2) {
            const e4 = T2.texture.format;
            t4 = e4 === Jt || e4 === Yt || e4 === jt;
          }
          if (t4) {
            const t5 = T2.texture.type, e4 = t5 === Et || t5 === Pt || t5 === Ct || t5 === Ot || t5 === Dt || t5 === Nt, n4 = pt3.getClearColor(), i4 = pt3.getClearAlpha(), r3 = n4.r, s3 = n4.g, a3 = n4.b;
            e4 ? (m2[0] = r3, m2[1] = s3, m2[2] = a3, m2[3] = i4, yt2.clearBufferuiv(yt2.COLOR, 0, m2)) : (f[0] = r3, f[1] = s3, f[2] = a3, f[3] = i4, yt2.clearBufferiv(yt2.COLOR, 0, f));
          } else i3 |= yt2.COLOR_BUFFER_BIT;
        }
        e3 && (i3 |= yt2.DEPTH_BUFFER_BIT), n3 && (i3 |= yt2.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), yt2.clear(i3);
      }, this.clearColor = function() {
        this.clear(true, false, false);
      }, this.clearDepth = function() {
        this.clear(false, true, false);
      }, this.clearStencil = function() {
        this.clear(false, false, true);
      }, this.dispose = function() {
        n2.removeEventListener("webglcontextlost", wt2, false), n2.removeEventListener("webglcontextrestored", At3, false), n2.removeEventListener("webglcontextcreationerror", Rt3, false), ct3.dispose(), ht3.dispose(), tt2.dispose(), nt2.dispose(), it2.dispose(), at2.dispose(), _t2.dispose(), xt3.dispose(), ot3.dispose(), bt2.dispose(), bt2.removeEventListener("sessionstart", Bt3), bt2.removeEventListener("sessionend", zt3), kt3.stop();
      }, this.renderBufferDirect = function(t3, e3, n3, i3, r3, s3) {
        null === e3 && (e3 = q3);
        const a3 = r3.isMesh && r3.matrixWorld.determinant() < 0, o3 = function(t4, e4, n4, i4, r4) {
          true !== e4.isScene && (e4 = q3);
          et3.resetTextureUnits();
          const s4 = e4.fog, a4 = i4.isMeshStandardMaterial ? e4.environment : null, o4 = null === T2 ? y3.outputColorSpace : true === T2.isXRRenderTarget ? T2.texture.colorSpace : Ke, l3 = (i4.isMeshStandardMaterial ? it2 : nt2).get(i4.envMap || a4), c4 = true === i4.vertexColors && !!n4.attributes.color && 4 === n4.attributes.color.itemSize, h4 = !!n4.attributes.tangent && (!!i4.normalMap || i4.anisotropy > 0), u5 = !!n4.morphAttributes.position, d4 = !!n4.morphAttributes.normal, p5 = !!n4.morphAttributes.color;
          let m4 = 0;
          i4.toneMapped && (null !== T2 && true !== T2.isXRRenderTarget || (m4 = y3.toneMapping));
          const f3 = n4.morphAttributes.position || n4.morphAttributes.normal || n4.morphAttributes.color, g5 = void 0 !== f3 ? f3.length : 0, _3 = tt2.get(i4), x3 = v2.state.lights;
          if (true === V3 && (true === H4 || t4 !== E3)) {
            const e5 = t4 === E3 && i4.id === w3;
            ut3.setState(i4, t4, e5);
          }
          let M4 = false;
          i4.version === _3.__version ? _3.needsLights && _3.lightsStateVersion !== x3.state.version || _3.outputColorSpace !== o4 || r4.isBatchedMesh && false === _3.batching ? M4 = true : r4.isBatchedMesh || true !== _3.batching ? r4.isBatchedMesh && true === _3.batchingColor && null === r4.colorTexture || r4.isBatchedMesh && false === _3.batchingColor && null !== r4.colorTexture || r4.isInstancedMesh && false === _3.instancing ? M4 = true : r4.isInstancedMesh || true !== _3.instancing ? r4.isSkinnedMesh && false === _3.skinning ? M4 = true : r4.isSkinnedMesh || true !== _3.skinning ? r4.isInstancedMesh && true === _3.instancingColor && null === r4.instanceColor || r4.isInstancedMesh && false === _3.instancingColor && null !== r4.instanceColor || r4.isInstancedMesh && true === _3.instancingMorph && null === r4.morphTexture || r4.isInstancedMesh && false === _3.instancingMorph && null !== r4.morphTexture || _3.envMap !== l3 || true === i4.fog && _3.fog !== s4 ? M4 = true : void 0 === _3.numClippingPlanes || _3.numClippingPlanes === ut3.numPlanes && _3.numIntersection === ut3.numIntersection ? (_3.vertexAlphas !== c4 || _3.vertexTangents !== h4 || _3.morphTargets !== u5 || _3.morphNormals !== d4 || _3.morphColors !== p5 || _3.toneMapping !== m4 || _3.morphTargetsCount !== g5) && (M4 = true) : M4 = true : M4 = true : M4 = true : M4 = true : (M4 = true, _3.__version = i4.version);
          let S5 = _3.currentProgram;
          true === M4 && (S5 = qt3(i4, e4, r4));
          let b3 = false, A4 = false, R5 = false;
          const C4 = S5.getUniforms(), I4 = _3.uniforms;
          $3.useProgram(S5.program) && (b3 = true, A4 = true, R5 = true);
          i4.id !== w3 && (w3 = i4.id, A4 = true);
          if (b3 || E3 !== t4) {
            $3.buffers.depth.getReversed() ? (G3.copy(t4.projectionMatrix), function(t5) {
              const e6 = t5.elements;
              e6[2] = 0.5 * e6[2] + 0.5 * e6[3], e6[6] = 0.5 * e6[6] + 0.5 * e6[7], e6[10] = 0.5 * e6[10] + 0.5 * e6[11], e6[14] = 0.5 * e6[14] + 0.5 * e6[15];
            }(G3), function(t5) {
              const e6 = t5.elements;
              -1 === e6[11] ? (e6[10] = -e6[10] - 1, e6[14] = -e6[14]) : (e6[10] = -e6[10], e6[14] = 1 - e6[14]);
            }(G3), C4.setValue(yt2, "projectionMatrix", G3)) : C4.setValue(yt2, "projectionMatrix", t4.projectionMatrix), C4.setValue(yt2, "viewMatrix", t4.matrixWorldInverse);
            const e5 = C4.map.cameraPosition;
            void 0 !== e5 && e5.setValue(yt2, X3.setFromMatrixPosition(t4.matrixWorld)), K2.logarithmicDepthBuffer && C4.setValue(yt2, "logDepthBufFC", 2 / (Math.log(t4.far + 1) / Math.LN2)), (i4.isMeshPhongMaterial || i4.isMeshToonMaterial || i4.isMeshLambertMaterial || i4.isMeshBasicMaterial || i4.isMeshStandardMaterial || i4.isShaderMaterial) && C4.setValue(yt2, "isOrthographic", true === t4.isOrthographicCamera), E3 !== t4 && (E3 = t4, A4 = true, R5 = true);
          }
          if (r4.isSkinnedMesh) {
            C4.setOptional(yt2, r4, "bindMatrix"), C4.setOptional(yt2, r4, "bindMatrixInverse");
            const t5 = r4.skeleton;
            t5 && (null === t5.boneTexture && t5.computeBoneTexture(), C4.setValue(yt2, "boneTexture", t5.boneTexture, et3));
          }
          r4.isBatchedMesh && (C4.setOptional(yt2, r4, "batchingTexture"), C4.setValue(yt2, "batchingTexture", r4._matricesTexture, et3), C4.setOptional(yt2, r4, "batchingIdTexture"), C4.setValue(yt2, "batchingIdTexture", r4._indirectTexture, et3), C4.setOptional(yt2, r4, "batchingColorTexture"), null !== r4._colorsTexture && C4.setValue(yt2, "batchingColorTexture", r4._colorsTexture, et3));
          const P5 = n4.morphAttributes;
          void 0 === P5.position && void 0 === P5.normal && void 0 === P5.color || mt4.update(r4, n4, S5);
          (A4 || _3.receiveShadow !== r4.receiveShadow) && (_3.receiveShadow = r4.receiveShadow, C4.setValue(yt2, "receiveShadow", r4.receiveShadow));
          i4.isMeshGouraudMaterial && null !== i4.envMap && (I4.envMap.value = l3, I4.flipEnvMap.value = l3.isCubeTexture && false === l3.isRenderTargetTexture ? -1 : 1);
          i4.isMeshStandardMaterial && null === i4.envMap && null !== e4.environment && (I4.envMapIntensity.value = e4.environmentIntensity);
          A4 && (C4.setValue(yt2, "toneMappingExposure", y3.toneMappingExposure), _3.needsLights && (N4 = R5, (L4 = I4).ambientLightColor.needsUpdate = N4, L4.lightProbe.needsUpdate = N4, L4.directionalLights.needsUpdate = N4, L4.directionalLightShadows.needsUpdate = N4, L4.pointLights.needsUpdate = N4, L4.pointLightShadows.needsUpdate = N4, L4.spotLights.needsUpdate = N4, L4.spotLightShadows.needsUpdate = N4, L4.rectAreaLights.needsUpdate = N4, L4.hemisphereLights.needsUpdate = N4), s4 && true === i4.fog && lt3.refreshFogUniforms(I4, s4), lt3.refreshMaterialUniforms(I4, i4, D3, U3, v2.state.transmissionRenderTarget[t4.id]), tl.upload(yt2, Zt2(_3), I4, et3));
          var L4, N4;
          i4.isShaderMaterial && true === i4.uniformsNeedUpdate && (tl.upload(yt2, Zt2(_3), I4, et3), i4.uniformsNeedUpdate = false);
          i4.isSpriteMaterial && C4.setValue(yt2, "center", r4.center);
          if (C4.setValue(yt2, "modelViewMatrix", r4.modelViewMatrix), C4.setValue(yt2, "normalMatrix", r4.normalMatrix), C4.setValue(yt2, "modelMatrix", r4.matrixWorld), i4.isShaderMaterial || i4.isRawShaderMaterial) {
            const t5 = i4.uniformsGroups;
            for (let e5 = 0, n5 = t5.length; e5 < n5; e5++) {
              const n6 = t5[e5];
              xt3.update(n6, S5), xt3.bind(n6, S5);
            }
          }
          return S5;
        }(t3, e3, n3, i3, r3);
        $3.setMaterial(i3, a3);
        let l2 = n3.index, c3 = 1;
        if (true === i3.wireframe) {
          if (l2 = st2.getWireframeAttribute(n3), void 0 === l2) return;
          c3 = 2;
        }
        const h3 = n3.drawRange, u4 = n3.attributes.position;
        let d3 = h3.start * c3, p4 = (h3.start + h3.count) * c3;
        null !== s3 && (d3 = Math.max(d3, s3.start * c3), p4 = Math.min(p4, (s3.start + s3.count) * c3)), null !== l2 ? (d3 = Math.max(d3, 0), p4 = Math.min(p4, l2.count)) : null != u4 && (d3 = Math.max(d3, 0), p4 = Math.min(p4, u4.count));
        const m3 = p4 - d3;
        if (m3 < 0 || m3 === 1 / 0) return;
        let f2;
        _t2.setup(r3, i3, o3, n3, l2);
        let g4 = ft3;
        if (null !== l2 && (f2 = rt2.get(l2), g4 = gt3, g4.setIndex(f2)), r3.isMesh) true === i3.wireframe ? ($3.setLineWidth(i3.wireframeLinewidth * Z2()), g4.setMode(yt2.LINES)) : g4.setMode(yt2.TRIANGLES);
        else if (r3.isLine) {
          let t4 = i3.linewidth;
          void 0 === t4 && (t4 = 1), $3.setLineWidth(t4 * Z2()), r3.isLineSegments ? g4.setMode(yt2.LINES) : r3.isLineLoop ? g4.setMode(yt2.LINE_LOOP) : g4.setMode(yt2.LINE_STRIP);
        } else r3.isPoints ? g4.setMode(yt2.POINTS) : r3.isSprite && g4.setMode(yt2.TRIANGLES);
        if (r3.isBatchedMesh) if (null !== r3._multiDrawInstances) g4.renderMultiDrawInstances(r3._multiDrawStarts, r3._multiDrawCounts, r3._multiDrawCount, r3._multiDrawInstances);
        else if (J2.get("WEBGL_multi_draw")) g4.renderMultiDraw(r3._multiDrawStarts, r3._multiDrawCounts, r3._multiDrawCount);
        else {
          const t4 = r3._multiDrawStarts, e4 = r3._multiDrawCounts, n4 = r3._multiDrawCount, s4 = l2 ? rt2.get(l2).bytesPerElement : 1, a4 = tt2.get(i3).currentProgram.getUniforms();
          for (let i4 = 0; i4 < n4; i4++) a4.setValue(yt2, "_gl_DrawID", i4), g4.render(t4[i4] / s4, e4[i4]);
        }
        else if (r3.isInstancedMesh) g4.renderInstances(d3, m3, r3.count);
        else if (n3.isInstancedBufferGeometry) {
          const t4 = void 0 !== n3._maxInstanceCount ? n3._maxInstanceCount : 1 / 0, e4 = Math.min(n3.instanceCount, t4);
          g4.renderInstances(d3, m3, e4);
        } else g4.render(d3, m3);
      }, this.compile = function(t3, e3, n3 = null) {
        null === n3 && (n3 = t3), v2 = ht3.get(n3), v2.init(e3), x2.push(v2), n3.traverseVisible(function(t4) {
          t4.isLight && t4.layers.test(e3.layers) && (v2.pushLight(t4), t4.castShadow && v2.pushShadow(t4));
        }), t3 !== n3 && t3.traverseVisible(function(t4) {
          t4.isLight && t4.layers.test(e3.layers) && (v2.pushLight(t4), t4.castShadow && v2.pushShadow(t4));
        }), v2.setupLights();
        const i3 = /* @__PURE__ */ new Set();
        return t3.traverse(function(t4) {
          if (!(t4.isMesh || t4.isPoints || t4.isLine || t4.isSprite)) return;
          const e4 = t4.material;
          if (e4) if (Array.isArray(e4)) for (let r3 = 0; r3 < e4.length; r3++) {
            const s3 = e4[r3];
            Lt3(s3, n3, t4), i3.add(s3);
          }
          else Lt3(e4, n3, t4), i3.add(e4);
        }), x2.pop(), v2 = null, i3;
      }, this.compileAsync = function(t3, e3, n3 = null) {
        const i3 = this.compile(t3, e3, n3);
        return new Promise((e4) => {
          function n4() {
            i3.forEach(function(t4) {
              tt2.get(t4).currentProgram.isReady() && i3.delete(t4);
            }), 0 !== i3.size ? setTimeout(n4, 10) : e4(t3);
          }
          null !== J2.get("KHR_parallel_shader_compile") ? n4() : setTimeout(n4, 10);
        });
      };
      let Ft3 = null;
      function Bt3() {
        kt3.stop();
      }
      function zt3() {
        kt3.start();
      }
      const kt3 = new la();
      function Vt3(t3, e3, n3, i3) {
        if (false === t3.visible) return;
        if (t3.layers.test(e3.layers)) {
          if (t3.isGroup) n3 = t3.renderOrder;
          else if (t3.isLOD) true === t3.autoUpdate && t3.update(e3);
          else if (t3.isLight) v2.pushLight(t3), t3.castShadow && v2.pushShadow(t3);
          else if (t3.isSprite) {
            if (!t3.frustumCulled || k3.intersectsSprite(t3)) {
              i3 && j3.setFromMatrixPosition(t3.matrixWorld).applyMatrix4(W4);
              const e4 = at2.update(t3), r4 = t3.material;
              r4.visible && g3.push(t3, e4, r4, n3, j3.z, null);
            }
          } else if ((t3.isMesh || t3.isLine || t3.isPoints) && (!t3.frustumCulled || k3.intersectsObject(t3))) {
            const e4 = at2.update(t3), r4 = t3.material;
            if (i3 && (void 0 !== t3.boundingSphere ? (null === t3.boundingSphere && t3.computeBoundingSphere(), j3.copy(t3.boundingSphere.center)) : (null === e4.boundingSphere && e4.computeBoundingSphere(), j3.copy(e4.boundingSphere.center)), j3.applyMatrix4(t3.matrixWorld).applyMatrix4(W4)), Array.isArray(r4)) {
              const i4 = e4.groups;
              for (let s3 = 0, a3 = i4.length; s3 < a3; s3++) {
                const a4 = i4[s3], o3 = r4[a4.materialIndex];
                o3 && o3.visible && g3.push(t3, e4, o3, n3, j3.z, a4);
              }
            } else r4.visible && g3.push(t3, e4, r4, n3, j3.z, null);
          }
        }
        const r3 = t3.children;
        for (let t4 = 0, s3 = r3.length; t4 < s3; t4++) Vt3(r3[t4], e3, n3, i3);
      }
      function Ht3(t3, e3, n3, i3) {
        const r3 = t3.opaque, s3 = t3.transmissive, a3 = t3.transparent;
        v2.setupLightsView(n3), true === V3 && ut3.setGlobalState(y3.clippingPlanes, n3), i3 && $3.viewport(A3.copy(i3)), r3.length > 0 && Wt3(r3, e3, n3), s3.length > 0 && Wt3(s3, e3, n3), a3.length > 0 && Wt3(a3, e3, n3), $3.buffers.depth.setTest(true), $3.buffers.depth.setMask(true), $3.buffers.color.setMask(true), $3.setPolygonOffset(false);
      }
      function Gt3(t3, e3, n3, i3) {
        if (null !== (true === n3.isScene ? n3.overrideMaterial : null)) return;
        void 0 === v2.state.transmissionRenderTarget[i3.id] && (v2.state.transmissionRenderTarget[i3.id] = new bi(1, 1, { generateMipmaps: true, type: J2.has("EXT_color_buffer_half_float") || J2.has("EXT_color_buffer_float") ? Ut : Et, minFilter: Tt, samples: 4, stencilBuffer: s2, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: ai.workingColorSpace }));
        const r3 = v2.state.transmissionRenderTarget[i3.id], a3 = i3.viewport || A3;
        r3.setSize(a3.z, a3.w);
        const o3 = y3.getRenderTarget();
        y3.setRenderTarget(r3), y3.getClearColor(I3), P4 = y3.getClearAlpha(), P4 < 1 && y3.setClearColor(16777215, 0.5), y3.clear(), Y2 && pt3.render(n3);
        const l2 = y3.toneMapping;
        y3.toneMapping = 0;
        const c3 = i3.viewport;
        if (void 0 !== i3.viewport && (i3.viewport = void 0), v2.setupLightsView(i3), true === V3 && ut3.setGlobalState(y3.clippingPlanes, i3), Wt3(t3, n3, i3), et3.updateMultisampleRenderTarget(r3), et3.updateRenderTargetMipmap(r3), false === J2.has("WEBGL_multisampled_render_to_texture")) {
          let t4 = false;
          for (let r4 = 0, s3 = e3.length; r4 < s3; r4++) {
            const s4 = e3[r4], a4 = s4.object, o4 = s4.geometry, l3 = s4.material, c4 = s4.group;
            if (2 === l3.side && a4.layers.test(i3.layers)) {
              const e4 = l3.side;
              l3.side = 1, l3.needsUpdate = true, Xt3(a4, n3, i3, o4, l3, c4), l3.side = e4, l3.needsUpdate = true, t4 = true;
            }
          }
          true === t4 && (et3.updateMultisampleRenderTarget(r3), et3.updateRenderTargetMipmap(r3));
        }
        y3.setRenderTarget(o3), y3.setClearColor(I3, P4), void 0 !== c3 && (i3.viewport = c3), y3.toneMapping = l2;
      }
      function Wt3(t3, e3, n3) {
        const i3 = true === e3.isScene ? e3.overrideMaterial : null;
        for (let r3 = 0, s3 = t3.length; r3 < s3; r3++) {
          const s4 = t3[r3], a3 = s4.object, o3 = s4.geometry, l2 = null === i3 ? s4.material : i3, c3 = s4.group;
          a3.layers.test(n3.layers) && Xt3(a3, e3, n3, o3, l2, c3);
        }
      }
      function Xt3(t3, e3, n3, i3, r3, s3) {
        t3.onBeforeRender(y3, e3, n3, i3, r3, s3), t3.modelViewMatrix.multiplyMatrices(n3.matrixWorldInverse, t3.matrixWorld), t3.normalMatrix.getNormalMatrix(t3.modelViewMatrix), r3.onBeforeRender(y3, e3, n3, i3, t3, s3), true === r3.transparent && 2 === r3.side && false === r3.forceSinglePass ? (r3.side = 1, r3.needsUpdate = true, y3.renderBufferDirect(n3, e3, i3, r3, t3, s3), r3.side = 0, r3.needsUpdate = true, y3.renderBufferDirect(n3, e3, i3, r3, t3, s3), r3.side = 2) : y3.renderBufferDirect(n3, e3, i3, r3, t3, s3), t3.onAfterRender(y3, e3, n3, i3, r3, s3);
      }
      function qt3(t3, e3, n3) {
        true !== e3.isScene && (e3 = q3);
        const i3 = tt2.get(t3), r3 = v2.state.lights, s3 = v2.state.shadowsArray, a3 = r3.state.version, o3 = ot3.getParameters(t3, r3.state, s3, e3, n3), l2 = ot3.getProgramCacheKey(o3);
        let c3 = i3.programs;
        i3.environment = t3.isMeshStandardMaterial ? e3.environment : null, i3.fog = e3.fog, i3.envMap = (t3.isMeshStandardMaterial ? it2 : nt2).get(t3.envMap || i3.environment), i3.envMapRotation = null !== i3.environment && null === t3.envMap ? e3.environmentRotation : t3.envMapRotation, void 0 === c3 && (t3.addEventListener("dispose", It3), c3 = /* @__PURE__ */ new Map(), i3.programs = c3);
        let h3 = c3.get(l2);
        if (void 0 !== h3) {
          if (i3.currentProgram === h3 && i3.lightsStateVersion === a3) return Kt3(t3, o3), h3;
        } else o3.uniforms = ot3.getUniforms(t3), t3.onBeforeCompile(o3, y3), h3 = ot3.acquireProgram(o3, l2), c3.set(l2, h3), i3.uniforms = o3.uniforms;
        const u4 = i3.uniforms;
        return (t3.isShaderMaterial || t3.isRawShaderMaterial) && true !== t3.clipping || (u4.clippingPlanes = ut3.uniform), Kt3(t3, o3), i3.needsLights = function(t4) {
          return t4.isMeshLambertMaterial || t4.isMeshToonMaterial || t4.isMeshPhongMaterial || t4.isMeshStandardMaterial || t4.isShadowMaterial || t4.isShaderMaterial && true === t4.lights;
        }(t3), i3.lightsStateVersion = a3, i3.needsLights && (u4.ambientLightColor.value = r3.state.ambient, u4.lightProbe.value = r3.state.probe, u4.directionalLights.value = r3.state.directional, u4.directionalLightShadows.value = r3.state.directionalShadow, u4.spotLights.value = r3.state.spot, u4.spotLightShadows.value = r3.state.spotShadow, u4.rectAreaLights.value = r3.state.rectArea, u4.ltc_1.value = r3.state.rectAreaLTC1, u4.ltc_2.value = r3.state.rectAreaLTC2, u4.pointLights.value = r3.state.point, u4.pointLightShadows.value = r3.state.pointShadow, u4.hemisphereLights.value = r3.state.hemi, u4.directionalShadowMap.value = r3.state.directionalShadowMap, u4.directionalShadowMatrix.value = r3.state.directionalShadowMatrix, u4.spotShadowMap.value = r3.state.spotShadowMap, u4.spotLightMatrix.value = r3.state.spotLightMatrix, u4.spotLightMap.value = r3.state.spotLightMap, u4.pointShadowMap.value = r3.state.pointShadowMap, u4.pointShadowMatrix.value = r3.state.pointShadowMatrix), i3.currentProgram = h3, i3.uniformsList = null, h3;
      }
      function Zt2(t3) {
        if (null === t3.uniformsList) {
          const e3 = t3.currentProgram.getUniforms();
          t3.uniformsList = tl.seqWithValue(e3.seq, t3.uniforms);
        }
        return t3.uniformsList;
      }
      function Kt3(t3, e3) {
        const n3 = tt2.get(t3);
        n3.outputColorSpace = e3.outputColorSpace, n3.batching = e3.batching, n3.batchingColor = e3.batchingColor, n3.instancing = e3.instancing, n3.instancingColor = e3.instancingColor, n3.instancingMorph = e3.instancingMorph, n3.skinning = e3.skinning, n3.morphTargets = e3.morphTargets, n3.morphNormals = e3.morphNormals, n3.morphColors = e3.morphColors, n3.morphTargetsCount = e3.morphTargetsCount, n3.numClippingPlanes = e3.numClippingPlanes, n3.numIntersection = e3.numClipIntersection, n3.vertexAlphas = e3.vertexAlphas, n3.vertexTangents = e3.vertexTangents, n3.toneMapping = e3.toneMapping;
      }
      kt3.setAnimationLoop(function(t3) {
        Ft3 && Ft3(t3);
      }), "undefined" != typeof self && kt3.setContext(self), this.setAnimationLoop = function(t3) {
        Ft3 = t3, bt2.setAnimationLoop(t3), null === t3 ? kt3.stop() : kt3.start();
      }, bt2.addEventListener("sessionstart", Bt3), bt2.addEventListener("sessionend", zt3), this.render = function(t3, e3) {
        if (void 0 !== e3 && true !== e3.isCamera) return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        if (true === M3) return;
        if (true === t3.matrixWorldAutoUpdate && t3.updateMatrixWorld(), null === e3.parent && true === e3.matrixWorldAutoUpdate && e3.updateMatrixWorld(), true === bt2.enabled && true === bt2.isPresenting && (true === bt2.cameraAutoUpdate && bt2.updateCamera(e3), e3 = bt2.getCamera()), true === t3.isScene && t3.onBeforeRender(y3, t3, e3, T2), v2 = ht3.get(t3, x2.length), v2.init(e3), x2.push(v2), W4.multiplyMatrices(e3.projectionMatrix, e3.matrixWorldInverse), k3.setFromProjectionMatrix(W4), H4 = this.localClippingEnabled, V3 = ut3.init(this.clippingPlanes, H4), g3 = ct3.get(t3, _2.length), g3.init(), _2.push(g3), true === bt2.enabled && true === bt2.isPresenting) {
          const t4 = y3.xr.getDepthSensingMesh();
          null !== t4 && Vt3(t4, e3, -1 / 0, y3.sortObjects);
        }
        Vt3(t3, e3, 0, y3.sortObjects), g3.finish(), true === y3.sortObjects && g3.sort(N3, O3), Y2 = false === bt2.enabled || false === bt2.isPresenting || false === bt2.hasDepthSensing(), Y2 && pt3.addToRenderList(g3, t3), this.info.render.frame++, true === V3 && ut3.beginShadows();
        const n3 = v2.state.shadowsArray;
        dt3.render(n3, t3, e3), true === V3 && ut3.endShadows(), true === this.info.autoReset && this.info.reset();
        const i3 = g3.opaque, r3 = g3.transmissive;
        if (v2.setupLights(), e3.isArrayCamera) {
          const n4 = e3.cameras;
          if (r3.length > 0) for (let e4 = 0, s3 = n4.length; e4 < s3; e4++) {
            Gt3(i3, r3, t3, n4[e4]);
          }
          Y2 && pt3.render(t3);
          for (let e4 = 0, i4 = n4.length; e4 < i4; e4++) {
            const i5 = n4[e4];
            Ht3(g3, t3, i5, i5.viewport);
          }
        } else r3.length > 0 && Gt3(i3, r3, t3, e3), Y2 && pt3.render(t3), Ht3(g3, t3, e3);
        null !== T2 && (et3.updateMultisampleRenderTarget(T2), et3.updateRenderTargetMipmap(T2)), true === t3.isScene && t3.onAfterRender(y3, t3, e3), _t2.resetDefaultState(), w3 = -1, E3 = null, x2.pop(), x2.length > 0 ? (v2 = x2[x2.length - 1], true === V3 && ut3.setGlobalState(y3.clippingPlanes, v2.state.camera)) : v2 = null, _2.pop(), g3 = _2.length > 0 ? _2[_2.length - 1] : null;
      }, this.getActiveCubeFace = function() {
        return S4;
      }, this.getActiveMipmapLevel = function() {
        return b2;
      }, this.getRenderTarget = function() {
        return T2;
      }, this.setRenderTargetTextures = function(t3, e3, n3) {
        tt2.get(t3.texture).__webglTexture = e3, tt2.get(t3.depthTexture).__webglTexture = n3;
        const i3 = tt2.get(t3);
        i3.__hasExternalTextures = true, i3.__autoAllocateDepthBuffer = void 0 === n3, i3.__autoAllocateDepthBuffer || true === J2.has("WEBGL_multisampled_render_to_texture") && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), i3.__useRenderToTexture = false);
      }, this.setRenderTargetFramebuffer = function(t3, e3) {
        const n3 = tt2.get(t3);
        n3.__webglFramebuffer = e3, n3.__useDefaultFramebuffer = void 0 === e3;
      }, this.setRenderTarget = function(t3, e3 = 0, n3 = 0) {
        T2 = t3, S4 = e3, b2 = n3;
        let i3 = true, r3 = null, s3 = false, a3 = false;
        if (t3) {
          const o3 = tt2.get(t3);
          if (void 0 !== o3.__useDefaultFramebuffer) $3.bindFramebuffer(yt2.FRAMEBUFFER, null), i3 = false;
          else if (void 0 === o3.__webglFramebuffer) et3.setupRenderTarget(t3);
          else if (o3.__hasExternalTextures) et3.rebindTextures(t3, tt2.get(t3.texture).__webglTexture, tt2.get(t3.depthTexture).__webglTexture);
          else if (t3.depthBuffer) {
            const e4 = t3.depthTexture;
            if (o3.__boundDepthTexture !== e4) {
              if (null !== e4 && tt2.has(e4) && (t3.width !== e4.image.width || t3.height !== e4.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              et3.setupDepthRenderbuffer(t3);
            }
          }
          const l2 = t3.texture;
          (l2.isData3DTexture || l2.isDataArrayTexture || l2.isCompressedArrayTexture) && (a3 = true);
          const c3 = tt2.get(t3).__webglFramebuffer;
          t3.isWebGLCubeRenderTarget ? (r3 = Array.isArray(c3[e3]) ? c3[e3][n3] : c3[e3], s3 = true) : r3 = t3.samples > 0 && false === et3.useMultisampledRTT(t3) ? tt2.get(t3).__webglMultisampledFramebuffer : Array.isArray(c3) ? c3[n3] : c3, A3.copy(t3.viewport), R4.copy(t3.scissor), C3 = t3.scissorTest;
        } else A3.copy(F3).multiplyScalar(D3).floor(), R4.copy(B3).multiplyScalar(D3).floor(), C3 = z3;
        if ($3.bindFramebuffer(yt2.FRAMEBUFFER, r3) && i3 && $3.drawBuffers(t3, r3), $3.viewport(A3), $3.scissor(R4), $3.setScissorTest(C3), s3) {
          const i4 = tt2.get(t3.texture);
          yt2.framebufferTexture2D(yt2.FRAMEBUFFER, yt2.COLOR_ATTACHMENT0, yt2.TEXTURE_CUBE_MAP_POSITIVE_X + e3, i4.__webglTexture, n3);
        } else if (a3) {
          const i4 = tt2.get(t3.texture), r4 = e3 || 0;
          yt2.framebufferTextureLayer(yt2.FRAMEBUFFER, yt2.COLOR_ATTACHMENT0, i4.__webglTexture, n3 || 0, r4);
        }
        w3 = -1;
      }, this.readRenderTargetPixels = function(t3, e3, n3, i3, r3, s3, a3) {
        if (!t3 || !t3.isWebGLRenderTarget) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let o3 = tt2.get(t3).__webglFramebuffer;
        if (t3.isWebGLCubeRenderTarget && void 0 !== a3 && (o3 = o3[a3]), o3) {
          $3.bindFramebuffer(yt2.FRAMEBUFFER, o3);
          try {
            const a4 = t3.texture, o4 = a4.format, l2 = a4.type;
            if (!K2.textureFormatReadable(o4)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            if (!K2.textureTypeReadable(l2)) return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            e3 >= 0 && e3 <= t3.width - i3 && n3 >= 0 && n3 <= t3.height - r3 && yt2.readPixels(e3, n3, i3, r3, vt3.convert(o4), vt3.convert(l2), s3);
          } finally {
            const t4 = null !== T2 ? tt2.get(T2).__webglFramebuffer : null;
            $3.bindFramebuffer(yt2.FRAMEBUFFER, t4);
          }
        }
      }, this.readRenderTargetPixelsAsync = async function(t3, e3, n3, i3, r3, s3, a3) {
        if (!t3 || !t3.isWebGLRenderTarget) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let o3 = tt2.get(t3).__webglFramebuffer;
        if (t3.isWebGLCubeRenderTarget && void 0 !== a3 && (o3 = o3[a3]), o3) {
          const a4 = t3.texture, l2 = a4.format, c3 = a4.type;
          if (!K2.textureFormatReadable(l2)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
          if (!K2.textureTypeReadable(c3)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
          if (e3 >= 0 && e3 <= t3.width - i3 && n3 >= 0 && n3 <= t3.height - r3) {
            $3.bindFramebuffer(yt2.FRAMEBUFFER, o3);
            const t4 = yt2.createBuffer();
            yt2.bindBuffer(yt2.PIXEL_PACK_BUFFER, t4), yt2.bufferData(yt2.PIXEL_PACK_BUFFER, s3.byteLength, yt2.STREAM_READ), yt2.readPixels(e3, n3, i3, r3, vt3.convert(l2), vt3.convert(c3), 0);
            const a5 = null !== T2 ? tt2.get(T2).__webglFramebuffer : null;
            $3.bindFramebuffer(yt2.FRAMEBUFFER, a5);
            const h3 = yt2.fenceSync(yt2.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return yt2.flush(), await function(t5, e4, n4) {
              return new Promise(function(i4, r4) {
                setTimeout(function s4() {
                  switch (t5.clientWaitSync(e4, t5.SYNC_FLUSH_COMMANDS_BIT, 0)) {
                    case t5.WAIT_FAILED:
                      r4();
                      break;
                    case t5.TIMEOUT_EXPIRED:
                      setTimeout(s4, n4);
                      break;
                    default:
                      i4();
                  }
                }, n4);
              });
            }(yt2, h3, 4), yt2.bindBuffer(yt2.PIXEL_PACK_BUFFER, t4), yt2.getBufferSubData(yt2.PIXEL_PACK_BUFFER, 0, s3), yt2.deleteBuffer(t4), yt2.deleteSync(h3), s3;
          }
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
        }
      }, this.copyFramebufferToTexture = function(t3, e3 = null, n3 = 0) {
        true !== t3.isTexture && (si("WebGLRenderer: copyFramebufferToTexture function signature has changed."), e3 = arguments[0] || null, t3 = arguments[1]);
        const i3 = Math.pow(2, -n3), r3 = Math.floor(t3.image.width * i3), s3 = Math.floor(t3.image.height * i3), a3 = null !== e3 ? e3.x : 0, o3 = null !== e3 ? e3.y : 0;
        et3.setTexture2D(t3, 0), yt2.copyTexSubImage2D(yt2.TEXTURE_2D, n3, 0, 0, a3, o3, r3, s3), $3.unbindTexture();
      }, this.copyTextureToTexture = function(t3, e3, n3 = null, i3 = null, r3 = 0) {
        let s3, a3, o3, l2, c3, h3, u4, d3, p4;
        true !== t3.isTexture && (si("WebGLRenderer: copyTextureToTexture function signature has changed."), i3 = arguments[0] || null, t3 = arguments[1], e3 = arguments[2], r3 = arguments[3] || 0, n3 = null);
        const m3 = t3.isCompressedTexture ? t3.mipmaps[r3] : t3.image;
        null !== n3 ? (s3 = n3.max.x - n3.min.x, a3 = n3.max.y - n3.min.y, o3 = n3.isBox3 ? n3.max.z - n3.min.z : 1, l2 = n3.min.x, c3 = n3.min.y, h3 = n3.isBox3 ? n3.min.z : 0) : (s3 = m3.width, a3 = m3.height, o3 = m3.depth || 1, l2 = 0, c3 = 0, h3 = 0), null !== i3 ? (u4 = i3.x, d3 = i3.y, p4 = i3.z) : (u4 = 0, d3 = 0, p4 = 0);
        const f2 = vt3.convert(e3.format), g4 = vt3.convert(e3.type);
        let v3;
        e3.isData3DTexture ? (et3.setTexture3D(e3, 0), v3 = yt2.TEXTURE_3D) : e3.isDataArrayTexture || e3.isCompressedArrayTexture ? (et3.setTexture2DArray(e3, 0), v3 = yt2.TEXTURE_2D_ARRAY) : (et3.setTexture2D(e3, 0), v3 = yt2.TEXTURE_2D), yt2.pixelStorei(yt2.UNPACK_FLIP_Y_WEBGL, e3.flipY), yt2.pixelStorei(yt2.UNPACK_PREMULTIPLY_ALPHA_WEBGL, e3.premultiplyAlpha), yt2.pixelStorei(yt2.UNPACK_ALIGNMENT, e3.unpackAlignment);
        const _3 = yt2.getParameter(yt2.UNPACK_ROW_LENGTH), x3 = yt2.getParameter(yt2.UNPACK_IMAGE_HEIGHT), y4 = yt2.getParameter(yt2.UNPACK_SKIP_PIXELS), M4 = yt2.getParameter(yt2.UNPACK_SKIP_ROWS), S5 = yt2.getParameter(yt2.UNPACK_SKIP_IMAGES);
        yt2.pixelStorei(yt2.UNPACK_ROW_LENGTH, m3.width), yt2.pixelStorei(yt2.UNPACK_IMAGE_HEIGHT, m3.height), yt2.pixelStorei(yt2.UNPACK_SKIP_PIXELS, l2), yt2.pixelStorei(yt2.UNPACK_SKIP_ROWS, c3), yt2.pixelStorei(yt2.UNPACK_SKIP_IMAGES, h3);
        const b3 = t3.isDataArrayTexture || t3.isData3DTexture, T3 = e3.isDataArrayTexture || e3.isData3DTexture;
        if (t3.isRenderTargetTexture || t3.isDepthTexture) {
          const n4 = tt2.get(t3), i4 = tt2.get(e3), m4 = tt2.get(n4.__renderTarget), f3 = tt2.get(i4.__renderTarget);
          $3.bindFramebuffer(yt2.READ_FRAMEBUFFER, m4.__webglFramebuffer), $3.bindFramebuffer(yt2.DRAW_FRAMEBUFFER, f3.__webglFramebuffer);
          for (let n5 = 0; n5 < o3; n5++) b3 && yt2.framebufferTextureLayer(yt2.READ_FRAMEBUFFER, yt2.COLOR_ATTACHMENT0, tt2.get(t3).__webglTexture, r3, h3 + n5), t3.isDepthTexture ? (T3 && yt2.framebufferTextureLayer(yt2.DRAW_FRAMEBUFFER, yt2.COLOR_ATTACHMENT0, tt2.get(e3).__webglTexture, r3, p4 + n5), yt2.blitFramebuffer(l2, c3, s3, a3, u4, d3, s3, a3, yt2.DEPTH_BUFFER_BIT, yt2.NEAREST)) : T3 ? yt2.copyTexSubImage3D(v3, r3, u4, d3, p4 + n5, l2, c3, s3, a3) : yt2.copyTexSubImage2D(v3, r3, u4, d3, p4 + n5, l2, c3, s3, a3);
          $3.bindFramebuffer(yt2.READ_FRAMEBUFFER, null), $3.bindFramebuffer(yt2.DRAW_FRAMEBUFFER, null);
        } else T3 ? t3.isDataTexture || t3.isData3DTexture ? yt2.texSubImage3D(v3, r3, u4, d3, p4, s3, a3, o3, f2, g4, m3.data) : e3.isCompressedArrayTexture ? yt2.compressedTexSubImage3D(v3, r3, u4, d3, p4, s3, a3, o3, f2, m3.data) : yt2.texSubImage3D(v3, r3, u4, d3, p4, s3, a3, o3, f2, g4, m3) : t3.isDataTexture ? yt2.texSubImage2D(yt2.TEXTURE_2D, r3, u4, d3, s3, a3, f2, g4, m3.data) : t3.isCompressedTexture ? yt2.compressedTexSubImage2D(yt2.TEXTURE_2D, r3, u4, d3, m3.width, m3.height, f2, m3.data) : yt2.texSubImage2D(yt2.TEXTURE_2D, r3, u4, d3, s3, a3, f2, g4, m3);
        yt2.pixelStorei(yt2.UNPACK_ROW_LENGTH, _3), yt2.pixelStorei(yt2.UNPACK_IMAGE_HEIGHT, x3), yt2.pixelStorei(yt2.UNPACK_SKIP_PIXELS, y4), yt2.pixelStorei(yt2.UNPACK_SKIP_ROWS, M4), yt2.pixelStorei(yt2.UNPACK_SKIP_IMAGES, S5), 0 === r3 && e3.generateMipmaps && yt2.generateMipmap(v3), $3.unbindTexture();
      }, this.copyTextureToTexture3D = function(t3, e3, n3 = null, i3 = null, r3 = 0) {
        return true !== t3.isTexture && (si("WebGLRenderer: copyTextureToTexture3D function signature has changed."), n3 = arguments[0] || null, i3 = arguments[1] || null, t3 = arguments[2], e3 = arguments[3], r3 = arguments[4] || 0), si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(t3, e3, n3, i3, r3);
      }, this.initRenderTarget = function(t3) {
        void 0 === tt2.get(t3).__webglFramebuffer && et3.setupRenderTarget(t3);
      }, this.initTexture = function(t3) {
        t3.isCubeTexture ? et3.setTextureCube(t3, 0) : t3.isData3DTexture ? et3.setTexture3D(t3, 0) : t3.isDataArrayTexture || t3.isCompressedArrayTexture ? et3.setTexture2DArray(t3, 0) : et3.setTexture2D(t3, 0), $3.unbindTexture();
      }, this.resetState = function() {
        S4 = 0, b2 = 0, T2 = null, $3.reset(), _t2.reset();
      }, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    get coordinateSystem() {
      return On;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t3) {
      this._outputColorSpace = t3;
      const e2 = this.getContext();
      e2.drawingBufferColorspace = ai._getDrawingBufferColorSpace(t3), e2.unpackColorSpace = ai._getUnpackColorSpace();
    }
  };
  var rc = class extends Lr {
    constructor() {
      super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new fr(), this.environmentIntensity = 1, this.environmentRotation = new fr(), this.overrideMaterial = null, "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    copy(t3, e2) {
      return super.copy(t3, e2), null !== t3.background && (this.background = t3.background.clone()), null !== t3.environment && (this.environment = t3.environment.clone()), null !== t3.fog && (this.fog = t3.fog.clone()), this.backgroundBlurriness = t3.backgroundBlurriness, this.backgroundIntensity = t3.backgroundIntensity, this.backgroundRotation.copy(t3.backgroundRotation), this.environmentIntensity = t3.environmentIntensity, this.environmentRotation.copy(t3.environmentRotation), null !== t3.overrideMaterial && (this.overrideMaterial = t3.overrideMaterial.clone()), this.matrixAutoUpdate = t3.matrixAutoUpdate, this;
    }
    toJSON(t3) {
      const e2 = super.toJSON(t3);
      return null !== this.fog && (e2.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e2.object.backgroundBlurriness = this.backgroundBlurriness), 1 !== this.backgroundIntensity && (e2.object.backgroundIntensity = this.backgroundIntensity), e2.object.backgroundRotation = this.backgroundRotation.toArray(), 1 !== this.environmentIntensity && (e2.object.environmentIntensity = this.environmentIntensity), e2.object.environmentRotation = this.environmentRotation.toArray(), e2;
    }
  };
  var sc = class {
    constructor(t3, e2) {
      this.isInterleavedBuffer = true, this.array = t3, this.stride = e2, this.count = void 0 !== t3 ? t3.length / e2 : 0, this.usage = wn, this.updateRanges = [], this.version = 0, this.uuid = Gn();
    }
    onUploadCallback() {
    }
    set needsUpdate(t3) {
      true === t3 && this.version++;
    }
    setUsage(t3) {
      return this.usage = t3, this;
    }
    addUpdateRange(t3, e2) {
      this.updateRanges.push({ start: t3, count: e2 });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t3) {
      return this.array = new t3.array.constructor(t3.array), this.count = t3.count, this.stride = t3.stride, this.usage = t3.usage, this;
    }
    copyAt(t3, e2, n2) {
      t3 *= this.stride, n2 *= e2.stride;
      for (let i2 = 0, r2 = this.stride; i2 < r2; i2++) this.array[t3 + i2] = e2.array[n2 + i2];
      return this;
    }
    set(t3, e2 = 0) {
      return this.array.set(t3, e2), this;
    }
    clone(t3) {
      void 0 === t3.arrayBuffers && (t3.arrayBuffers = {}), void 0 === this.array.buffer._uuid && (this.array.buffer._uuid = Gn()), void 0 === t3.arrayBuffers[this.array.buffer._uuid] && (t3.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      const e2 = new this.array.constructor(t3.arrayBuffers[this.array.buffer._uuid]), n2 = new this.constructor(e2, this.stride);
      return n2.setUsage(this.usage), n2;
    }
    onUpload(t3) {
      return this.onUploadCallback = t3, this;
    }
    toJSON(t3) {
      return void 0 === t3.arrayBuffers && (t3.arrayBuffers = {}), void 0 === this.array.buffer._uuid && (this.array.buffer._uuid = Gn()), void 0 === t3.arrayBuffers[this.array.buffer._uuid] && (t3.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
    }
  };
  var ac = new Ci();
  var oc = class _oc {
    constructor(t3, e2, n2, i2 = false) {
      this.isInterleavedBufferAttribute = true, this.name = "", this.data = t3, this.itemSize = e2, this.offset = n2, this.normalized = i2;
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(t3) {
      this.data.needsUpdate = t3;
    }
    applyMatrix4(t3) {
      for (let e2 = 0, n2 = this.data.count; e2 < n2; e2++) ac.fromBufferAttribute(this, e2), ac.applyMatrix4(t3), this.setXYZ(e2, ac.x, ac.y, ac.z);
      return this;
    }
    applyNormalMatrix(t3) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) ac.fromBufferAttribute(this, e2), ac.applyNormalMatrix(t3), this.setXYZ(e2, ac.x, ac.y, ac.z);
      return this;
    }
    transformDirection(t3) {
      for (let e2 = 0, n2 = this.count; e2 < n2; e2++) ac.fromBufferAttribute(this, e2), ac.transformDirection(t3), this.setXYZ(e2, ac.x, ac.y, ac.z);
      return this;
    }
    getComponent(t3, e2) {
      let n2 = this.array[t3 * this.data.stride + this.offset + e2];
      return this.normalized && (n2 = qn(n2, this.array)), n2;
    }
    setComponent(t3, e2, n2) {
      return this.normalized && (n2 = Yn(n2, this.array)), this.data.array[t3 * this.data.stride + this.offset + e2] = n2, this;
    }
    setX(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.data.array[t3 * this.data.stride + this.offset] = e2, this;
    }
    setY(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.data.array[t3 * this.data.stride + this.offset + 1] = e2, this;
    }
    setZ(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.data.array[t3 * this.data.stride + this.offset + 2] = e2, this;
    }
    setW(t3, e2) {
      return this.normalized && (e2 = Yn(e2, this.array)), this.data.array[t3 * this.data.stride + this.offset + 3] = e2, this;
    }
    getX(t3) {
      let e2 = this.data.array[t3 * this.data.stride + this.offset];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    getY(t3) {
      let e2 = this.data.array[t3 * this.data.stride + this.offset + 1];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    getZ(t3) {
      let e2 = this.data.array[t3 * this.data.stride + this.offset + 2];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    getW(t3) {
      let e2 = this.data.array[t3 * this.data.stride + this.offset + 3];
      return this.normalized && (e2 = qn(e2, this.array)), e2;
    }
    setXY(t3, e2, n2) {
      return t3 = t3 * this.data.stride + this.offset, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array)), this.data.array[t3 + 0] = e2, this.data.array[t3 + 1] = n2, this;
    }
    setXYZ(t3, e2, n2, i2) {
      return t3 = t3 * this.data.stride + this.offset, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array), i2 = Yn(i2, this.array)), this.data.array[t3 + 0] = e2, this.data.array[t3 + 1] = n2, this.data.array[t3 + 2] = i2, this;
    }
    setXYZW(t3, e2, n2, i2, r2) {
      return t3 = t3 * this.data.stride + this.offset, this.normalized && (e2 = Yn(e2, this.array), n2 = Yn(n2, this.array), i2 = Yn(i2, this.array), r2 = Yn(r2, this.array)), this.data.array[t3 + 0] = e2, this.data.array[t3 + 1] = n2, this.data.array[t3 + 2] = i2, this.data.array[t3 + 3] = r2, this;
    }
    clone(t3) {
      if (void 0 === t3) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        const t4 = [];
        for (let e2 = 0; e2 < this.count; e2++) {
          const n2 = e2 * this.data.stride + this.offset;
          for (let e3 = 0; e3 < this.itemSize; e3++) t4.push(this.data.array[n2 + e3]);
        }
        return new cs(new this.array.constructor(t4), this.itemSize, this.normalized);
      }
      return void 0 === t3.interleavedBuffers && (t3.interleavedBuffers = {}), void 0 === t3.interleavedBuffers[this.data.uuid] && (t3.interleavedBuffers[this.data.uuid] = this.data.clone(t3)), new _oc(t3.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
    }
    toJSON(t3) {
      if (void 0 === t3) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        const t4 = [];
        for (let e2 = 0; e2 < this.count; e2++) {
          const n2 = e2 * this.data.stride + this.offset;
          for (let e3 = 0; e3 < this.itemSize; e3++) t4.push(this.data.array[n2 + e3]);
        }
        return { itemSize: this.itemSize, type: this.array.constructor.name, array: t4, normalized: this.normalized };
      }
      return void 0 === t3.interleavedBuffers && (t3.interleavedBuffers = {}), void 0 === t3.interleavedBuffers[this.data.uuid] && (t3.interleavedBuffers[this.data.uuid] = this.data.toJSON(t3)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
    }
  };
  var lc = class extends ts {
    static get type() {
      return "SpriteMaterial";
    }
    constructor(t3) {
      super(), this.isSpriteMaterial = true, this.color = new Kr(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(t3);
    }
    copy(t3) {
      return super.copy(t3), this.color.copy(t3.color), this.map = t3.map, this.alphaMap = t3.alphaMap, this.rotation = t3.rotation, this.sizeAttenuation = t3.sizeAttenuation, this.fog = t3.fog, this;
    }
  };
  var cc;
  var hc = new Ci();
  var uc = new Ci();
  var dc = new Ci();
  var pc = new Jn();
  var mc = new Jn();
  var fc = new sr();
  var gc = new Ci();
  var vc = new Ci();
  var _c = new Ci();
  var xc = new Jn();
  var yc = new Jn();
  var Mc = new Jn();
  var Sc = class extends Lr {
    constructor(t3 = new lc()) {
      if (super(), this.isSprite = true, this.type = "Sprite", void 0 === cc) {
        cc = new Es();
        const t4 = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), e2 = new sc(t4, 5);
        cc.setIndex([0, 1, 2, 0, 2, 3]), cc.setAttribute("position", new oc(e2, 3, 0, false)), cc.setAttribute("uv", new oc(e2, 2, 3, false));
      }
      this.geometry = cc, this.material = t3, this.center = new Jn(0.5, 0.5);
    }
    raycast(t3, e2) {
      null === t3.camera && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), uc.setFromMatrixScale(this.matrixWorld), fc.copy(t3.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t3.camera.matrixWorldInverse, this.matrixWorld), dc.setFromMatrixPosition(this.modelViewMatrix), t3.camera.isPerspectiveCamera && false === this.material.sizeAttenuation && uc.multiplyScalar(-dc.z);
      const n2 = this.material.rotation;
      let i2, r2;
      0 !== n2 && (r2 = Math.cos(n2), i2 = Math.sin(n2));
      const s2 = this.center;
      bc(gc.set(-0.5, -0.5, 0), dc, s2, uc, i2, r2), bc(vc.set(0.5, -0.5, 0), dc, s2, uc, i2, r2), bc(_c.set(0.5, 0.5, 0), dc, s2, uc, i2, r2), xc.set(0, 0), yc.set(1, 0), Mc.set(1, 1);
      let a2 = t3.ray.intersectTriangle(gc, vc, _c, false, hc);
      if (null === a2 && (bc(vc.set(-0.5, 0.5, 0), dc, s2, uc, i2, r2), yc.set(0, 1), a2 = t3.ray.intersectTriangle(gc, _c, vc, false, hc), null === a2)) return;
      const o2 = t3.ray.origin.distanceTo(hc);
      o2 < t3.near || o2 > t3.far || e2.push({ distance: o2, point: hc.clone(), uv: jr.getInterpolation(hc, gc, vc, _c, xc, yc, Mc, new Jn()), face: null, object: this });
    }
    copy(t3, e2) {
      return super.copy(t3, e2), void 0 !== t3.center && this.center.copy(t3.center), this.material = t3.material, this;
    }
  };
  function bc(t3, e2, n2, i2, r2, s2) {
    pc.subVectors(t3, n2).addScalar(0.5).multiply(i2), void 0 !== r2 ? (mc.x = s2 * pc.x - r2 * pc.y, mc.y = r2 * pc.x + s2 * pc.y) : mc.copy(pc), t3.copy(e2), t3.x += mc.x, t3.y += mc.y, t3.applyMatrix4(fc);
  }
  var Tc = new Ci();
  var wc = new Ci();
  var Ac = new Ci();
  var Rc = new Mi();
  var Cc = new Mi();
  var Ic = new Ci();
  var Pc = new sr();
  var Lc = new Ci();
  var Uc = new Ji();
  var Dc = new sr();
  var Nc = new rr();
  var zc = new sr();
  var kc = new sr();
  var Gc = new sr();
  var Wc = new sr();
  var jc = new Li();
  var qc = new sr();
  var Yc = new Bs();
  var Zc = new Ji();
  var th = class {
    constructor() {
      this.index = 0, this.pool = [], this.list = [];
    }
    push(t3, e2, n2, i2) {
      const r2 = this.pool, s2 = this.list;
      this.index >= r2.length && r2.push({ start: -1, count: -1, z: -1, index: -1 });
      const a2 = r2[this.index];
      s2.push(a2), this.index++, a2.start = t3, a2.count = e2, a2.z = n2, a2.index = i2;
    }
    reset() {
      this.list.length = 0, this.index = 0;
    }
  };
  var eh = new sr();
  var nh = new Kr(1, 1, 1);
  var ih = new oa();
  var rh = new Li();
  var sh = new Ji();
  var ah = new Ci();
  var oh = new Ci();
  var lh = new Ci();
  var ch = new th();
  var hh = new Bs();
  var gh = new Ci();
  var vh = new Ci();
  var _h = new sr();
  var xh = new rr();
  var yh = new Ji();
  var Mh = new Ci();
  var Sh = new Ci();
  var wh = new Ci();
  var Eh = new Ci();
  var Ih = new sr();
  var Ph = new rr();
  var Lh = new Ji();
  var Uh = new Ci();
  var Vh = class extends yi {
    constructor(t3, e2, n2, i2, r2, s2, a2, o2, l) {
      super(t3, e2, n2, i2, r2, s2, a2, o2, l), this.isCanvasTexture = true, this.needsUpdate = true;
    }
  };
  var Hh = class {
    constructor() {
      this.type = "Curve", this.arcLengthDivisions = 200;
    }
    getPoint() {
      return console.warn("THREE.Curve: .getPoint() not implemented."), null;
    }
    getPointAt(t3, e2) {
      const n2 = this.getUtoTmapping(t3);
      return this.getPoint(n2, e2);
    }
    getPoints(t3 = 5) {
      const e2 = [];
      for (let n2 = 0; n2 <= t3; n2++) e2.push(this.getPoint(n2 / t3));
      return e2;
    }
    getSpacedPoints(t3 = 5) {
      const e2 = [];
      for (let n2 = 0; n2 <= t3; n2++) e2.push(this.getPointAt(n2 / t3));
      return e2;
    }
    getLength() {
      const t3 = this.getLengths();
      return t3[t3.length - 1];
    }
    getLengths(t3 = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === t3 + 1 && !this.needsUpdate) return this.cacheArcLengths;
      this.needsUpdate = false;
      const e2 = [];
      let n2, i2 = this.getPoint(0), r2 = 0;
      e2.push(0);
      for (let s2 = 1; s2 <= t3; s2++) n2 = this.getPoint(s2 / t3), r2 += n2.distanceTo(i2), e2.push(r2), i2 = n2;
      return this.cacheArcLengths = e2, e2;
    }
    updateArcLengths() {
      this.needsUpdate = true, this.getLengths();
    }
    getUtoTmapping(t3, e2) {
      const n2 = this.getLengths();
      let i2 = 0;
      const r2 = n2.length;
      let s2;
      s2 = e2 || t3 * n2[r2 - 1];
      let a2, o2 = 0, l = r2 - 1;
      for (; o2 <= l; ) if (i2 = Math.floor(o2 + (l - o2) / 2), a2 = n2[i2] - s2, a2 < 0) o2 = i2 + 1;
      else {
        if (!(a2 > 0)) {
          l = i2;
          break;
        }
        l = i2 - 1;
      }
      if (i2 = l, n2[i2] === s2) return i2 / (r2 - 1);
      const c2 = n2[i2];
      return (i2 + (s2 - c2) / (n2[i2 + 1] - c2)) / (r2 - 1);
    }
    getTangent(t3, e2) {
      const n2 = 1e-4;
      let i2 = t3 - n2, r2 = t3 + n2;
      i2 < 0 && (i2 = 0), r2 > 1 && (r2 = 1);
      const s2 = this.getPoint(i2), a2 = this.getPoint(r2), o2 = e2 || (s2.isVector2 ? new Jn() : new Ci());
      return o2.copy(a2).sub(s2).normalize(), o2;
    }
    getTangentAt(t3, e2) {
      const n2 = this.getUtoTmapping(t3);
      return this.getTangent(n2, e2);
    }
    computeFrenetFrames(t3, e2) {
      const n2 = new Ci(), i2 = [], r2 = [], s2 = [], a2 = new Ci(), o2 = new sr();
      for (let e3 = 0; e3 <= t3; e3++) {
        const n3 = e3 / t3;
        i2[e3] = this.getTangentAt(n3, new Ci());
      }
      r2[0] = new Ci(), s2[0] = new Ci();
      let l = Number.MAX_VALUE;
      const c2 = Math.abs(i2[0].x), h2 = Math.abs(i2[0].y), u3 = Math.abs(i2[0].z);
      c2 <= l && (l = c2, n2.set(1, 0, 0)), h2 <= l && (l = h2, n2.set(0, 1, 0)), u3 <= l && n2.set(0, 0, 1), a2.crossVectors(i2[0], n2).normalize(), r2[0].crossVectors(i2[0], a2), s2[0].crossVectors(i2[0], r2[0]);
      for (let e3 = 1; e3 <= t3; e3++) {
        if (r2[e3] = r2[e3 - 1].clone(), s2[e3] = s2[e3 - 1].clone(), a2.crossVectors(i2[e3 - 1], i2[e3]), a2.length() > Number.EPSILON) {
          a2.normalize();
          const t4 = Math.acos(Wn(i2[e3 - 1].dot(i2[e3]), -1, 1));
          r2[e3].applyMatrix4(o2.makeRotationAxis(a2, t4));
        }
        s2[e3].crossVectors(i2[e3], r2[e3]);
      }
      if (true === e2) {
        let e3 = Math.acos(Wn(r2[0].dot(r2[t3]), -1, 1));
        e3 /= t3, i2[0].dot(a2.crossVectors(r2[0], r2[t3])) > 0 && (e3 = -e3);
        for (let n3 = 1; n3 <= t3; n3++) r2[n3].applyMatrix4(o2.makeRotationAxis(i2[n3], e3 * n3)), s2[n3].crossVectors(i2[n3], r2[n3]);
      }
      return { tangents: i2, normals: r2, binormals: s2 };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t3) {
      return this.arcLengthDivisions = t3.arcLengthDivisions, this;
    }
    toJSON() {
      const t3 = { metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" } };
      return t3.arcLengthDivisions = this.arcLengthDivisions, t3.type = this.type, t3;
    }
    fromJSON(t3) {
      return this.arcLengthDivisions = t3.arcLengthDivisions, this;
    }
  };
  var Gh = class extends Hh {
    constructor(t3 = 0, e2 = 0, n2 = 1, i2 = 1, r2 = 0, s2 = 2 * Math.PI, a2 = false, o2 = 0) {
      super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t3, this.aY = e2, this.xRadius = n2, this.yRadius = i2, this.aStartAngle = r2, this.aEndAngle = s2, this.aClockwise = a2, this.aRotation = o2;
    }
    getPoint(t3, e2 = new Jn()) {
      const n2 = e2, i2 = 2 * Math.PI;
      let r2 = this.aEndAngle - this.aStartAngle;
      const s2 = Math.abs(r2) < Number.EPSILON;
      for (; r2 < 0; ) r2 += i2;
      for (; r2 > i2; ) r2 -= i2;
      r2 < Number.EPSILON && (r2 = s2 ? 0 : i2), true !== this.aClockwise || s2 || (r2 === i2 ? r2 = -i2 : r2 -= i2);
      const a2 = this.aStartAngle + t3 * r2;
      let o2 = this.aX + this.xRadius * Math.cos(a2), l = this.aY + this.yRadius * Math.sin(a2);
      if (0 !== this.aRotation) {
        const t4 = Math.cos(this.aRotation), e3 = Math.sin(this.aRotation), n3 = o2 - this.aX, i3 = l - this.aY;
        o2 = n3 * t4 - i3 * e3 + this.aX, l = n3 * e3 + i3 * t4 + this.aY;
      }
      return n2.set(o2, l);
    }
    copy(t3) {
      return super.copy(t3), this.aX = t3.aX, this.aY = t3.aY, this.xRadius = t3.xRadius, this.yRadius = t3.yRadius, this.aStartAngle = t3.aStartAngle, this.aEndAngle = t3.aEndAngle, this.aClockwise = t3.aClockwise, this.aRotation = t3.aRotation, this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.aX = this.aX, t3.aY = this.aY, t3.xRadius = this.xRadius, t3.yRadius = this.yRadius, t3.aStartAngle = this.aStartAngle, t3.aEndAngle = this.aEndAngle, t3.aClockwise = this.aClockwise, t3.aRotation = this.aRotation, t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.aX = t3.aX, this.aY = t3.aY, this.xRadius = t3.xRadius, this.yRadius = t3.yRadius, this.aStartAngle = t3.aStartAngle, this.aEndAngle = t3.aEndAngle, this.aClockwise = t3.aClockwise, this.aRotation = t3.aRotation, this;
    }
  };
  var Wh = class extends Gh {
    constructor(t3, e2, n2, i2, r2, s2) {
      super(t3, e2, n2, n2, i2, r2, s2), this.isArcCurve = true, this.type = "ArcCurve";
    }
  };
  function Xh() {
    let t3 = 0, e2 = 0, n2 = 0, i2 = 0;
    function r2(r3, s2, a2, o2) {
      t3 = r3, e2 = a2, n2 = -3 * r3 + 3 * s2 - 2 * a2 - o2, i2 = 2 * r3 - 2 * s2 + a2 + o2;
    }
    return { initCatmullRom: function(t4, e3, n3, i3, s2) {
      r2(e3, n3, s2 * (n3 - t4), s2 * (i3 - e3));
    }, initNonuniformCatmullRom: function(t4, e3, n3, i3, s2, a2, o2) {
      let l = (e3 - t4) / s2 - (n3 - t4) / (s2 + a2) + (n3 - e3) / a2, c2 = (n3 - e3) / a2 - (i3 - e3) / (a2 + o2) + (i3 - n3) / o2;
      l *= a2, c2 *= a2, r2(e3, n3, l, c2);
    }, calc: function(r3) {
      const s2 = r3 * r3;
      return t3 + e2 * r3 + n2 * s2 + i2 * (s2 * r3);
    } };
  }
  var jh = new Ci();
  var qh = new Xh();
  var Yh = new Xh();
  var Zh = new Xh();
  var Jh = class extends Hh {
    constructor(t3 = [], e2 = false, n2 = "centripetal", i2 = 0.5) {
      super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t3, this.closed = e2, this.curveType = n2, this.tension = i2;
    }
    getPoint(t3, e2 = new Ci()) {
      const n2 = e2, i2 = this.points, r2 = i2.length, s2 = (r2 - (this.closed ? 0 : 1)) * t3;
      let a2, o2, l = Math.floor(s2), c2 = s2 - l;
      this.closed ? l += l > 0 ? 0 : (Math.floor(Math.abs(l) / r2) + 1) * r2 : 0 === c2 && l === r2 - 1 && (l = r2 - 2, c2 = 1), this.closed || l > 0 ? a2 = i2[(l - 1) % r2] : (jh.subVectors(i2[0], i2[1]).add(i2[0]), a2 = jh);
      const h2 = i2[l % r2], u3 = i2[(l + 1) % r2];
      if (this.closed || l + 2 < r2 ? o2 = i2[(l + 2) % r2] : (jh.subVectors(i2[r2 - 1], i2[r2 - 2]).add(i2[r2 - 1]), o2 = jh), "centripetal" === this.curveType || "chordal" === this.curveType) {
        const t4 = "chordal" === this.curveType ? 0.5 : 0.25;
        let e3 = Math.pow(a2.distanceToSquared(h2), t4), n3 = Math.pow(h2.distanceToSquared(u3), t4), i3 = Math.pow(u3.distanceToSquared(o2), t4);
        n3 < 1e-4 && (n3 = 1), e3 < 1e-4 && (e3 = n3), i3 < 1e-4 && (i3 = n3), qh.initNonuniformCatmullRom(a2.x, h2.x, u3.x, o2.x, e3, n3, i3), Yh.initNonuniformCatmullRom(a2.y, h2.y, u3.y, o2.y, e3, n3, i3), Zh.initNonuniformCatmullRom(a2.z, h2.z, u3.z, o2.z, e3, n3, i3);
      } else "catmullrom" === this.curveType && (qh.initCatmullRom(a2.x, h2.x, u3.x, o2.x, this.tension), Yh.initCatmullRom(a2.y, h2.y, u3.y, o2.y, this.tension), Zh.initCatmullRom(a2.z, h2.z, u3.z, o2.z, this.tension));
      return n2.set(qh.calc(c2), Yh.calc(c2), Zh.calc(c2)), n2;
    }
    copy(t3) {
      super.copy(t3), this.points = [];
      for (let e2 = 0, n2 = t3.points.length; e2 < n2; e2++) {
        const n3 = t3.points[e2];
        this.points.push(n3.clone());
      }
      return this.closed = t3.closed, this.curveType = t3.curveType, this.tension = t3.tension, this;
    }
    toJSON() {
      const t3 = super.toJSON();
      t3.points = [];
      for (let e2 = 0, n2 = this.points.length; e2 < n2; e2++) {
        const n3 = this.points[e2];
        t3.points.push(n3.toArray());
      }
      return t3.closed = this.closed, t3.curveType = this.curveType, t3.tension = this.tension, t3;
    }
    fromJSON(t3) {
      super.fromJSON(t3), this.points = [];
      for (let e2 = 0, n2 = t3.points.length; e2 < n2; e2++) {
        const n3 = t3.points[e2];
        this.points.push(new Ci().fromArray(n3));
      }
      return this.closed = t3.closed, this.curveType = t3.curveType, this.tension = t3.tension, this;
    }
  };
  function Kh(t3, e2, n2, i2, r2) {
    const s2 = 0.5 * (i2 - e2), a2 = 0.5 * (r2 - n2), o2 = t3 * t3;
    return (2 * n2 - 2 * i2 + s2 + a2) * (t3 * o2) + (-3 * n2 + 3 * i2 - 2 * s2 - a2) * o2 + s2 * t3 + n2;
  }
  function $h(t3, e2, n2, i2) {
    return function(t4, e3) {
      const n3 = 1 - t4;
      return n3 * n3 * e3;
    }(t3, e2) + function(t4, e3) {
      return 2 * (1 - t4) * t4 * e3;
    }(t3, n2) + function(t4, e3) {
      return t4 * t4 * e3;
    }(t3, i2);
  }
  function Qh(t3, e2, n2, i2, r2) {
    return function(t4, e3) {
      const n3 = 1 - t4;
      return n3 * n3 * n3 * e3;
    }(t3, e2) + function(t4, e3) {
      const n3 = 1 - t4;
      return 3 * n3 * n3 * t4 * e3;
    }(t3, n2) + function(t4, e3) {
      return 3 * (1 - t4) * t4 * t4 * e3;
    }(t3, i2) + function(t4, e3) {
      return t4 * t4 * t4 * e3;
    }(t3, r2);
  }
  var tu = class extends Hh {
    constructor(t3 = new Jn(), e2 = new Jn(), n2 = new Jn(), i2 = new Jn()) {
      super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t3, this.v1 = e2, this.v2 = n2, this.v3 = i2;
    }
    getPoint(t3, e2 = new Jn()) {
      const n2 = e2, i2 = this.v0, r2 = this.v1, s2 = this.v2, a2 = this.v3;
      return n2.set(Qh(t3, i2.x, r2.x, s2.x, a2.x), Qh(t3, i2.y, r2.y, s2.y, a2.y)), n2;
    }
    copy(t3) {
      return super.copy(t3), this.v0.copy(t3.v0), this.v1.copy(t3.v1), this.v2.copy(t3.v2), this.v3.copy(t3.v3), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.v0 = this.v0.toArray(), t3.v1 = this.v1.toArray(), t3.v2 = this.v2.toArray(), t3.v3 = this.v3.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.v0.fromArray(t3.v0), this.v1.fromArray(t3.v1), this.v2.fromArray(t3.v2), this.v3.fromArray(t3.v3), this;
    }
  };
  var eu = class extends Hh {
    constructor(t3 = new Ci(), e2 = new Ci(), n2 = new Ci(), i2 = new Ci()) {
      super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t3, this.v1 = e2, this.v2 = n2, this.v3 = i2;
    }
    getPoint(t3, e2 = new Ci()) {
      const n2 = e2, i2 = this.v0, r2 = this.v1, s2 = this.v2, a2 = this.v3;
      return n2.set(Qh(t3, i2.x, r2.x, s2.x, a2.x), Qh(t3, i2.y, r2.y, s2.y, a2.y), Qh(t3, i2.z, r2.z, s2.z, a2.z)), n2;
    }
    copy(t3) {
      return super.copy(t3), this.v0.copy(t3.v0), this.v1.copy(t3.v1), this.v2.copy(t3.v2), this.v3.copy(t3.v3), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.v0 = this.v0.toArray(), t3.v1 = this.v1.toArray(), t3.v2 = this.v2.toArray(), t3.v3 = this.v3.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.v0.fromArray(t3.v0), this.v1.fromArray(t3.v1), this.v2.fromArray(t3.v2), this.v3.fromArray(t3.v3), this;
    }
  };
  var nu = class extends Hh {
    constructor(t3 = new Jn(), e2 = new Jn()) {
      super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t3, this.v2 = e2;
    }
    getPoint(t3, e2 = new Jn()) {
      const n2 = e2;
      return 1 === t3 ? n2.copy(this.v2) : (n2.copy(this.v2).sub(this.v1), n2.multiplyScalar(t3).add(this.v1)), n2;
    }
    getPointAt(t3, e2) {
      return this.getPoint(t3, e2);
    }
    getTangent(t3, e2 = new Jn()) {
      return e2.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t3, e2) {
      return this.getTangent(t3, e2);
    }
    copy(t3) {
      return super.copy(t3), this.v1.copy(t3.v1), this.v2.copy(t3.v2), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.v1 = this.v1.toArray(), t3.v2 = this.v2.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.v1.fromArray(t3.v1), this.v2.fromArray(t3.v2), this;
    }
  };
  var iu = class extends Hh {
    constructor(t3 = new Ci(), e2 = new Ci()) {
      super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t3, this.v2 = e2;
    }
    getPoint(t3, e2 = new Ci()) {
      const n2 = e2;
      return 1 === t3 ? n2.copy(this.v2) : (n2.copy(this.v2).sub(this.v1), n2.multiplyScalar(t3).add(this.v1)), n2;
    }
    getPointAt(t3, e2) {
      return this.getPoint(t3, e2);
    }
    getTangent(t3, e2 = new Ci()) {
      return e2.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t3, e2) {
      return this.getTangent(t3, e2);
    }
    copy(t3) {
      return super.copy(t3), this.v1.copy(t3.v1), this.v2.copy(t3.v2), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.v1 = this.v1.toArray(), t3.v2 = this.v2.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.v1.fromArray(t3.v1), this.v2.fromArray(t3.v2), this;
    }
  };
  var ru = class extends Hh {
    constructor(t3 = new Jn(), e2 = new Jn(), n2 = new Jn()) {
      super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t3, this.v1 = e2, this.v2 = n2;
    }
    getPoint(t3, e2 = new Jn()) {
      const n2 = e2, i2 = this.v0, r2 = this.v1, s2 = this.v2;
      return n2.set($h(t3, i2.x, r2.x, s2.x), $h(t3, i2.y, r2.y, s2.y)), n2;
    }
    copy(t3) {
      return super.copy(t3), this.v0.copy(t3.v0), this.v1.copy(t3.v1), this.v2.copy(t3.v2), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.v0 = this.v0.toArray(), t3.v1 = this.v1.toArray(), t3.v2 = this.v2.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.v0.fromArray(t3.v0), this.v1.fromArray(t3.v1), this.v2.fromArray(t3.v2), this;
    }
  };
  var su = class extends Hh {
    constructor(t3 = new Ci(), e2 = new Ci(), n2 = new Ci()) {
      super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t3, this.v1 = e2, this.v2 = n2;
    }
    getPoint(t3, e2 = new Ci()) {
      const n2 = e2, i2 = this.v0, r2 = this.v1, s2 = this.v2;
      return n2.set($h(t3, i2.x, r2.x, s2.x), $h(t3, i2.y, r2.y, s2.y), $h(t3, i2.z, r2.z, s2.z)), n2;
    }
    copy(t3) {
      return super.copy(t3), this.v0.copy(t3.v0), this.v1.copy(t3.v1), this.v2.copy(t3.v2), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.v0 = this.v0.toArray(), t3.v1 = this.v1.toArray(), t3.v2 = this.v2.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.v0.fromArray(t3.v0), this.v1.fromArray(t3.v1), this.v2.fromArray(t3.v2), this;
    }
  };
  var au = class extends Hh {
    constructor(t3 = []) {
      super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t3;
    }
    getPoint(t3, e2 = new Jn()) {
      const n2 = e2, i2 = this.points, r2 = (i2.length - 1) * t3, s2 = Math.floor(r2), a2 = r2 - s2, o2 = i2[0 === s2 ? s2 : s2 - 1], l = i2[s2], c2 = i2[s2 > i2.length - 2 ? i2.length - 1 : s2 + 1], h2 = i2[s2 > i2.length - 3 ? i2.length - 1 : s2 + 2];
      return n2.set(Kh(a2, o2.x, l.x, c2.x, h2.x), Kh(a2, o2.y, l.y, c2.y, h2.y)), n2;
    }
    copy(t3) {
      super.copy(t3), this.points = [];
      for (let e2 = 0, n2 = t3.points.length; e2 < n2; e2++) {
        const n3 = t3.points[e2];
        this.points.push(n3.clone());
      }
      return this;
    }
    toJSON() {
      const t3 = super.toJSON();
      t3.points = [];
      for (let e2 = 0, n2 = this.points.length; e2 < n2; e2++) {
        const n3 = this.points[e2];
        t3.points.push(n3.toArray());
      }
      return t3;
    }
    fromJSON(t3) {
      super.fromJSON(t3), this.points = [];
      for (let e2 = 0, n2 = t3.points.length; e2 < n2; e2++) {
        const n3 = t3.points[e2];
        this.points.push(new Jn().fromArray(n3));
      }
      return this;
    }
  };
  var ou = Object.freeze({ __proto__: null, ArcCurve: Wh, CatmullRomCurve3: Jh, CubicBezierCurve: tu, CubicBezierCurve3: eu, EllipseCurve: Gh, LineCurve: nu, LineCurve3: iu, QuadraticBezierCurve: ru, QuadraticBezierCurve3: su, SplineCurve: au });
  var lu = class extends Hh {
    constructor() {
      super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
    }
    add(t3) {
      this.curves.push(t3);
    }
    closePath() {
      const t3 = this.curves[0].getPoint(0), e2 = this.curves[this.curves.length - 1].getPoint(1);
      if (!t3.equals(e2)) {
        const n2 = true === t3.isVector2 ? "LineCurve" : "LineCurve3";
        this.curves.push(new ou[n2](e2, t3));
      }
      return this;
    }
    getPoint(t3, e2) {
      const n2 = t3 * this.getLength(), i2 = this.getCurveLengths();
      let r2 = 0;
      for (; r2 < i2.length; ) {
        if (i2[r2] >= n2) {
          const t4 = i2[r2] - n2, s2 = this.curves[r2], a2 = s2.getLength(), o2 = 0 === a2 ? 0 : 1 - t4 / a2;
          return s2.getPointAt(o2, e2);
        }
        r2++;
      }
      return null;
    }
    getLength() {
      const t3 = this.getCurveLengths();
      return t3[t3.length - 1];
    }
    updateArcLengths() {
      this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
      const t3 = [];
      let e2 = 0;
      for (let n2 = 0, i2 = this.curves.length; n2 < i2; n2++) e2 += this.curves[n2].getLength(), t3.push(e2);
      return this.cacheLengths = t3, t3;
    }
    getSpacedPoints(t3 = 40) {
      const e2 = [];
      for (let n2 = 0; n2 <= t3; n2++) e2.push(this.getPoint(n2 / t3));
      return this.autoClose && e2.push(e2[0]), e2;
    }
    getPoints(t3 = 12) {
      const e2 = [];
      let n2;
      for (let i2 = 0, r2 = this.curves; i2 < r2.length; i2++) {
        const s2 = r2[i2], a2 = s2.isEllipseCurve ? 2 * t3 : s2.isLineCurve || s2.isLineCurve3 ? 1 : s2.isSplineCurve ? t3 * s2.points.length : t3, o2 = s2.getPoints(a2);
        for (let t4 = 0; t4 < o2.length; t4++) {
          const i3 = o2[t4];
          n2 && n2.equals(i3) || (e2.push(i3), n2 = i3);
        }
      }
      return this.autoClose && e2.length > 1 && !e2[e2.length - 1].equals(e2[0]) && e2.push(e2[0]), e2;
    }
    copy(t3) {
      super.copy(t3), this.curves = [];
      for (let e2 = 0, n2 = t3.curves.length; e2 < n2; e2++) {
        const n3 = t3.curves[e2];
        this.curves.push(n3.clone());
      }
      return this.autoClose = t3.autoClose, this;
    }
    toJSON() {
      const t3 = super.toJSON();
      t3.autoClose = this.autoClose, t3.curves = [];
      for (let e2 = 0, n2 = this.curves.length; e2 < n2; e2++) {
        const n3 = this.curves[e2];
        t3.curves.push(n3.toJSON());
      }
      return t3;
    }
    fromJSON(t3) {
      super.fromJSON(t3), this.autoClose = t3.autoClose, this.curves = [];
      for (let e2 = 0, n2 = t3.curves.length; e2 < n2; e2++) {
        const n3 = t3.curves[e2];
        this.curves.push(new ou[n3.type]().fromJSON(n3));
      }
      return this;
    }
  };
  var cu = class extends lu {
    constructor(t3) {
      super(), this.type = "Path", this.currentPoint = new Jn(), t3 && this.setFromPoints(t3);
    }
    setFromPoints(t3) {
      this.moveTo(t3[0].x, t3[0].y);
      for (let e2 = 1, n2 = t3.length; e2 < n2; e2++) this.lineTo(t3[e2].x, t3[e2].y);
      return this;
    }
    moveTo(t3, e2) {
      return this.currentPoint.set(t3, e2), this;
    }
    lineTo(t3, e2) {
      const n2 = new nu(this.currentPoint.clone(), new Jn(t3, e2));
      return this.curves.push(n2), this.currentPoint.set(t3, e2), this;
    }
    quadraticCurveTo(t3, e2, n2, i2) {
      const r2 = new ru(this.currentPoint.clone(), new Jn(t3, e2), new Jn(n2, i2));
      return this.curves.push(r2), this.currentPoint.set(n2, i2), this;
    }
    bezierCurveTo(t3, e2, n2, i2, r2, s2) {
      const a2 = new tu(this.currentPoint.clone(), new Jn(t3, e2), new Jn(n2, i2), new Jn(r2, s2));
      return this.curves.push(a2), this.currentPoint.set(r2, s2), this;
    }
    splineThru(t3) {
      const e2 = [this.currentPoint.clone()].concat(t3), n2 = new au(e2);
      return this.curves.push(n2), this.currentPoint.copy(t3[t3.length - 1]), this;
    }
    arc(t3, e2, n2, i2, r2, s2) {
      const a2 = this.currentPoint.x, o2 = this.currentPoint.y;
      return this.absarc(t3 + a2, e2 + o2, n2, i2, r2, s2), this;
    }
    absarc(t3, e2, n2, i2, r2, s2) {
      return this.absellipse(t3, e2, n2, n2, i2, r2, s2), this;
    }
    ellipse(t3, e2, n2, i2, r2, s2, a2, o2) {
      const l = this.currentPoint.x, c2 = this.currentPoint.y;
      return this.absellipse(t3 + l, e2 + c2, n2, i2, r2, s2, a2, o2), this;
    }
    absellipse(t3, e2, n2, i2, r2, s2, a2, o2) {
      const l = new Gh(t3, e2, n2, i2, r2, s2, a2, o2);
      if (this.curves.length > 0) {
        const t4 = l.getPoint(0);
        t4.equals(this.currentPoint) || this.lineTo(t4.x, t4.y);
      }
      this.curves.push(l);
      const c2 = l.getPoint(1);
      return this.currentPoint.copy(c2), this;
    }
    copy(t3) {
      return super.copy(t3), this.currentPoint.copy(t3.currentPoint), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.currentPoint = this.currentPoint.toArray(), t3;
    }
    fromJSON(t3) {
      return super.fromJSON(t3), this.currentPoint.fromArray(t3.currentPoint), this;
    }
  };
  var hu = class _hu extends Es {
    constructor(t3 = [new Jn(0, -0.5), new Jn(0.5, 0), new Jn(0, 0.5)], e2 = 12, n2 = 0, i2 = 2 * Math.PI) {
      super(), this.type = "LatheGeometry", this.parameters = { points: t3, segments: e2, phiStart: n2, phiLength: i2 }, e2 = Math.floor(e2), i2 = Wn(i2, 0, 2 * Math.PI);
      const r2 = [], s2 = [], a2 = [], o2 = [], l = [], c2 = 1 / e2, h2 = new Ci(), u3 = new Jn(), d2 = new Ci(), p3 = new Ci(), m2 = new Ci();
      let f = 0, g3 = 0;
      for (let e3 = 0; e3 <= t3.length - 1; e3++) switch (e3) {
        case 0:
          f = t3[e3 + 1].x - t3[e3].x, g3 = t3[e3 + 1].y - t3[e3].y, d2.x = 1 * g3, d2.y = -f, d2.z = 0 * g3, m2.copy(d2), d2.normalize(), o2.push(d2.x, d2.y, d2.z);
          break;
        case t3.length - 1:
          o2.push(m2.x, m2.y, m2.z);
          break;
        default:
          f = t3[e3 + 1].x - t3[e3].x, g3 = t3[e3 + 1].y - t3[e3].y, d2.x = 1 * g3, d2.y = -f, d2.z = 0 * g3, p3.copy(d2), d2.x += m2.x, d2.y += m2.y, d2.z += m2.z, d2.normalize(), o2.push(d2.x, d2.y, d2.z), m2.copy(p3);
      }
      for (let r3 = 0; r3 <= e2; r3++) {
        const d3 = n2 + r3 * c2 * i2, p4 = Math.sin(d3), m3 = Math.cos(d3);
        for (let n3 = 0; n3 <= t3.length - 1; n3++) {
          h2.x = t3[n3].x * p4, h2.y = t3[n3].y, h2.z = t3[n3].x * m3, s2.push(h2.x, h2.y, h2.z), u3.x = r3 / e2, u3.y = n3 / (t3.length - 1), a2.push(u3.x, u3.y);
          const i3 = o2[3 * n3 + 0] * p4, c3 = o2[3 * n3 + 1], d4 = o2[3 * n3 + 0] * m3;
          l.push(i3, c3, d4);
        }
      }
      for (let n3 = 0; n3 < e2; n3++) for (let e3 = 0; e3 < t3.length - 1; e3++) {
        const i3 = e3 + n3 * t3.length, s3 = i3, a3 = i3 + t3.length, o3 = i3 + t3.length + 1, l2 = i3 + 1;
        r2.push(s3, a3, l2), r2.push(o3, l2, a3);
      }
      this.setIndex(r2), this.setAttribute("position", new _s(s2, 3)), this.setAttribute("uv", new _s(a2, 2)), this.setAttribute("normal", new _s(l, 3));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _hu(t3.points, t3.segments, t3.phiStart, t3.phiLength);
    }
  };
  var uu = class _uu extends hu {
    constructor(t3 = 1, e2 = 1, n2 = 4, i2 = 8) {
      const r2 = new cu();
      r2.absarc(0, -e2 / 2, t3, 1.5 * Math.PI, 0), r2.absarc(0, e2 / 2, t3, 0, 0.5 * Math.PI), super(r2.getPoints(n2), i2), this.type = "CapsuleGeometry", this.parameters = { radius: t3, length: e2, capSegments: n2, radialSegments: i2 };
    }
    static fromJSON(t3) {
      return new _uu(t3.radius, t3.length, t3.capSegments, t3.radialSegments);
    }
  };
  var du = class _du extends Es {
    constructor(t3 = 1, e2 = 32, n2 = 0, i2 = 2 * Math.PI) {
      super(), this.type = "CircleGeometry", this.parameters = { radius: t3, segments: e2, thetaStart: n2, thetaLength: i2 }, e2 = Math.max(3, e2);
      const r2 = [], s2 = [], a2 = [], o2 = [], l = new Ci(), c2 = new Jn();
      s2.push(0, 0, 0), a2.push(0, 0, 1), o2.push(0.5, 0.5);
      for (let r3 = 0, h2 = 3; r3 <= e2; r3++, h2 += 3) {
        const u3 = n2 + r3 / e2 * i2;
        l.x = t3 * Math.cos(u3), l.y = t3 * Math.sin(u3), s2.push(l.x, l.y, l.z), a2.push(0, 0, 1), c2.x = (s2[h2] / t3 + 1) / 2, c2.y = (s2[h2 + 1] / t3 + 1) / 2, o2.push(c2.x, c2.y);
      }
      for (let t4 = 1; t4 <= e2; t4++) r2.push(t4, t4 + 1, 0);
      this.setIndex(r2), this.setAttribute("position", new _s(s2, 3)), this.setAttribute("normal", new _s(a2, 3)), this.setAttribute("uv", new _s(o2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _du(t3.radius, t3.segments, t3.thetaStart, t3.thetaLength);
    }
  };
  var pu = class _pu extends Es {
    constructor(t3 = 1, e2 = 1, n2 = 1, i2 = 32, r2 = 1, s2 = false, a2 = 0, o2 = 2 * Math.PI) {
      super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t3, radiusBottom: e2, height: n2, radialSegments: i2, heightSegments: r2, openEnded: s2, thetaStart: a2, thetaLength: o2 };
      const l = this;
      i2 = Math.floor(i2), r2 = Math.floor(r2);
      const c2 = [], h2 = [], u3 = [], d2 = [];
      let p3 = 0;
      const m2 = [], f = n2 / 2;
      let g3 = 0;
      function v2(n3) {
        const r3 = p3, s3 = new Jn(), m3 = new Ci();
        let v3 = 0;
        const _2 = true === n3 ? t3 : e2, x2 = true === n3 ? 1 : -1;
        for (let t4 = 1; t4 <= i2; t4++) h2.push(0, f * x2, 0), u3.push(0, x2, 0), d2.push(0.5, 0.5), p3++;
        const y3 = p3;
        for (let t4 = 0; t4 <= i2; t4++) {
          const e3 = t4 / i2 * o2 + a2, n4 = Math.cos(e3), r4 = Math.sin(e3);
          m3.x = _2 * r4, m3.y = f * x2, m3.z = _2 * n4, h2.push(m3.x, m3.y, m3.z), u3.push(0, x2, 0), s3.x = 0.5 * n4 + 0.5, s3.y = 0.5 * r4 * x2 + 0.5, d2.push(s3.x, s3.y), p3++;
        }
        for (let t4 = 0; t4 < i2; t4++) {
          const e3 = r3 + t4, i3 = y3 + t4;
          true === n3 ? c2.push(i3, i3 + 1, e3) : c2.push(i3 + 1, i3, e3), v3 += 3;
        }
        l.addGroup(g3, v3, true === n3 ? 1 : 2), g3 += v3;
      }
      !function() {
        const s3 = new Ci(), v3 = new Ci();
        let _2 = 0;
        const x2 = (e2 - t3) / n2;
        for (let l2 = 0; l2 <= r2; l2++) {
          const c3 = [], g4 = l2 / r2, _3 = g4 * (e2 - t3) + t3;
          for (let t4 = 0; t4 <= i2; t4++) {
            const e3 = t4 / i2, r3 = e3 * o2 + a2, l3 = Math.sin(r3), m3 = Math.cos(r3);
            v3.x = _3 * l3, v3.y = -g4 * n2 + f, v3.z = _3 * m3, h2.push(v3.x, v3.y, v3.z), s3.set(l3, x2, m3).normalize(), u3.push(s3.x, s3.y, s3.z), d2.push(e3, 1 - g4), c3.push(p3++);
          }
          m2.push(c3);
        }
        for (let n3 = 0; n3 < i2; n3++) for (let i3 = 0; i3 < r2; i3++) {
          const s4 = m2[i3][n3], a3 = m2[i3 + 1][n3], o3 = m2[i3 + 1][n3 + 1], l2 = m2[i3][n3 + 1];
          (t3 > 0 || 0 !== i3) && (c2.push(s4, a3, l2), _2 += 3), (e2 > 0 || i3 !== r2 - 1) && (c2.push(a3, o3, l2), _2 += 3);
        }
        l.addGroup(g3, _2, 0), g3 += _2;
      }(), false === s2 && (t3 > 0 && v2(true), e2 > 0 && v2(false)), this.setIndex(c2), this.setAttribute("position", new _s(h2, 3)), this.setAttribute("normal", new _s(u3, 3)), this.setAttribute("uv", new _s(d2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _pu(t3.radiusTop, t3.radiusBottom, t3.height, t3.radialSegments, t3.heightSegments, t3.openEnded, t3.thetaStart, t3.thetaLength);
    }
  };
  var mu = class _mu extends pu {
    constructor(t3 = 1, e2 = 1, n2 = 32, i2 = 1, r2 = false, s2 = 0, a2 = 2 * Math.PI) {
      super(0, t3, e2, n2, i2, r2, s2, a2), this.type = "ConeGeometry", this.parameters = { radius: t3, height: e2, radialSegments: n2, heightSegments: i2, openEnded: r2, thetaStart: s2, thetaLength: a2 };
    }
    static fromJSON(t3) {
      return new _mu(t3.radius, t3.height, t3.radialSegments, t3.heightSegments, t3.openEnded, t3.thetaStart, t3.thetaLength);
    }
  };
  var fu = class _fu extends Es {
    constructor(t3 = [], e2 = [], n2 = 1, i2 = 0) {
      super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t3, indices: e2, radius: n2, detail: i2 };
      const r2 = [], s2 = [];
      function a2(t4, e3, n3, i3) {
        const r3 = i3 + 1, s3 = [];
        for (let i4 = 0; i4 <= r3; i4++) {
          s3[i4] = [];
          const a3 = t4.clone().lerp(n3, i4 / r3), o3 = e3.clone().lerp(n3, i4 / r3), l2 = r3 - i4;
          for (let t5 = 0; t5 <= l2; t5++) s3[i4][t5] = 0 === t5 && i4 === r3 ? a3 : a3.clone().lerp(o3, t5 / l2);
        }
        for (let t5 = 0; t5 < r3; t5++) for (let e4 = 0; e4 < 2 * (r3 - t5) - 1; e4++) {
          const n4 = Math.floor(e4 / 2);
          e4 % 2 == 0 ? (o2(s3[t5][n4 + 1]), o2(s3[t5 + 1][n4]), o2(s3[t5][n4])) : (o2(s3[t5][n4 + 1]), o2(s3[t5 + 1][n4 + 1]), o2(s3[t5 + 1][n4]));
        }
      }
      function o2(t4) {
        r2.push(t4.x, t4.y, t4.z);
      }
      function l(e3, n3) {
        const i3 = 3 * e3;
        n3.x = t3[i3 + 0], n3.y = t3[i3 + 1], n3.z = t3[i3 + 2];
      }
      function c2(t4, e3, n3, i3) {
        i3 < 0 && 1 === t4.x && (s2[e3] = t4.x - 1), 0 === n3.x && 0 === n3.z && (s2[e3] = i3 / 2 / Math.PI + 0.5);
      }
      function h2(t4) {
        return Math.atan2(t4.z, -t4.x);
      }
      !function(t4) {
        const n3 = new Ci(), i3 = new Ci(), r3 = new Ci();
        for (let s3 = 0; s3 < e2.length; s3 += 3) l(e2[s3 + 0], n3), l(e2[s3 + 1], i3), l(e2[s3 + 2], r3), a2(n3, i3, r3, t4);
      }(i2), function(t4) {
        const e3 = new Ci();
        for (let n3 = 0; n3 < r2.length; n3 += 3) e3.x = r2[n3 + 0], e3.y = r2[n3 + 1], e3.z = r2[n3 + 2], e3.normalize().multiplyScalar(t4), r2[n3 + 0] = e3.x, r2[n3 + 1] = e3.y, r2[n3 + 2] = e3.z;
      }(n2), function() {
        const t4 = new Ci();
        for (let n3 = 0; n3 < r2.length; n3 += 3) {
          t4.x = r2[n3 + 0], t4.y = r2[n3 + 1], t4.z = r2[n3 + 2];
          const i3 = h2(t4) / 2 / Math.PI + 0.5, a3 = (e3 = t4, Math.atan2(-e3.y, Math.sqrt(e3.x * e3.x + e3.z * e3.z)) / Math.PI + 0.5);
          s2.push(i3, 1 - a3);
        }
        var e3;
        (function() {
          const t5 = new Ci(), e4 = new Ci(), n3 = new Ci(), i3 = new Ci(), a3 = new Jn(), o3 = new Jn(), l2 = new Jn();
          for (let u3 = 0, d2 = 0; u3 < r2.length; u3 += 9, d2 += 6) {
            t5.set(r2[u3 + 0], r2[u3 + 1], r2[u3 + 2]), e4.set(r2[u3 + 3], r2[u3 + 4], r2[u3 + 5]), n3.set(r2[u3 + 6], r2[u3 + 7], r2[u3 + 8]), a3.set(s2[d2 + 0], s2[d2 + 1]), o3.set(s2[d2 + 2], s2[d2 + 3]), l2.set(s2[d2 + 4], s2[d2 + 5]), i3.copy(t5).add(e4).add(n3).divideScalar(3);
            const p3 = h2(i3);
            c2(a3, d2 + 0, t5, p3), c2(o3, d2 + 2, e4, p3), c2(l2, d2 + 4, n3, p3);
          }
        })(), function() {
          for (let t5 = 0; t5 < s2.length; t5 += 6) {
            const e4 = s2[t5 + 0], n3 = s2[t5 + 2], i3 = s2[t5 + 4], r3 = Math.max(e4, n3, i3), a3 = Math.min(e4, n3, i3);
            r3 > 0.9 && a3 < 0.1 && (e4 < 0.2 && (s2[t5 + 0] += 1), n3 < 0.2 && (s2[t5 + 2] += 1), i3 < 0.2 && (s2[t5 + 4] += 1));
          }
        }();
      }(), this.setAttribute("position", new _s(r2, 3)), this.setAttribute("normal", new _s(r2.slice(), 3)), this.setAttribute("uv", new _s(s2, 2)), 0 === i2 ? this.computeVertexNormals() : this.normalizeNormals();
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _fu(t3.vertices, t3.indices, t3.radius, t3.details);
    }
  };
  var gu = class _gu extends fu {
    constructor(t3 = 1, e2 = 0) {
      const n2 = (1 + Math.sqrt(5)) / 2, i2 = 1 / n2;
      super([-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i2, -n2, 0, -i2, n2, 0, i2, -n2, 0, i2, n2, -i2, -n2, 0, -i2, n2, 0, i2, -n2, 0, i2, n2, 0, -n2, 0, -i2, n2, 0, -i2, -n2, 0, i2, n2, 0, i2], [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9], t3, e2), this.type = "DodecahedronGeometry", this.parameters = { radius: t3, detail: e2 };
    }
    static fromJSON(t3) {
      return new _gu(t3.radius, t3.detail);
    }
  };
  var vu = new Ci();
  var _u = new Ci();
  var xu = new Ci();
  var yu = new jr();
  var Mu = class extends Es {
    constructor(t3 = null, e2 = 1) {
      if (super(), this.type = "EdgesGeometry", this.parameters = { geometry: t3, thresholdAngle: e2 }, null !== t3) {
        const n2 = 4, i2 = Math.pow(10, n2), r2 = Math.cos(Vn * e2), s2 = t3.getIndex(), a2 = t3.getAttribute("position"), o2 = s2 ? s2.count : a2.count, l = [0, 0, 0], c2 = ["a", "b", "c"], h2 = new Array(3), u3 = {}, d2 = [];
        for (let t4 = 0; t4 < o2; t4 += 3) {
          s2 ? (l[0] = s2.getX(t4), l[1] = s2.getX(t4 + 1), l[2] = s2.getX(t4 + 2)) : (l[0] = t4, l[1] = t4 + 1, l[2] = t4 + 2);
          const { a: e3, b: n3, c: o3 } = yu;
          if (e3.fromBufferAttribute(a2, l[0]), n3.fromBufferAttribute(a2, l[1]), o3.fromBufferAttribute(a2, l[2]), yu.getNormal(xu), h2[0] = `${Math.round(e3.x * i2)},${Math.round(e3.y * i2)},${Math.round(e3.z * i2)}`, h2[1] = `${Math.round(n3.x * i2)},${Math.round(n3.y * i2)},${Math.round(n3.z * i2)}`, h2[2] = `${Math.round(o3.x * i2)},${Math.round(o3.y * i2)},${Math.round(o3.z * i2)}`, h2[0] !== h2[1] && h2[1] !== h2[2] && h2[2] !== h2[0]) for (let t5 = 0; t5 < 3; t5++) {
            const e4 = (t5 + 1) % 3, n4 = h2[t5], i3 = h2[e4], s3 = yu[c2[t5]], a3 = yu[c2[e4]], o4 = `${n4}_${i3}`, p3 = `${i3}_${n4}`;
            p3 in u3 && u3[p3] ? (xu.dot(u3[p3].normal) <= r2 && (d2.push(s3.x, s3.y, s3.z), d2.push(a3.x, a3.y, a3.z)), u3[p3] = null) : o4 in u3 || (u3[o4] = { index0: l[t5], index1: l[e4], normal: xu.clone() });
          }
        }
        for (const t4 in u3) if (u3[t4]) {
          const { index0: e3, index1: n3 } = u3[t4];
          vu.fromBufferAttribute(a2, e3), _u.fromBufferAttribute(a2, n3), d2.push(vu.x, vu.y, vu.z), d2.push(_u.x, _u.y, _u.z);
        }
        this.setAttribute("position", new _s(d2, 3));
      }
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
  };
  var Su = class extends cu {
    constructor(t3) {
      super(t3), this.uuid = Gn(), this.type = "Shape", this.holes = [];
    }
    getPointsHoles(t3) {
      const e2 = [];
      for (let n2 = 0, i2 = this.holes.length; n2 < i2; n2++) e2[n2] = this.holes[n2].getPoints(t3);
      return e2;
    }
    extractPoints(t3) {
      return { shape: this.getPoints(t3), holes: this.getPointsHoles(t3) };
    }
    copy(t3) {
      super.copy(t3), this.holes = [];
      for (let e2 = 0, n2 = t3.holes.length; e2 < n2; e2++) {
        const n3 = t3.holes[e2];
        this.holes.push(n3.clone());
      }
      return this;
    }
    toJSON() {
      const t3 = super.toJSON();
      t3.uuid = this.uuid, t3.holes = [];
      for (let e2 = 0, n2 = this.holes.length; e2 < n2; e2++) {
        const n3 = this.holes[e2];
        t3.holes.push(n3.toJSON());
      }
      return t3;
    }
    fromJSON(t3) {
      super.fromJSON(t3), this.uuid = t3.uuid, this.holes = [];
      for (let e2 = 0, n2 = t3.holes.length; e2 < n2; e2++) {
        const n3 = t3.holes[e2];
        this.holes.push(new cu().fromJSON(n3));
      }
      return this;
    }
  };
  var bu = function(t3, e2, n2 = 2) {
    const i2 = e2 && e2.length, r2 = i2 ? e2[0] * n2 : t3.length;
    let s2 = Tu(t3, 0, r2, n2, true);
    const a2 = [];
    if (!s2 || s2.next === s2.prev) return a2;
    let o2, l, c2, h2, u3, d2, p3;
    if (i2 && (s2 = function(t4, e3, n3, i3) {
      const r3 = [];
      let s3, a3, o3, l2, c3;
      for (s3 = 0, a3 = e3.length; s3 < a3; s3++) o3 = e3[s3] * i3, l2 = s3 < a3 - 1 ? e3[s3 + 1] * i3 : t4.length, c3 = Tu(t4, o3, l2, i3, false), c3 === c3.next && (c3.steiner = true), r3.push(Nu(c3));
      for (r3.sort(Pu), s3 = 0; s3 < r3.length; s3++) n3 = Lu(r3[s3], n3);
      return n3;
    }(t3, e2, s2, n2)), t3.length > 80 * n2) {
      o2 = c2 = t3[0], l = h2 = t3[1];
      for (let e3 = n2; e3 < r2; e3 += n2) u3 = t3[e3], d2 = t3[e3 + 1], u3 < o2 && (o2 = u3), d2 < l && (l = d2), u3 > c2 && (c2 = u3), d2 > h2 && (h2 = d2);
      p3 = Math.max(c2 - o2, h2 - l), p3 = 0 !== p3 ? 32767 / p3 : 0;
    }
    return Eu(s2, a2, n2, o2, l, p3, 0), a2;
  };
  function Tu(t3, e2, n2, i2, r2) {
    let s2, a2;
    if (r2 === function(t4, e3, n3, i3) {
      let r3 = 0;
      for (let s3 = e3, a3 = n3 - i3; s3 < n3; s3 += i3) r3 += (t4[a3] - t4[s3]) * (t4[s3 + 1] + t4[a3 + 1]), a3 = s3;
      return r3;
    }(t3, e2, n2, i2) > 0) for (s2 = e2; s2 < n2; s2 += i2) a2 = Xu(s2, t3[s2], t3[s2 + 1], a2);
    else for (s2 = n2 - i2; s2 >= e2; s2 -= i2) a2 = Xu(s2, t3[s2], t3[s2 + 1], a2);
    return a2 && zu(a2, a2.next) && (ju(a2), a2 = a2.next), a2;
  }
  function wu(t3, e2) {
    if (!t3) return t3;
    e2 || (e2 = t3);
    let n2, i2 = t3;
    do {
      if (n2 = false, i2.steiner || !zu(i2, i2.next) && 0 !== Bu(i2.prev, i2, i2.next)) i2 = i2.next;
      else {
        if (ju(i2), i2 = e2 = i2.prev, i2 === i2.next) break;
        n2 = true;
      }
    } while (n2 || i2 !== e2);
    return e2;
  }
  function Eu(t3, e2, n2, i2, r2, s2, a2) {
    if (!t3) return;
    !a2 && s2 && function(t4, e3, n3, i3) {
      let r3 = t4;
      do {
        0 === r3.z && (r3.z = Du(r3.x, r3.y, e3, n3, i3)), r3.prevZ = r3.prev, r3.nextZ = r3.next, r3 = r3.next;
      } while (r3 !== t4);
      r3.prevZ.nextZ = null, r3.prevZ = null, function(t5) {
        let e4, n4, i4, r4, s3, a3, o3, l2, c3 = 1;
        do {
          for (n4 = t5, t5 = null, s3 = null, a3 = 0; n4; ) {
            for (a3++, i4 = n4, o3 = 0, e4 = 0; e4 < c3 && (o3++, i4 = i4.nextZ, i4); e4++) ;
            for (l2 = c3; o3 > 0 || l2 > 0 && i4; ) 0 !== o3 && (0 === l2 || !i4 || n4.z <= i4.z) ? (r4 = n4, n4 = n4.nextZ, o3--) : (r4 = i4, i4 = i4.nextZ, l2--), s3 ? s3.nextZ = r4 : t5 = r4, r4.prevZ = s3, s3 = r4;
            n4 = i4;
          }
          s3.nextZ = null, c3 *= 2;
        } while (a3 > 1);
      }(r3);
    }(t3, i2, r2, s2);
    let o2, l, c2 = t3;
    for (; t3.prev !== t3.next; ) if (o2 = t3.prev, l = t3.next, s2 ? Ru(t3, i2, r2, s2) : Au(t3)) e2.push(o2.i / n2 | 0), e2.push(t3.i / n2 | 0), e2.push(l.i / n2 | 0), ju(t3), t3 = l.next, c2 = l.next;
    else if ((t3 = l) === c2) {
      a2 ? 1 === a2 ? Eu(t3 = Cu(wu(t3), e2, n2), e2, n2, i2, r2, s2, 2) : 2 === a2 && Iu(t3, e2, n2, i2, r2, s2) : Eu(wu(t3), e2, n2, i2, r2, s2, 1);
      break;
    }
  }
  function Au(t3) {
    const e2 = t3.prev, n2 = t3, i2 = t3.next;
    if (Bu(e2, n2, i2) >= 0) return false;
    const r2 = e2.x, s2 = n2.x, a2 = i2.x, o2 = e2.y, l = n2.y, c2 = i2.y, h2 = r2 < s2 ? r2 < a2 ? r2 : a2 : s2 < a2 ? s2 : a2, u3 = o2 < l ? o2 < c2 ? o2 : c2 : l < c2 ? l : c2, d2 = r2 > s2 ? r2 > a2 ? r2 : a2 : s2 > a2 ? s2 : a2, p3 = o2 > l ? o2 > c2 ? o2 : c2 : l > c2 ? l : c2;
    let m2 = i2.next;
    for (; m2 !== e2; ) {
      if (m2.x >= h2 && m2.x <= d2 && m2.y >= u3 && m2.y <= p3 && Ou(r2, o2, s2, l, a2, c2, m2.x, m2.y) && Bu(m2.prev, m2, m2.next) >= 0) return false;
      m2 = m2.next;
    }
    return true;
  }
  function Ru(t3, e2, n2, i2) {
    const r2 = t3.prev, s2 = t3, a2 = t3.next;
    if (Bu(r2, s2, a2) >= 0) return false;
    const o2 = r2.x, l = s2.x, c2 = a2.x, h2 = r2.y, u3 = s2.y, d2 = a2.y, p3 = o2 < l ? o2 < c2 ? o2 : c2 : l < c2 ? l : c2, m2 = h2 < u3 ? h2 < d2 ? h2 : d2 : u3 < d2 ? u3 : d2, f = o2 > l ? o2 > c2 ? o2 : c2 : l > c2 ? l : c2, g3 = h2 > u3 ? h2 > d2 ? h2 : d2 : u3 > d2 ? u3 : d2, v2 = Du(p3, m2, e2, n2, i2), _2 = Du(f, g3, e2, n2, i2);
    let x2 = t3.prevZ, y3 = t3.nextZ;
    for (; x2 && x2.z >= v2 && y3 && y3.z <= _2; ) {
      if (x2.x >= p3 && x2.x <= f && x2.y >= m2 && x2.y <= g3 && x2 !== r2 && x2 !== a2 && Ou(o2, h2, l, u3, c2, d2, x2.x, x2.y) && Bu(x2.prev, x2, x2.next) >= 0) return false;
      if (x2 = x2.prevZ, y3.x >= p3 && y3.x <= f && y3.y >= m2 && y3.y <= g3 && y3 !== r2 && y3 !== a2 && Ou(o2, h2, l, u3, c2, d2, y3.x, y3.y) && Bu(y3.prev, y3, y3.next) >= 0) return false;
      y3 = y3.nextZ;
    }
    for (; x2 && x2.z >= v2; ) {
      if (x2.x >= p3 && x2.x <= f && x2.y >= m2 && x2.y <= g3 && x2 !== r2 && x2 !== a2 && Ou(o2, h2, l, u3, c2, d2, x2.x, x2.y) && Bu(x2.prev, x2, x2.next) >= 0) return false;
      x2 = x2.prevZ;
    }
    for (; y3 && y3.z <= _2; ) {
      if (y3.x >= p3 && y3.x <= f && y3.y >= m2 && y3.y <= g3 && y3 !== r2 && y3 !== a2 && Ou(o2, h2, l, u3, c2, d2, y3.x, y3.y) && Bu(y3.prev, y3, y3.next) >= 0) return false;
      y3 = y3.nextZ;
    }
    return true;
  }
  function Cu(t3, e2, n2) {
    let i2 = t3;
    do {
      const r2 = i2.prev, s2 = i2.next.next;
      !zu(r2, s2) && ku(r2, i2, i2.next, s2) && Gu(r2, s2) && Gu(s2, r2) && (e2.push(r2.i / n2 | 0), e2.push(i2.i / n2 | 0), e2.push(s2.i / n2 | 0), ju(i2), ju(i2.next), i2 = t3 = s2), i2 = i2.next;
    } while (i2 !== t3);
    return wu(i2);
  }
  function Iu(t3, e2, n2, i2, r2, s2) {
    let a2 = t3;
    do {
      let t4 = a2.next.next;
      for (; t4 !== a2.prev; ) {
        if (a2.i !== t4.i && Fu(a2, t4)) {
          let o2 = Wu(a2, t4);
          return a2 = wu(a2, a2.next), o2 = wu(o2, o2.next), Eu(a2, e2, n2, i2, r2, s2, 0), void Eu(o2, e2, n2, i2, r2, s2, 0);
        }
        t4 = t4.next;
      }
      a2 = a2.next;
    } while (a2 !== t3);
  }
  function Pu(t3, e2) {
    return t3.x - e2.x;
  }
  function Lu(t3, e2) {
    const n2 = function(t4, e3) {
      let n3, i3 = e3, r2 = -1 / 0;
      const s2 = t4.x, a2 = t4.y;
      do {
        if (a2 <= i3.y && a2 >= i3.next.y && i3.next.y !== i3.y) {
          const t5 = i3.x + (a2 - i3.y) * (i3.next.x - i3.x) / (i3.next.y - i3.y);
          if (t5 <= s2 && t5 > r2 && (r2 = t5, n3 = i3.x < i3.next.x ? i3 : i3.next, t5 === s2)) return n3;
        }
        i3 = i3.next;
      } while (i3 !== e3);
      if (!n3) return null;
      const o2 = n3, l = n3.x, c2 = n3.y;
      let h2, u3 = 1 / 0;
      i3 = n3;
      do {
        s2 >= i3.x && i3.x >= l && s2 !== i3.x && Ou(a2 < c2 ? s2 : r2, a2, l, c2, a2 < c2 ? r2 : s2, a2, i3.x, i3.y) && (h2 = Math.abs(a2 - i3.y) / (s2 - i3.x), Gu(i3, t4) && (h2 < u3 || h2 === u3 && (i3.x > n3.x || i3.x === n3.x && Uu(n3, i3))) && (n3 = i3, u3 = h2)), i3 = i3.next;
      } while (i3 !== o2);
      return n3;
    }(t3, e2);
    if (!n2) return e2;
    const i2 = Wu(n2, t3);
    return wu(i2, i2.next), wu(n2, n2.next);
  }
  function Uu(t3, e2) {
    return Bu(t3.prev, t3, e2.prev) < 0 && Bu(e2.next, t3, t3.next) < 0;
  }
  function Du(t3, e2, n2, i2, r2) {
    return (t3 = 1431655765 & ((t3 = 858993459 & ((t3 = 252645135 & ((t3 = 16711935 & ((t3 = (t3 - n2) * r2 | 0) | t3 << 8)) | t3 << 4)) | t3 << 2)) | t3 << 1)) | (e2 = 1431655765 & ((e2 = 858993459 & ((e2 = 252645135 & ((e2 = 16711935 & ((e2 = (e2 - i2) * r2 | 0) | e2 << 8)) | e2 << 4)) | e2 << 2)) | e2 << 1)) << 1;
  }
  function Nu(t3) {
    let e2 = t3, n2 = t3;
    do {
      (e2.x < n2.x || e2.x === n2.x && e2.y < n2.y) && (n2 = e2), e2 = e2.next;
    } while (e2 !== t3);
    return n2;
  }
  function Ou(t3, e2, n2, i2, r2, s2, a2, o2) {
    return (r2 - a2) * (e2 - o2) >= (t3 - a2) * (s2 - o2) && (t3 - a2) * (i2 - o2) >= (n2 - a2) * (e2 - o2) && (n2 - a2) * (s2 - o2) >= (r2 - a2) * (i2 - o2);
  }
  function Fu(t3, e2) {
    return t3.next.i !== e2.i && t3.prev.i !== e2.i && !function(t4, e3) {
      let n2 = t4;
      do {
        if (n2.i !== t4.i && n2.next.i !== t4.i && n2.i !== e3.i && n2.next.i !== e3.i && ku(n2, n2.next, t4, e3)) return true;
        n2 = n2.next;
      } while (n2 !== t4);
      return false;
    }(t3, e2) && (Gu(t3, e2) && Gu(e2, t3) && function(t4, e3) {
      let n2 = t4, i2 = false;
      const r2 = (t4.x + e3.x) / 2, s2 = (t4.y + e3.y) / 2;
      do {
        n2.y > s2 != n2.next.y > s2 && n2.next.y !== n2.y && r2 < (n2.next.x - n2.x) * (s2 - n2.y) / (n2.next.y - n2.y) + n2.x && (i2 = !i2), n2 = n2.next;
      } while (n2 !== t4);
      return i2;
    }(t3, e2) && (Bu(t3.prev, t3, e2.prev) || Bu(t3, e2.prev, e2)) || zu(t3, e2) && Bu(t3.prev, t3, t3.next) > 0 && Bu(e2.prev, e2, e2.next) > 0);
  }
  function Bu(t3, e2, n2) {
    return (e2.y - t3.y) * (n2.x - e2.x) - (e2.x - t3.x) * (n2.y - e2.y);
  }
  function zu(t3, e2) {
    return t3.x === e2.x && t3.y === e2.y;
  }
  function ku(t3, e2, n2, i2) {
    const r2 = Hu(Bu(t3, e2, n2)), s2 = Hu(Bu(t3, e2, i2)), a2 = Hu(Bu(n2, i2, t3)), o2 = Hu(Bu(n2, i2, e2));
    return r2 !== s2 && a2 !== o2 || (!(0 !== r2 || !Vu(t3, n2, e2)) || (!(0 !== s2 || !Vu(t3, i2, e2)) || (!(0 !== a2 || !Vu(n2, t3, i2)) || !(0 !== o2 || !Vu(n2, e2, i2)))));
  }
  function Vu(t3, e2, n2) {
    return e2.x <= Math.max(t3.x, n2.x) && e2.x >= Math.min(t3.x, n2.x) && e2.y <= Math.max(t3.y, n2.y) && e2.y >= Math.min(t3.y, n2.y);
  }
  function Hu(t3) {
    return t3 > 0 ? 1 : t3 < 0 ? -1 : 0;
  }
  function Gu(t3, e2) {
    return Bu(t3.prev, t3, t3.next) < 0 ? Bu(t3, e2, t3.next) >= 0 && Bu(t3, t3.prev, e2) >= 0 : Bu(t3, e2, t3.prev) < 0 || Bu(t3, t3.next, e2) < 0;
  }
  function Wu(t3, e2) {
    const n2 = new qu(t3.i, t3.x, t3.y), i2 = new qu(e2.i, e2.x, e2.y), r2 = t3.next, s2 = e2.prev;
    return t3.next = e2, e2.prev = t3, n2.next = r2, r2.prev = n2, i2.next = n2, n2.prev = i2, s2.next = i2, i2.prev = s2, i2;
  }
  function Xu(t3, e2, n2, i2) {
    const r2 = new qu(t3, e2, n2);
    return i2 ? (r2.next = i2.next, r2.prev = i2, i2.next.prev = r2, i2.next = r2) : (r2.prev = r2, r2.next = r2), r2;
  }
  function ju(t3) {
    t3.next.prev = t3.prev, t3.prev.next = t3.next, t3.prevZ && (t3.prevZ.nextZ = t3.nextZ), t3.nextZ && (t3.nextZ.prevZ = t3.prevZ);
  }
  function qu(t3, e2, n2) {
    this.i = t3, this.x = e2, this.y = n2, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = false;
  }
  var Yu = class _Yu {
    static area(t3) {
      const e2 = t3.length;
      let n2 = 0;
      for (let i2 = e2 - 1, r2 = 0; r2 < e2; i2 = r2++) n2 += t3[i2].x * t3[r2].y - t3[r2].x * t3[i2].y;
      return 0.5 * n2;
    }
    static isClockWise(t3) {
      return _Yu.area(t3) < 0;
    }
    static triangulateShape(t3, e2) {
      const n2 = [], i2 = [], r2 = [];
      Zu(t3), Ju(n2, t3);
      let s2 = t3.length;
      e2.forEach(Zu);
      for (let t4 = 0; t4 < e2.length; t4++) i2.push(s2), s2 += e2[t4].length, Ju(n2, e2[t4]);
      const a2 = bu(n2, i2);
      for (let t4 = 0; t4 < a2.length; t4 += 3) r2.push(a2.slice(t4, t4 + 3));
      return r2;
    }
  };
  function Zu(t3) {
    const e2 = t3.length;
    e2 > 2 && t3[e2 - 1].equals(t3[0]) && t3.pop();
  }
  function Ju(t3, e2) {
    for (let n2 = 0; n2 < e2.length; n2++) t3.push(e2[n2].x), t3.push(e2[n2].y);
  }
  var Ku = class _Ku extends Es {
    constructor(t3 = new Su([new Jn(0.5, 0.5), new Jn(-0.5, 0.5), new Jn(-0.5, -0.5), new Jn(0.5, -0.5)]), e2 = {}) {
      super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t3, options: e2 }, t3 = Array.isArray(t3) ? t3 : [t3];
      const n2 = this, i2 = [], r2 = [];
      for (let e3 = 0, n3 = t3.length; e3 < n3; e3++) {
        s2(t3[e3]);
      }
      function s2(t4) {
        const s3 = [], a2 = void 0 !== e2.curveSegments ? e2.curveSegments : 12, o2 = void 0 !== e2.steps ? e2.steps : 1, l = void 0 !== e2.depth ? e2.depth : 1;
        let c2 = void 0 === e2.bevelEnabled || e2.bevelEnabled, h2 = void 0 !== e2.bevelThickness ? e2.bevelThickness : 0.2, u3 = void 0 !== e2.bevelSize ? e2.bevelSize : h2 - 0.1, d2 = void 0 !== e2.bevelOffset ? e2.bevelOffset : 0, p3 = void 0 !== e2.bevelSegments ? e2.bevelSegments : 3;
        const m2 = e2.extrudePath, f = void 0 !== e2.UVGenerator ? e2.UVGenerator : $u;
        let g3, v2, _2, x2, y3, M3 = false;
        m2 && (g3 = m2.getSpacedPoints(o2), M3 = true, c2 = false, v2 = m2.computeFrenetFrames(o2, false), _2 = new Ci(), x2 = new Ci(), y3 = new Ci()), c2 || (p3 = 0, h2 = 0, u3 = 0, d2 = 0);
        const S4 = t4.extractPoints(a2);
        let b2 = S4.shape;
        const T2 = S4.holes;
        if (!Yu.isClockWise(b2)) {
          b2 = b2.reverse();
          for (let t5 = 0, e3 = T2.length; t5 < e3; t5++) {
            const e4 = T2[t5];
            Yu.isClockWise(e4) && (T2[t5] = e4.reverse());
          }
        }
        const w3 = Yu.triangulateShape(b2, T2), E3 = b2;
        for (let t5 = 0, e3 = T2.length; t5 < e3; t5++) {
          const e4 = T2[t5];
          b2 = b2.concat(e4);
        }
        function A3(t5, e3, n3) {
          return e3 || console.error("THREE.ExtrudeGeometry: vec does not exist"), t5.clone().addScaledVector(e3, n3);
        }
        const R4 = b2.length, C3 = w3.length;
        function I3(t5, e3, n3) {
          let i3, r3, s4;
          const a3 = t5.x - e3.x, o3 = t5.y - e3.y, l2 = n3.x - t5.x, c3 = n3.y - t5.y, h3 = a3 * a3 + o3 * o3, u4 = a3 * c3 - o3 * l2;
          if (Math.abs(u4) > Number.EPSILON) {
            const u5 = Math.sqrt(h3), d3 = Math.sqrt(l2 * l2 + c3 * c3), p4 = e3.x - o3 / u5, m3 = e3.y + a3 / u5, f2 = ((n3.x - c3 / d3 - p4) * c3 - (n3.y + l2 / d3 - m3) * l2) / (a3 * c3 - o3 * l2);
            i3 = p4 + a3 * f2 - t5.x, r3 = m3 + o3 * f2 - t5.y;
            const g4 = i3 * i3 + r3 * r3;
            if (g4 <= 2) return new Jn(i3, r3);
            s4 = Math.sqrt(g4 / 2);
          } else {
            let t6 = false;
            a3 > Number.EPSILON ? l2 > Number.EPSILON && (t6 = true) : a3 < -Number.EPSILON ? l2 < -Number.EPSILON && (t6 = true) : Math.sign(o3) === Math.sign(c3) && (t6 = true), t6 ? (i3 = -o3, r3 = a3, s4 = Math.sqrt(h3)) : (i3 = a3, r3 = o3, s4 = Math.sqrt(h3 / 2));
          }
          return new Jn(i3 / s4, r3 / s4);
        }
        const P4 = [];
        for (let t5 = 0, e3 = E3.length, n3 = e3 - 1, i3 = t5 + 1; t5 < e3; t5++, n3++, i3++) n3 === e3 && (n3 = 0), i3 === e3 && (i3 = 0), P4[t5] = I3(E3[t5], E3[n3], E3[i3]);
        const L3 = [];
        let U3, D3 = P4.concat();
        for (let t5 = 0, e3 = T2.length; t5 < e3; t5++) {
          const e4 = T2[t5];
          U3 = [];
          for (let t6 = 0, n3 = e4.length, i3 = n3 - 1, r3 = t6 + 1; t6 < n3; t6++, i3++, r3++) i3 === n3 && (i3 = 0), r3 === n3 && (r3 = 0), U3[t6] = I3(e4[t6], e4[i3], e4[r3]);
          L3.push(U3), D3 = D3.concat(U3);
        }
        for (let t5 = 0; t5 < p3; t5++) {
          const e3 = t5 / p3, n3 = h2 * Math.cos(e3 * Math.PI / 2), i3 = u3 * Math.sin(e3 * Math.PI / 2) + d2;
          for (let t6 = 0, e4 = E3.length; t6 < e4; t6++) {
            const e5 = A3(E3[t6], P4[t6], i3);
            F3(e5.x, e5.y, -n3);
          }
          for (let t6 = 0, e4 = T2.length; t6 < e4; t6++) {
            const e5 = T2[t6];
            U3 = L3[t6];
            for (let t7 = 0, r3 = e5.length; t7 < r3; t7++) {
              const r4 = A3(e5[t7], U3[t7], i3);
              F3(r4.x, r4.y, -n3);
            }
          }
        }
        const N3 = u3 + d2;
        for (let t5 = 0; t5 < R4; t5++) {
          const e3 = c2 ? A3(b2[t5], D3[t5], N3) : b2[t5];
          M3 ? (x2.copy(v2.normals[0]).multiplyScalar(e3.x), _2.copy(v2.binormals[0]).multiplyScalar(e3.y), y3.copy(g3[0]).add(x2).add(_2), F3(y3.x, y3.y, y3.z)) : F3(e3.x, e3.y, 0);
        }
        for (let t5 = 1; t5 <= o2; t5++) for (let e3 = 0; e3 < R4; e3++) {
          const n3 = c2 ? A3(b2[e3], D3[e3], N3) : b2[e3];
          M3 ? (x2.copy(v2.normals[t5]).multiplyScalar(n3.x), _2.copy(v2.binormals[t5]).multiplyScalar(n3.y), y3.copy(g3[t5]).add(x2).add(_2), F3(y3.x, y3.y, y3.z)) : F3(n3.x, n3.y, l / o2 * t5);
        }
        for (let t5 = p3 - 1; t5 >= 0; t5--) {
          const e3 = t5 / p3, n3 = h2 * Math.cos(e3 * Math.PI / 2), i3 = u3 * Math.sin(e3 * Math.PI / 2) + d2;
          for (let t6 = 0, e4 = E3.length; t6 < e4; t6++) {
            const e5 = A3(E3[t6], P4[t6], i3);
            F3(e5.x, e5.y, l + n3);
          }
          for (let t6 = 0, e4 = T2.length; t6 < e4; t6++) {
            const e5 = T2[t6];
            U3 = L3[t6];
            for (let t7 = 0, r3 = e5.length; t7 < r3; t7++) {
              const r4 = A3(e5[t7], U3[t7], i3);
              M3 ? F3(r4.x, r4.y + g3[o2 - 1].y, g3[o2 - 1].x + n3) : F3(r4.x, r4.y, l + n3);
            }
          }
        }
        function O3(t5, e3) {
          let n3 = t5.length;
          for (; --n3 >= 0; ) {
            const i3 = n3;
            let r3 = n3 - 1;
            r3 < 0 && (r3 = t5.length - 1);
            for (let t6 = 0, n4 = o2 + 2 * p3; t6 < n4; t6++) {
              const n5 = R4 * t6, s4 = R4 * (t6 + 1);
              z3(e3 + i3 + n5, e3 + r3 + n5, e3 + r3 + s4, e3 + i3 + s4);
            }
          }
        }
        function F3(t5, e3, n3) {
          s3.push(t5), s3.push(e3), s3.push(n3);
        }
        function B3(t5, e3, r3) {
          k3(t5), k3(e3), k3(r3);
          const s4 = i2.length / 3, a3 = f.generateTopUV(n2, i2, s4 - 3, s4 - 2, s4 - 1);
          V3(a3[0]), V3(a3[1]), V3(a3[2]);
        }
        function z3(t5, e3, r3, s4) {
          k3(t5), k3(e3), k3(s4), k3(e3), k3(r3), k3(s4);
          const a3 = i2.length / 3, o3 = f.generateSideWallUV(n2, i2, a3 - 6, a3 - 3, a3 - 2, a3 - 1);
          V3(o3[0]), V3(o3[1]), V3(o3[3]), V3(o3[1]), V3(o3[2]), V3(o3[3]);
        }
        function k3(t5) {
          i2.push(s3[3 * t5 + 0]), i2.push(s3[3 * t5 + 1]), i2.push(s3[3 * t5 + 2]);
        }
        function V3(t5) {
          r2.push(t5.x), r2.push(t5.y);
        }
        !function() {
          const t5 = i2.length / 3;
          if (c2) {
            let t6 = 0, e3 = R4 * t6;
            for (let t7 = 0; t7 < C3; t7++) {
              const n3 = w3[t7];
              B3(n3[2] + e3, n3[1] + e3, n3[0] + e3);
            }
            t6 = o2 + 2 * p3, e3 = R4 * t6;
            for (let t7 = 0; t7 < C3; t7++) {
              const n3 = w3[t7];
              B3(n3[0] + e3, n3[1] + e3, n3[2] + e3);
            }
          } else {
            for (let t6 = 0; t6 < C3; t6++) {
              const e3 = w3[t6];
              B3(e3[2], e3[1], e3[0]);
            }
            for (let t6 = 0; t6 < C3; t6++) {
              const e3 = w3[t6];
              B3(e3[0] + R4 * o2, e3[1] + R4 * o2, e3[2] + R4 * o2);
            }
          }
          n2.addGroup(t5, i2.length / 3 - t5, 0);
        }(), function() {
          const t5 = i2.length / 3;
          let e3 = 0;
          O3(E3, e3), e3 += E3.length;
          for (let t6 = 0, n3 = T2.length; t6 < n3; t6++) {
            const n4 = T2[t6];
            O3(n4, e3), e3 += n4.length;
          }
          n2.addGroup(t5, i2.length / 3 - t5, 1);
        }();
      }
      this.setAttribute("position", new _s(i2, 3)), this.setAttribute("uv", new _s(r2, 2)), this.computeVertexNormals();
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return function(t4, e2, n2) {
        if (n2.shapes = [], Array.isArray(t4)) for (let e3 = 0, i2 = t4.length; e3 < i2; e3++) {
          const i3 = t4[e3];
          n2.shapes.push(i3.uuid);
        }
        else n2.shapes.push(t4.uuid);
        n2.options = Object.assign({}, e2), void 0 !== e2.extrudePath && (n2.options.extrudePath = e2.extrudePath.toJSON());
        return n2;
      }(this.parameters.shapes, this.parameters.options, t3);
    }
    static fromJSON(t3, e2) {
      const n2 = [];
      for (let i3 = 0, r2 = t3.shapes.length; i3 < r2; i3++) {
        const r3 = e2[t3.shapes[i3]];
        n2.push(r3);
      }
      const i2 = t3.options.extrudePath;
      return void 0 !== i2 && (t3.options.extrudePath = new ou[i2.type]().fromJSON(i2)), new _Ku(n2, t3.options);
    }
  };
  var $u = { generateTopUV: function(t3, e2, n2, i2, r2) {
    const s2 = e2[3 * n2], a2 = e2[3 * n2 + 1], o2 = e2[3 * i2], l = e2[3 * i2 + 1], c2 = e2[3 * r2], h2 = e2[3 * r2 + 1];
    return [new Jn(s2, a2), new Jn(o2, l), new Jn(c2, h2)];
  }, generateSideWallUV: function(t3, e2, n2, i2, r2, s2) {
    const a2 = e2[3 * n2], o2 = e2[3 * n2 + 1], l = e2[3 * n2 + 2], c2 = e2[3 * i2], h2 = e2[3 * i2 + 1], u3 = e2[3 * i2 + 2], d2 = e2[3 * r2], p3 = e2[3 * r2 + 1], m2 = e2[3 * r2 + 2], f = e2[3 * s2], g3 = e2[3 * s2 + 1], v2 = e2[3 * s2 + 2];
    return Math.abs(o2 - h2) < Math.abs(a2 - c2) ? [new Jn(a2, 1 - l), new Jn(c2, 1 - u3), new Jn(d2, 1 - m2), new Jn(f, 1 - v2)] : [new Jn(o2, 1 - l), new Jn(h2, 1 - u3), new Jn(p3, 1 - m2), new Jn(g3, 1 - v2)];
  } };
  var Qu = class _Qu extends fu {
    constructor(t3 = 1, e2 = 0) {
      const n2 = (1 + Math.sqrt(5)) / 2;
      super([-1, n2, 0, 1, n2, 0, -1, -n2, 0, 1, -n2, 0, 0, -1, n2, 0, 1, n2, 0, -1, -n2, 0, 1, -n2, n2, 0, -1, n2, 0, 1, -n2, 0, -1, -n2, 0, 1], [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1], t3, e2), this.type = "IcosahedronGeometry", this.parameters = { radius: t3, detail: e2 };
    }
    static fromJSON(t3) {
      return new _Qu(t3.radius, t3.detail);
    }
  };
  var td = class _td extends fu {
    constructor(t3 = 1, e2 = 0) {
      super([1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2], t3, e2), this.type = "OctahedronGeometry", this.parameters = { radius: t3, detail: e2 };
    }
    static fromJSON(t3) {
      return new _td(t3.radius, t3.detail);
    }
  };
  var ed = class _ed extends Es {
    constructor(t3 = 0.5, e2 = 1, n2 = 32, i2 = 1, r2 = 0, s2 = 2 * Math.PI) {
      super(), this.type = "RingGeometry", this.parameters = { innerRadius: t3, outerRadius: e2, thetaSegments: n2, phiSegments: i2, thetaStart: r2, thetaLength: s2 }, n2 = Math.max(3, n2);
      const a2 = [], o2 = [], l = [], c2 = [];
      let h2 = t3;
      const u3 = (e2 - t3) / (i2 = Math.max(1, i2)), d2 = new Ci(), p3 = new Jn();
      for (let t4 = 0; t4 <= i2; t4++) {
        for (let t5 = 0; t5 <= n2; t5++) {
          const i3 = r2 + t5 / n2 * s2;
          d2.x = h2 * Math.cos(i3), d2.y = h2 * Math.sin(i3), o2.push(d2.x, d2.y, d2.z), l.push(0, 0, 1), p3.x = (d2.x / e2 + 1) / 2, p3.y = (d2.y / e2 + 1) / 2, c2.push(p3.x, p3.y);
        }
        h2 += u3;
      }
      for (let t4 = 0; t4 < i2; t4++) {
        const e3 = t4 * (n2 + 1);
        for (let t5 = 0; t5 < n2; t5++) {
          const i3 = t5 + e3, r3 = i3, s3 = i3 + n2 + 1, o3 = i3 + n2 + 2, l2 = i3 + 1;
          a2.push(r3, s3, l2), a2.push(s3, o3, l2);
        }
      }
      this.setIndex(a2), this.setAttribute("position", new _s(o2, 3)), this.setAttribute("normal", new _s(l, 3)), this.setAttribute("uv", new _s(c2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _ed(t3.innerRadius, t3.outerRadius, t3.thetaSegments, t3.phiSegments, t3.thetaStart, t3.thetaLength);
    }
  };
  var nd = class _nd extends Es {
    constructor(t3 = new Su([new Jn(0, 0.5), new Jn(-0.5, -0.5), new Jn(0.5, -0.5)]), e2 = 12) {
      super(), this.type = "ShapeGeometry", this.parameters = { shapes: t3, curveSegments: e2 };
      const n2 = [], i2 = [], r2 = [], s2 = [];
      let a2 = 0, o2 = 0;
      if (false === Array.isArray(t3)) l(t3);
      else for (let e3 = 0; e3 < t3.length; e3++) l(t3[e3]), this.addGroup(a2, o2, e3), a2 += o2, o2 = 0;
      function l(t4) {
        const a3 = i2.length / 3, l2 = t4.extractPoints(e2);
        let c2 = l2.shape;
        const h2 = l2.holes;
        false === Yu.isClockWise(c2) && (c2 = c2.reverse());
        for (let t5 = 0, e3 = h2.length; t5 < e3; t5++) {
          const e4 = h2[t5];
          true === Yu.isClockWise(e4) && (h2[t5] = e4.reverse());
        }
        const u3 = Yu.triangulateShape(c2, h2);
        for (let t5 = 0, e3 = h2.length; t5 < e3; t5++) {
          const e4 = h2[t5];
          c2 = c2.concat(e4);
        }
        for (let t5 = 0, e3 = c2.length; t5 < e3; t5++) {
          const e4 = c2[t5];
          i2.push(e4.x, e4.y, 0), r2.push(0, 0, 1), s2.push(e4.x, e4.y);
        }
        for (let t5 = 0, e3 = u3.length; t5 < e3; t5++) {
          const e4 = u3[t5], i3 = e4[0] + a3, r3 = e4[1] + a3, s3 = e4[2] + a3;
          n2.push(i3, r3, s3), o2 += 3;
        }
      }
      this.setIndex(n2), this.setAttribute("position", new _s(i2, 3)), this.setAttribute("normal", new _s(r2, 3)), this.setAttribute("uv", new _s(s2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return function(t4, e2) {
        if (e2.shapes = [], Array.isArray(t4)) for (let n2 = 0, i2 = t4.length; n2 < i2; n2++) {
          const i3 = t4[n2];
          e2.shapes.push(i3.uuid);
        }
        else e2.shapes.push(t4.uuid);
        return e2;
      }(this.parameters.shapes, t3);
    }
    static fromJSON(t3, e2) {
      const n2 = [];
      for (let i2 = 0, r2 = t3.shapes.length; i2 < r2; i2++) {
        const r3 = e2[t3.shapes[i2]];
        n2.push(r3);
      }
      return new _nd(n2, t3.curveSegments);
    }
  };
  var id = class _id extends Es {
    constructor(t3 = 1, e2 = 32, n2 = 16, i2 = 0, r2 = 2 * Math.PI, s2 = 0, a2 = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = { radius: t3, widthSegments: e2, heightSegments: n2, phiStart: i2, phiLength: r2, thetaStart: s2, thetaLength: a2 }, e2 = Math.max(3, Math.floor(e2)), n2 = Math.max(2, Math.floor(n2));
      const o2 = Math.min(s2 + a2, Math.PI);
      let l = 0;
      const c2 = [], h2 = new Ci(), u3 = new Ci(), d2 = [], p3 = [], m2 = [], f = [];
      for (let d3 = 0; d3 <= n2; d3++) {
        const g3 = [], v2 = d3 / n2;
        let _2 = 0;
        0 === d3 && 0 === s2 ? _2 = 0.5 / e2 : d3 === n2 && o2 === Math.PI && (_2 = -0.5 / e2);
        for (let n3 = 0; n3 <= e2; n3++) {
          const o3 = n3 / e2;
          h2.x = -t3 * Math.cos(i2 + o3 * r2) * Math.sin(s2 + v2 * a2), h2.y = t3 * Math.cos(s2 + v2 * a2), h2.z = t3 * Math.sin(i2 + o3 * r2) * Math.sin(s2 + v2 * a2), p3.push(h2.x, h2.y, h2.z), u3.copy(h2).normalize(), m2.push(u3.x, u3.y, u3.z), f.push(o3 + _2, 1 - v2), g3.push(l++);
        }
        c2.push(g3);
      }
      for (let t4 = 0; t4 < n2; t4++) for (let i3 = 0; i3 < e2; i3++) {
        const e3 = c2[t4][i3 + 1], r3 = c2[t4][i3], a3 = c2[t4 + 1][i3], l2 = c2[t4 + 1][i3 + 1];
        (0 !== t4 || s2 > 0) && d2.push(e3, r3, l2), (t4 !== n2 - 1 || o2 < Math.PI) && d2.push(r3, a3, l2);
      }
      this.setIndex(d2), this.setAttribute("position", new _s(p3, 3)), this.setAttribute("normal", new _s(m2, 3)), this.setAttribute("uv", new _s(f, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _id(t3.radius, t3.widthSegments, t3.heightSegments, t3.phiStart, t3.phiLength, t3.thetaStart, t3.thetaLength);
    }
  };
  var rd = class _rd extends fu {
    constructor(t3 = 1, e2 = 0) {
      super([1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1], t3, e2), this.type = "TetrahedronGeometry", this.parameters = { radius: t3, detail: e2 };
    }
    static fromJSON(t3) {
      return new _rd(t3.radius, t3.detail);
    }
  };
  var sd = class _sd extends Es {
    constructor(t3 = 1, e2 = 0.4, n2 = 12, i2 = 48, r2 = 2 * Math.PI) {
      super(), this.type = "TorusGeometry", this.parameters = { radius: t3, tube: e2, radialSegments: n2, tubularSegments: i2, arc: r2 }, n2 = Math.floor(n2), i2 = Math.floor(i2);
      const s2 = [], a2 = [], o2 = [], l = [], c2 = new Ci(), h2 = new Ci(), u3 = new Ci();
      for (let s3 = 0; s3 <= n2; s3++) for (let d2 = 0; d2 <= i2; d2++) {
        const p3 = d2 / i2 * r2, m2 = s3 / n2 * Math.PI * 2;
        h2.x = (t3 + e2 * Math.cos(m2)) * Math.cos(p3), h2.y = (t3 + e2 * Math.cos(m2)) * Math.sin(p3), h2.z = e2 * Math.sin(m2), a2.push(h2.x, h2.y, h2.z), c2.x = t3 * Math.cos(p3), c2.y = t3 * Math.sin(p3), u3.subVectors(h2, c2).normalize(), o2.push(u3.x, u3.y, u3.z), l.push(d2 / i2), l.push(s3 / n2);
      }
      for (let t4 = 1; t4 <= n2; t4++) for (let e3 = 1; e3 <= i2; e3++) {
        const n3 = (i2 + 1) * t4 + e3 - 1, r3 = (i2 + 1) * (t4 - 1) + e3 - 1, a3 = (i2 + 1) * (t4 - 1) + e3, o3 = (i2 + 1) * t4 + e3;
        s2.push(n3, r3, o3), s2.push(r3, a3, o3);
      }
      this.setIndex(s2), this.setAttribute("position", new _s(a2, 3)), this.setAttribute("normal", new _s(o2, 3)), this.setAttribute("uv", new _s(l, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _sd(t3.radius, t3.tube, t3.radialSegments, t3.tubularSegments, t3.arc);
    }
  };
  var ad = class _ad extends Es {
    constructor(t3 = 1, e2 = 0.4, n2 = 64, i2 = 8, r2 = 2, s2 = 3) {
      super(), this.type = "TorusKnotGeometry", this.parameters = { radius: t3, tube: e2, tubularSegments: n2, radialSegments: i2, p: r2, q: s2 }, n2 = Math.floor(n2), i2 = Math.floor(i2);
      const a2 = [], o2 = [], l = [], c2 = [], h2 = new Ci(), u3 = new Ci(), d2 = new Ci(), p3 = new Ci(), m2 = new Ci(), f = new Ci(), g3 = new Ci();
      for (let a3 = 0; a3 <= n2; ++a3) {
        const _2 = a3 / n2 * r2 * Math.PI * 2;
        v2(_2, r2, s2, t3, d2), v2(_2 + 0.01, r2, s2, t3, p3), f.subVectors(p3, d2), g3.addVectors(p3, d2), m2.crossVectors(f, g3), g3.crossVectors(m2, f), m2.normalize(), g3.normalize();
        for (let t4 = 0; t4 <= i2; ++t4) {
          const r3 = t4 / i2 * Math.PI * 2, s3 = -e2 * Math.cos(r3), p4 = e2 * Math.sin(r3);
          h2.x = d2.x + (s3 * g3.x + p4 * m2.x), h2.y = d2.y + (s3 * g3.y + p4 * m2.y), h2.z = d2.z + (s3 * g3.z + p4 * m2.z), o2.push(h2.x, h2.y, h2.z), u3.subVectors(h2, d2).normalize(), l.push(u3.x, u3.y, u3.z), c2.push(a3 / n2), c2.push(t4 / i2);
        }
      }
      for (let t4 = 1; t4 <= n2; t4++) for (let e3 = 1; e3 <= i2; e3++) {
        const n3 = (i2 + 1) * (t4 - 1) + (e3 - 1), r3 = (i2 + 1) * t4 + (e3 - 1), s3 = (i2 + 1) * t4 + e3, o3 = (i2 + 1) * (t4 - 1) + e3;
        a2.push(n3, r3, o3), a2.push(r3, s3, o3);
      }
      function v2(t4, e3, n3, i3, r3) {
        const s3 = Math.cos(t4), a3 = Math.sin(t4), o3 = n3 / e3 * t4, l2 = Math.cos(o3);
        r3.x = i3 * (2 + l2) * 0.5 * s3, r3.y = i3 * (2 + l2) * a3 * 0.5, r3.z = i3 * Math.sin(o3) * 0.5;
      }
      this.setIndex(a2), this.setAttribute("position", new _s(o2, 3)), this.setAttribute("normal", new _s(l, 3)), this.setAttribute("uv", new _s(c2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    static fromJSON(t3) {
      return new _ad(t3.radius, t3.tube, t3.tubularSegments, t3.radialSegments, t3.p, t3.q);
    }
  };
  var od = class _od extends Es {
    constructor(t3 = new su(new Ci(-1, -1, 0), new Ci(-1, 1, 0), new Ci(1, 1, 0)), e2 = 64, n2 = 1, i2 = 8, r2 = false) {
      super(), this.type = "TubeGeometry", this.parameters = { path: t3, tubularSegments: e2, radius: n2, radialSegments: i2, closed: r2 };
      const s2 = t3.computeFrenetFrames(e2, r2);
      this.tangents = s2.tangents, this.normals = s2.normals, this.binormals = s2.binormals;
      const a2 = new Ci(), o2 = new Ci(), l = new Jn();
      let c2 = new Ci();
      const h2 = [], u3 = [], d2 = [], p3 = [];
      function m2(r3) {
        c2 = t3.getPointAt(r3 / e2, c2);
        const l2 = s2.normals[r3], d3 = s2.binormals[r3];
        for (let t4 = 0; t4 <= i2; t4++) {
          const e3 = t4 / i2 * Math.PI * 2, r4 = Math.sin(e3), s3 = -Math.cos(e3);
          o2.x = s3 * l2.x + r4 * d3.x, o2.y = s3 * l2.y + r4 * d3.y, o2.z = s3 * l2.z + r4 * d3.z, o2.normalize(), u3.push(o2.x, o2.y, o2.z), a2.x = c2.x + n2 * o2.x, a2.y = c2.y + n2 * o2.y, a2.z = c2.z + n2 * o2.z, h2.push(a2.x, a2.y, a2.z);
        }
      }
      !function() {
        for (let t4 = 0; t4 < e2; t4++) m2(t4);
        m2(false === r2 ? e2 : 0), function() {
          for (let t4 = 0; t4 <= e2; t4++) for (let n3 = 0; n3 <= i2; n3++) l.x = t4 / e2, l.y = n3 / i2, d2.push(l.x, l.y);
        }(), function() {
          for (let t4 = 1; t4 <= e2; t4++) for (let e3 = 1; e3 <= i2; e3++) {
            const n3 = (i2 + 1) * (t4 - 1) + (e3 - 1), r3 = (i2 + 1) * t4 + (e3 - 1), s3 = (i2 + 1) * t4 + e3, a3 = (i2 + 1) * (t4 - 1) + e3;
            p3.push(n3, r3, a3), p3.push(r3, s3, a3);
          }
        }();
      }(), this.setIndex(p3), this.setAttribute("position", new _s(h2, 3)), this.setAttribute("normal", new _s(u3, 3)), this.setAttribute("uv", new _s(d2, 2));
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
    toJSON() {
      const t3 = super.toJSON();
      return t3.path = this.parameters.path.toJSON(), t3;
    }
    static fromJSON(t3) {
      return new _od(new ou[t3.path.type]().fromJSON(t3.path), t3.tubularSegments, t3.radius, t3.radialSegments, t3.closed);
    }
  };
  var ld = class extends Es {
    constructor(t3 = null) {
      if (super(), this.type = "WireframeGeometry", this.parameters = { geometry: t3 }, null !== t3) {
        const e2 = [], n2 = /* @__PURE__ */ new Set(), i2 = new Ci(), r2 = new Ci();
        if (null !== t3.index) {
          const s2 = t3.attributes.position, a2 = t3.index;
          let o2 = t3.groups;
          0 === o2.length && (o2 = [{ start: 0, count: a2.count, materialIndex: 0 }]);
          for (let t4 = 0, l = o2.length; t4 < l; ++t4) {
            const l2 = o2[t4], c2 = l2.start;
            for (let t5 = c2, o3 = c2 + l2.count; t5 < o3; t5 += 3) for (let o4 = 0; o4 < 3; o4++) {
              const l3 = a2.getX(t5 + o4), c3 = a2.getX(t5 + (o4 + 1) % 3);
              i2.fromBufferAttribute(s2, l3), r2.fromBufferAttribute(s2, c3), true === cd(i2, r2, n2) && (e2.push(i2.x, i2.y, i2.z), e2.push(r2.x, r2.y, r2.z));
            }
          }
        } else {
          const s2 = t3.attributes.position;
          for (let t4 = 0, a2 = s2.count / 3; t4 < a2; t4++) for (let a3 = 0; a3 < 3; a3++) {
            const o2 = 3 * t4 + a3, l = 3 * t4 + (a3 + 1) % 3;
            i2.fromBufferAttribute(s2, o2), r2.fromBufferAttribute(s2, l), true === cd(i2, r2, n2) && (e2.push(i2.x, i2.y, i2.z), e2.push(r2.x, r2.y, r2.z));
          }
        }
        this.setAttribute("position", new _s(e2, 3));
      }
    }
    copy(t3) {
      return super.copy(t3), this.parameters = Object.assign({}, t3.parameters), this;
    }
  };
  function cd(t3, e2, n2) {
    const i2 = `${t3.x},${t3.y},${t3.z}-${e2.x},${e2.y},${e2.z}`, r2 = `${e2.x},${e2.y},${e2.z}-${t3.x},${t3.y},${t3.z}`;
    return true !== n2.has(i2) && true !== n2.has(r2) && (n2.add(i2), n2.add(r2), true);
  }
  var hd = Object.freeze({ __proto__: null, BoxGeometry: ks, CapsuleGeometry: uu, CircleGeometry: du, ConeGeometry: mu, CylinderGeometry: pu, DodecahedronGeometry: gu, EdgesGeometry: Mu, ExtrudeGeometry: Ku, IcosahedronGeometry: Qu, LatheGeometry: hu, OctahedronGeometry: td, PlaneGeometry: ha, PolyhedronGeometry: fu, RingGeometry: ed, ShapeGeometry: nd, SphereGeometry: id, TetrahedronGeometry: rd, TorusGeometry: sd, TorusKnotGeometry: ad, TubeGeometry: od, WireframeGeometry: ld });
  var pd = class extends ts {
    static get type() {
      return "MeshStandardMaterial";
    }
    constructor(t3) {
      super(), this.isMeshStandardMaterial = true, this.defines = { STANDARD: "" }, this.color = new Kr(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Kr(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new Jn(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new fr(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t3);
    }
    copy(t3) {
      return super.copy(t3), this.defines = { STANDARD: "" }, this.color.copy(t3.color), this.roughness = t3.roughness, this.metalness = t3.metalness, this.map = t3.map, this.lightMap = t3.lightMap, this.lightMapIntensity = t3.lightMapIntensity, this.aoMap = t3.aoMap, this.aoMapIntensity = t3.aoMapIntensity, this.emissive.copy(t3.emissive), this.emissiveMap = t3.emissiveMap, this.emissiveIntensity = t3.emissiveIntensity, this.bumpMap = t3.bumpMap, this.bumpScale = t3.bumpScale, this.normalMap = t3.normalMap, this.normalMapType = t3.normalMapType, this.normalScale.copy(t3.normalScale), this.displacementMap = t3.displacementMap, this.displacementScale = t3.displacementScale, this.displacementBias = t3.displacementBias, this.roughnessMap = t3.roughnessMap, this.metalnessMap = t3.metalnessMap, this.alphaMap = t3.alphaMap, this.envMap = t3.envMap, this.envMapRotation.copy(t3.envMapRotation), this.envMapIntensity = t3.envMapIntensity, this.wireframe = t3.wireframe, this.wireframeLinewidth = t3.wireframeLinewidth, this.wireframeLinecap = t3.wireframeLinecap, this.wireframeLinejoin = t3.wireframeLinejoin, this.flatShading = t3.flatShading, this.fog = t3.fog, this;
    }
  };
  var md = class extends pd {
    static get type() {
      return "MeshPhysicalMaterial";
    }
    constructor(t3) {
      super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new Jn(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
        return Wn(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      }, set: function(t4) {
        this.ior = (1 + 0.4 * t4) / (1 - 0.4 * t4);
      } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new Kr(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new Kr(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new Kr(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t3);
    }
    get anisotropy() {
      return this._anisotropy;
    }
    set anisotropy(t3) {
      this._anisotropy > 0 != t3 > 0 && this.version++, this._anisotropy = t3;
    }
    get clearcoat() {
      return this._clearcoat;
    }
    set clearcoat(t3) {
      this._clearcoat > 0 != t3 > 0 && this.version++, this._clearcoat = t3;
    }
    get iridescence() {
      return this._iridescence;
    }
    set iridescence(t3) {
      this._iridescence > 0 != t3 > 0 && this.version++, this._iridescence = t3;
    }
    get dispersion() {
      return this._dispersion;
    }
    set dispersion(t3) {
      this._dispersion > 0 != t3 > 0 && this.version++, this._dispersion = t3;
    }
    get sheen() {
      return this._sheen;
    }
    set sheen(t3) {
      this._sheen > 0 != t3 > 0 && this.version++, this._sheen = t3;
    }
    get transmission() {
      return this._transmission;
    }
    set transmission(t3) {
      this._transmission > 0 != t3 > 0 && this.version++, this._transmission = t3;
    }
    copy(t3) {
      return super.copy(t3), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = t3.anisotropy, this.anisotropyRotation = t3.anisotropyRotation, this.anisotropyMap = t3.anisotropyMap, this.clearcoat = t3.clearcoat, this.clearcoatMap = t3.clearcoatMap, this.clearcoatRoughness = t3.clearcoatRoughness, this.clearcoatRoughnessMap = t3.clearcoatRoughnessMap, this.clearcoatNormalMap = t3.clearcoatNormalMap, this.clearcoatNormalScale.copy(t3.clearcoatNormalScale), this.dispersion = t3.dispersion, this.ior = t3.ior, this.iridescence = t3.iridescence, this.iridescenceMap = t3.iridescenceMap, this.iridescenceIOR = t3.iridescenceIOR, this.iridescenceThicknessRange = [...t3.iridescenceThicknessRange], this.iridescenceThicknessMap = t3.iridescenceThicknessMap, this.sheen = t3.sheen, this.sheenColor.copy(t3.sheenColor), this.sheenColorMap = t3.sheenColorMap, this.sheenRoughness = t3.sheenRoughness, this.sheenRoughnessMap = t3.sheenRoughnessMap, this.transmission = t3.transmission, this.transmissionMap = t3.transmissionMap, this.thickness = t3.thickness, this.thicknessMap = t3.thicknessMap, this.attenuationDistance = t3.attenuationDistance, this.attenuationColor.copy(t3.attenuationColor), this.specularIntensity = t3.specularIntensity, this.specularIntensityMap = t3.specularIntensityMap, this.specularColor.copy(t3.specularColor), this.specularColorMap = t3.specularColorMap, this;
    }
  };
  function Md(t3, e2, n2) {
    return !t3 || !n2 && t3.constructor === e2 ? t3 : "number" == typeof e2.BYTES_PER_ELEMENT ? new e2(t3) : Array.prototype.slice.call(t3);
  }
  function Sd(t3) {
    return ArrayBuffer.isView(t3) && !(t3 instanceof DataView);
  }
  var Ad = class {
    constructor(t3, e2, n2, i2) {
      this.parameterPositions = t3, this._cachedIndex = 0, this.resultBuffer = void 0 !== i2 ? i2 : new e2.constructor(n2), this.sampleValues = e2, this.valueSize = n2, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(t3) {
      const e2 = this.parameterPositions;
      let n2 = this._cachedIndex, i2 = e2[n2], r2 = e2[n2 - 1];
      t: {
        e: {
          let s2;
          n: {
            i: if (!(t3 < i2)) {
              for (let s3 = n2 + 2; ; ) {
                if (void 0 === i2) {
                  if (t3 < r2) break i;
                  return n2 = e2.length, this._cachedIndex = n2, this.copySampleValue_(n2 - 1);
                }
                if (n2 === s3) break;
                if (r2 = i2, i2 = e2[++n2], t3 < i2) break e;
              }
              s2 = e2.length;
              break n;
            }
            if (t3 >= r2) break t;
            {
              const a2 = e2[1];
              t3 < a2 && (n2 = 2, r2 = a2);
              for (let s3 = n2 - 2; ; ) {
                if (void 0 === r2) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (n2 === s3) break;
                if (i2 = r2, r2 = e2[--n2 - 1], t3 >= r2) break e;
              }
              s2 = n2, n2 = 0;
            }
          }
          for (; n2 < s2; ) {
            const i3 = n2 + s2 >>> 1;
            t3 < e2[i3] ? s2 = i3 : n2 = i3 + 1;
          }
          if (i2 = e2[n2], r2 = e2[n2 - 1], void 0 === r2) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (void 0 === i2) return n2 = e2.length, this._cachedIndex = n2, this.copySampleValue_(n2 - 1);
        }
        this._cachedIndex = n2, this.intervalChanged_(n2, r2, i2);
      }
      return this.interpolate_(n2, r2, t3, i2);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t3) {
      const e2 = this.resultBuffer, n2 = this.sampleValues, i2 = this.valueSize, r2 = t3 * i2;
      for (let t4 = 0; t4 !== i2; ++t4) e2[t4] = n2[r2 + t4];
      return e2;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {
    }
  };
  var Rd = class extends Ad {
    constructor(t3, e2, n2, i2) {
      super(t3, e2, n2, i2), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Ne, endingEnd: Ne };
    }
    intervalChanged_(t3, e2, n2) {
      const i2 = this.parameterPositions;
      let r2 = t3 - 2, s2 = t3 + 1, a2 = i2[r2], o2 = i2[s2];
      if (void 0 === a2) switch (this.getSettings_().endingStart) {
        case Oe:
          r2 = t3, a2 = 2 * e2 - n2;
          break;
        case Fe:
          r2 = i2.length - 2, a2 = e2 + i2[r2] - i2[r2 + 1];
          break;
        default:
          r2 = t3, a2 = n2;
      }
      if (void 0 === o2) switch (this.getSettings_().endingEnd) {
        case Oe:
          s2 = t3, o2 = 2 * n2 - e2;
          break;
        case Fe:
          s2 = 1, o2 = n2 + i2[1] - i2[0];
          break;
        default:
          s2 = t3 - 1, o2 = e2;
      }
      const l = 0.5 * (n2 - e2), c2 = this.valueSize;
      this._weightPrev = l / (e2 - a2), this._weightNext = l / (o2 - n2), this._offsetPrev = r2 * c2, this._offsetNext = s2 * c2;
    }
    interpolate_(t3, e2, n2, i2) {
      const r2 = this.resultBuffer, s2 = this.sampleValues, a2 = this.valueSize, o2 = t3 * a2, l = o2 - a2, c2 = this._offsetPrev, h2 = this._offsetNext, u3 = this._weightPrev, d2 = this._weightNext, p3 = (n2 - e2) / (i2 - e2), m2 = p3 * p3, f = m2 * p3, g3 = -u3 * f + 2 * u3 * m2 - u3 * p3, v2 = (1 + u3) * f + (-1.5 - 2 * u3) * m2 + (-0.5 + u3) * p3 + 1, _2 = (-1 - d2) * f + (1.5 + d2) * m2 + 0.5 * p3, x2 = d2 * f - d2 * m2;
      for (let t4 = 0; t4 !== a2; ++t4) r2[t4] = g3 * s2[c2 + t4] + v2 * s2[l + t4] + _2 * s2[o2 + t4] + x2 * s2[h2 + t4];
      return r2;
    }
  };
  var Cd = class extends Ad {
    constructor(t3, e2, n2, i2) {
      super(t3, e2, n2, i2);
    }
    interpolate_(t3, e2, n2, i2) {
      const r2 = this.resultBuffer, s2 = this.sampleValues, a2 = this.valueSize, o2 = t3 * a2, l = o2 - a2, c2 = (n2 - e2) / (i2 - e2), h2 = 1 - c2;
      for (let t4 = 0; t4 !== a2; ++t4) r2[t4] = s2[l + t4] * h2 + s2[o2 + t4] * c2;
      return r2;
    }
  };
  var Id = class extends Ad {
    constructor(t3, e2, n2, i2) {
      super(t3, e2, n2, i2);
    }
    interpolate_(t3) {
      return this.copySampleValue_(t3 - 1);
    }
  };
  var Pd = class {
    constructor(t3, e2, n2, i2) {
      if (void 0 === t3) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (void 0 === e2 || 0 === e2.length) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t3);
      this.name = t3, this.times = Md(e2, this.TimeBufferType), this.values = Md(n2, this.ValueBufferType), this.setInterpolation(i2 || this.DefaultInterpolation);
    }
    static toJSON(t3) {
      const e2 = t3.constructor;
      let n2;
      if (e2.toJSON !== this.toJSON) n2 = e2.toJSON(t3);
      else {
        n2 = { name: t3.name, times: Md(t3.times, Array), values: Md(t3.values, Array) };
        const e3 = t3.getInterpolation();
        e3 !== t3.DefaultInterpolation && (n2.interpolation = e3);
      }
      return n2.type = t3.ValueTypeName, n2;
    }
    InterpolantFactoryMethodDiscrete(t3) {
      return new Id(this.times, this.values, this.getValueSize(), t3);
    }
    InterpolantFactoryMethodLinear(t3) {
      return new Cd(this.times, this.values, this.getValueSize(), t3);
    }
    InterpolantFactoryMethodSmooth(t3) {
      return new Rd(this.times, this.values, this.getValueSize(), t3);
    }
    setInterpolation(t3) {
      let e2;
      switch (t3) {
        case Le:
          e2 = this.InterpolantFactoryMethodDiscrete;
          break;
        case Ue:
          e2 = this.InterpolantFactoryMethodLinear;
          break;
        case De:
          e2 = this.InterpolantFactoryMethodSmooth;
      }
      if (void 0 === e2) {
        const e3 = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (void 0 === this.createInterpolant) {
          if (t3 === this.DefaultInterpolation) throw new Error(e3);
          this.setInterpolation(this.DefaultInterpolation);
        }
        return console.warn("THREE.KeyframeTrack:", e3), this;
      }
      return this.createInterpolant = e2, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return Le;
        case this.InterpolantFactoryMethodLinear:
          return Ue;
        case this.InterpolantFactoryMethodSmooth:
          return De;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(t3) {
      if (0 !== t3) {
        const e2 = this.times;
        for (let n2 = 0, i2 = e2.length; n2 !== i2; ++n2) e2[n2] += t3;
      }
      return this;
    }
    scale(t3) {
      if (1 !== t3) {
        const e2 = this.times;
        for (let n2 = 0, i2 = e2.length; n2 !== i2; ++n2) e2[n2] *= t3;
      }
      return this;
    }
    trim(t3, e2) {
      const n2 = this.times, i2 = n2.length;
      let r2 = 0, s2 = i2 - 1;
      for (; r2 !== i2 && n2[r2] < t3; ) ++r2;
      for (; -1 !== s2 && n2[s2] > e2; ) --s2;
      if (++s2, 0 !== r2 || s2 !== i2) {
        r2 >= s2 && (s2 = Math.max(s2, 1), r2 = s2 - 1);
        const t4 = this.getValueSize();
        this.times = n2.slice(r2, s2), this.values = this.values.slice(r2 * t4, s2 * t4);
      }
      return this;
    }
    validate() {
      let t3 = true;
      const e2 = this.getValueSize();
      e2 - Math.floor(e2) != 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t3 = false);
      const n2 = this.times, i2 = this.values, r2 = n2.length;
      0 === r2 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t3 = false);
      let s2 = null;
      for (let e3 = 0; e3 !== r2; e3++) {
        const i3 = n2[e3];
        if ("number" == typeof i3 && isNaN(i3)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, e3, i3), t3 = false;
          break;
        }
        if (null !== s2 && s2 > i3) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, e3, i3, s2), t3 = false;
          break;
        }
        s2 = i3;
      }
      if (void 0 !== i2 && Sd(i2)) for (let e3 = 0, n3 = i2.length; e3 !== n3; ++e3) {
        const n4 = i2[e3];
        if (isNaN(n4)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, e3, n4), t3 = false;
          break;
        }
      }
      return t3;
    }
    optimize() {
      const t3 = this.times.slice(), e2 = this.values.slice(), n2 = this.getValueSize(), i2 = this.getInterpolation() === De, r2 = t3.length - 1;
      let s2 = 1;
      for (let a2 = 1; a2 < r2; ++a2) {
        let r3 = false;
        const o2 = t3[a2];
        if (o2 !== t3[a2 + 1] && (1 !== a2 || o2 !== t3[0])) if (i2) r3 = true;
        else {
          const t4 = a2 * n2, i3 = t4 - n2, s3 = t4 + n2;
          for (let a3 = 0; a3 !== n2; ++a3) {
            const n3 = e2[t4 + a3];
            if (n3 !== e2[i3 + a3] || n3 !== e2[s3 + a3]) {
              r3 = true;
              break;
            }
          }
        }
        if (r3) {
          if (a2 !== s2) {
            t3[s2] = t3[a2];
            const i3 = a2 * n2, r4 = s2 * n2;
            for (let t4 = 0; t4 !== n2; ++t4) e2[r4 + t4] = e2[i3 + t4];
          }
          ++s2;
        }
      }
      if (r2 > 0) {
        t3[s2] = t3[r2];
        for (let t4 = r2 * n2, i3 = s2 * n2, a2 = 0; a2 !== n2; ++a2) e2[i3 + a2] = e2[t4 + a2];
        ++s2;
      }
      return s2 !== t3.length ? (this.times = t3.slice(0, s2), this.values = e2.slice(0, s2 * n2)) : (this.times = t3, this.values = e2), this;
    }
    clone() {
      const t3 = this.times.slice(), e2 = this.values.slice(), n2 = new (0, this.constructor)(this.name, t3, e2);
      return n2.createInterpolant = this.createInterpolant, n2;
    }
  };
  Pd.prototype.TimeBufferType = Float32Array, Pd.prototype.ValueBufferType = Float32Array, Pd.prototype.DefaultInterpolation = Ue;
  var Ld = class extends Pd {
    constructor(t3, e2, n2) {
      super(t3, e2, n2);
    }
  };
  Ld.prototype.ValueTypeName = "bool", Ld.prototype.ValueBufferType = Array, Ld.prototype.DefaultInterpolation = Le, Ld.prototype.InterpolantFactoryMethodLinear = void 0, Ld.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Ud = class extends Pd {
  };
  Ud.prototype.ValueTypeName = "color";
  var Dd = class extends Pd {
  };
  Dd.prototype.ValueTypeName = "number";
  var Nd = class extends Ad {
    constructor(t3, e2, n2, i2) {
      super(t3, e2, n2, i2);
    }
    interpolate_(t3, e2, n2, i2) {
      const r2 = this.resultBuffer, s2 = this.sampleValues, a2 = this.valueSize, o2 = (n2 - e2) / (i2 - e2);
      let l = t3 * a2;
      for (let t4 = l + a2; l !== t4; l += 4) Ri.slerpFlat(r2, 0, s2, l - a2, s2, l, o2);
      return r2;
    }
  };
  var Od = class extends Pd {
    InterpolantFactoryMethodLinear(t3) {
      return new Nd(this.times, this.values, this.getValueSize(), t3);
    }
  };
  Od.prototype.ValueTypeName = "quaternion", Od.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Fd = class extends Pd {
    constructor(t3, e2, n2) {
      super(t3, e2, n2);
    }
  };
  Fd.prototype.ValueTypeName = "string", Fd.prototype.ValueBufferType = Array, Fd.prototype.DefaultInterpolation = Le, Fd.prototype.InterpolantFactoryMethodLinear = void 0, Fd.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Bd = class extends Pd {
  };
  Bd.prototype.ValueTypeName = "vector";
  var Hd = class {
    constructor(t3, e2, n2) {
      const i2 = this;
      let r2, s2 = false, a2 = 0, o2 = 0;
      const l = [];
      this.onStart = void 0, this.onLoad = t3, this.onProgress = e2, this.onError = n2, this.itemStart = function(t4) {
        o2++, false === s2 && void 0 !== i2.onStart && i2.onStart(t4, a2, o2), s2 = true;
      }, this.itemEnd = function(t4) {
        a2++, void 0 !== i2.onProgress && i2.onProgress(t4, a2, o2), a2 === o2 && (s2 = false, void 0 !== i2.onLoad && i2.onLoad());
      }, this.itemError = function(t4) {
        void 0 !== i2.onError && i2.onError(t4);
      }, this.resolveURL = function(t4) {
        return r2 ? r2(t4) : t4;
      }, this.setURLModifier = function(t4) {
        return r2 = t4, this;
      }, this.addHandler = function(t4, e3) {
        return l.push(t4, e3), this;
      }, this.removeHandler = function(t4) {
        const e3 = l.indexOf(t4);
        return -1 !== e3 && l.splice(e3, 2), this;
      }, this.getHandler = function(t4) {
        for (let e3 = 0, n3 = l.length; e3 < n3; e3 += 2) {
          const n4 = l[e3], i3 = l[e3 + 1];
          if (n4.global && (n4.lastIndex = 0), n4.test(t4)) return i3;
        }
        return null;
      };
    }
  };
  var Gd = new Hd();
  var Wd = class {
    constructor(t3) {
      this.manager = void 0 !== t3 ? t3 : Gd, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {
    }
    loadAsync(t3, e2) {
      const n2 = this;
      return new Promise(function(i2, r2) {
        n2.load(t3, i2, e2, r2);
      });
    }
    parse() {
    }
    setCrossOrigin(t3) {
      return this.crossOrigin = t3, this;
    }
    setWithCredentials(t3) {
      return this.withCredentials = t3, this;
    }
    setPath(t3) {
      return this.path = t3, this;
    }
    setResourcePath(t3) {
      return this.resourcePath = t3, this;
    }
    setRequestHeader(t3) {
      return this.requestHeader = t3, this;
    }
  };
  Wd.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var tp = class extends Lr {
    constructor(t3, e2 = 1) {
      super(), this.isLight = true, this.type = "Light", this.color = new Kr(t3), this.intensity = e2;
    }
    dispose() {
    }
    copy(t3, e2) {
      return super.copy(t3, e2), this.color.copy(t3.color), this.intensity = t3.intensity, this;
    }
    toJSON(t3) {
      const e2 = super.toJSON(t3);
      return e2.object.color = this.color.getHex(), e2.object.intensity = this.intensity, void 0 !== this.groundColor && (e2.object.groundColor = this.groundColor.getHex()), void 0 !== this.distance && (e2.object.distance = this.distance), void 0 !== this.angle && (e2.object.angle = this.angle), void 0 !== this.decay && (e2.object.decay = this.decay), void 0 !== this.penumbra && (e2.object.penumbra = this.penumbra), void 0 !== this.shadow && (e2.object.shadow = this.shadow.toJSON()), void 0 !== this.target && (e2.object.target = this.target.uuid), e2;
    }
  };
  var ep = class extends tp {
    constructor(t3, e2, n2) {
      super(t3, n2), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Lr.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Kr(e2);
    }
    copy(t3, e2) {
      return super.copy(t3, e2), this.groundColor.copy(t3.groundColor), this;
    }
  };
  var np = new sr();
  var ip = new Ci();
  var rp = new Ci();
  var sp = class {
    constructor(t3) {
      this.camera = t3, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Jn(512, 512), this.map = null, this.mapPass = null, this.matrix = new sr(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new oa(), this._frameExtents = new Jn(1, 1), this._viewportCount = 1, this._viewports = [new Mi(0, 0, 1, 1)];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(t3) {
      const e2 = this.camera, n2 = this.matrix;
      ip.setFromMatrixPosition(t3.matrixWorld), e2.position.copy(ip), rp.setFromMatrixPosition(t3.target.matrixWorld), e2.lookAt(rp), e2.updateMatrixWorld(), np.multiplyMatrices(e2.projectionMatrix, e2.matrixWorldInverse), this._frustum.setFromProjectionMatrix(np), n2.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), n2.multiply(np);
    }
    getViewport(t3) {
      return this._viewports[t3];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(t3) {
      return this.camera = t3.camera.clone(), this.intensity = t3.intensity, this.bias = t3.bias, this.radius = t3.radius, this.mapSize.copy(t3.mapSize), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      const t3 = {};
      return 1 !== this.intensity && (t3.intensity = this.intensity), 0 !== this.bias && (t3.bias = this.bias), 0 !== this.normalBias && (t3.normalBias = this.normalBias), 1 !== this.radius && (t3.radius = this.radius), 512 === this.mapSize.x && 512 === this.mapSize.y || (t3.mapSize = this.mapSize.toArray()), t3.camera = this.camera.toJSON(false).object, delete t3.camera.matrix, t3;
    }
  };
  var lp = new sr();
  var cp = new Ci();
  var hp = new Ci();
  var pp = class extends sp {
    constructor() {
      super(new ba(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
    }
  };
  var mp = class extends tp {
    constructor(t3, e2) {
      super(t3, e2), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Lr.DEFAULT_UP), this.updateMatrix(), this.target = new Lr(), this.shadow = new pp();
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t3) {
      return super.copy(t3), this.target = t3.target.clone(), this.shadow = t3.shadow.clone(), this;
    }
  };
  var Pp = new sr();
  var Lp = new sr();
  var Up = new sr();
  var Fp = new Ci();
  var Bp = new Ri();
  var zp = new Ci();
  var kp = new Ci();
  var Gp = new Ci();
  var Wp = new Ri();
  var Xp = new Ci();
  var jp = new Ci();
  var Jp = "\\[\\]\\.:\\/";
  var Kp = new RegExp("[" + Jp + "]", "g");
  var $p = "[^" + Jp + "]";
  var Qp = "[^" + Jp.replace("\\.", "") + "]";
  var tm = new RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", $p) + /(WCOD+)?/.source.replace("WCOD", Qp) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", $p) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", $p) + "$");
  var em = ["material", "materials", "bones", "map"];
  var nm = class _nm {
    constructor(t3, e2, n2) {
      this.path = e2, this.parsedPath = n2 || _nm.parseTrackName(e2), this.node = _nm.findNode(t3, this.parsedPath.nodeName), this.rootNode = t3, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(t3, e2, n2) {
      return t3 && t3.isAnimationObjectGroup ? new _nm.Composite(t3, e2, n2) : new _nm(t3, e2, n2);
    }
    static sanitizeNodeName(t3) {
      return t3.replace(/\s/g, "_").replace(Kp, "");
    }
    static parseTrackName(t3) {
      const e2 = tm.exec(t3);
      if (null === e2) throw new Error("PropertyBinding: Cannot parse trackName: " + t3);
      const n2 = { nodeName: e2[2], objectName: e2[3], objectIndex: e2[4], propertyName: e2[5], propertyIndex: e2[6] }, i2 = n2.nodeName && n2.nodeName.lastIndexOf(".");
      if (void 0 !== i2 && -1 !== i2) {
        const t4 = n2.nodeName.substring(i2 + 1);
        -1 !== em.indexOf(t4) && (n2.nodeName = n2.nodeName.substring(0, i2), n2.objectName = t4);
      }
      if (null === n2.propertyName || 0 === n2.propertyName.length) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t3);
      return n2;
    }
    static findNode(t3, e2) {
      if (void 0 === e2 || "" === e2 || "." === e2 || -1 === e2 || e2 === t3.name || e2 === t3.uuid) return t3;
      if (t3.skeleton) {
        const n2 = t3.skeleton.getBoneByName(e2);
        if (void 0 !== n2) return n2;
      }
      if (t3.children) {
        const n2 = function(t4) {
          for (let i3 = 0; i3 < t4.length; i3++) {
            const r2 = t4[i3];
            if (r2.name === e2 || r2.uuid === e2) return r2;
            const s2 = n2(r2.children);
            if (s2) return s2;
          }
          return null;
        }, i2 = n2(t3.children);
        if (i2) return i2;
      }
      return null;
    }
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    _getValue_direct(t3, e2) {
      t3[e2] = this.targetObject[this.propertyName];
    }
    _getValue_array(t3, e2) {
      const n2 = this.resolvedProperty;
      for (let i2 = 0, r2 = n2.length; i2 !== r2; ++i2) t3[e2++] = n2[i2];
    }
    _getValue_arrayElement(t3, e2) {
      t3[e2] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t3, e2) {
      this.resolvedProperty.toArray(t3, e2);
    }
    _setValue_direct(t3, e2) {
      this.targetObject[this.propertyName] = t3[e2];
    }
    _setValue_direct_setNeedsUpdate(t3, e2) {
      this.targetObject[this.propertyName] = t3[e2], this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t3, e2) {
      this.targetObject[this.propertyName] = t3[e2], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_array(t3, e2) {
      const n2 = this.resolvedProperty;
      for (let i2 = 0, r2 = n2.length; i2 !== r2; ++i2) n2[i2] = t3[e2++];
    }
    _setValue_array_setNeedsUpdate(t3, e2) {
      const n2 = this.resolvedProperty;
      for (let i2 = 0, r2 = n2.length; i2 !== r2; ++i2) n2[i2] = t3[e2++];
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t3, e2) {
      const n2 = this.resolvedProperty;
      for (let i2 = 0, r2 = n2.length; i2 !== r2; ++i2) n2[i2] = t3[e2++];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_arrayElement(t3, e2) {
      this.resolvedProperty[this.propertyIndex] = t3[e2];
    }
    _setValue_arrayElement_setNeedsUpdate(t3, e2) {
      this.resolvedProperty[this.propertyIndex] = t3[e2], this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t3, e2) {
      this.resolvedProperty[this.propertyIndex] = t3[e2], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _setValue_fromArray(t3, e2) {
      this.resolvedProperty.fromArray(t3, e2);
    }
    _setValue_fromArray_setNeedsUpdate(t3, e2) {
      this.resolvedProperty.fromArray(t3, e2), this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t3, e2) {
      this.resolvedProperty.fromArray(t3, e2), this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(t3, e2) {
      this.bind(), this.getValue(t3, e2);
    }
    _setValue_unbound(t3, e2) {
      this.bind(), this.setValue(t3, e2);
    }
    bind() {
      let t3 = this.node;
      const e2 = this.parsedPath, n2 = e2.objectName, i2 = e2.propertyName;
      let r2 = e2.propertyIndex;
      if (t3 || (t3 = _nm.findNode(this.rootNode, e2.nodeName), this.node = t3), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t3) return void console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      if (n2) {
        let i3 = e2.objectIndex;
        switch (n2) {
          case "materials":
            if (!t3.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            if (!t3.material.materials) return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            t3 = t3.material.materials;
            break;
          case "bones":
            if (!t3.skeleton) return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            t3 = t3.skeleton.bones;
            for (let e3 = 0; e3 < t3.length; e3++) if (t3[e3].name === i3) {
              i3 = e3;
              break;
            }
            break;
          case "map":
            if ("map" in t3) {
              t3 = t3.map;
              break;
            }
            if (!t3.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            if (!t3.material.map) return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            t3 = t3.material.map;
            break;
          default:
            if (void 0 === t3[n2]) return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            t3 = t3[n2];
        }
        if (void 0 !== i3) {
          if (void 0 === t3[i3]) return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t3);
          t3 = t3[i3];
        }
      }
      const s2 = t3[i2];
      if (void 0 === s2) {
        const n3 = e2.nodeName;
        return void console.error("THREE.PropertyBinding: Trying to update property for track: " + n3 + "." + i2 + " but it wasn't found.", t3);
      }
      let a2 = this.Versioning.None;
      this.targetObject = t3, void 0 !== t3.needsUpdate ? a2 = this.Versioning.NeedsUpdate : void 0 !== t3.matrixWorldNeedsUpdate && (a2 = this.Versioning.MatrixWorldNeedsUpdate);
      let o2 = this.BindingType.Direct;
      if (void 0 !== r2) {
        if ("morphTargetInfluences" === i2) {
          if (!t3.geometry) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          if (!t3.geometry.morphAttributes) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          void 0 !== t3.morphTargetDictionary[r2] && (r2 = t3.morphTargetDictionary[r2]);
        }
        o2 = this.BindingType.ArrayElement, this.resolvedProperty = s2, this.propertyIndex = r2;
      } else void 0 !== s2.fromArray && void 0 !== s2.toArray ? (o2 = this.BindingType.HasFromToArray, this.resolvedProperty = s2) : Array.isArray(s2) ? (o2 = this.BindingType.EntireArray, this.resolvedProperty = s2) : this.propertyName = i2;
      this.getValue = this.GetterByBindingType[o2], this.setValue = this.SetterByBindingTypeAndVersioning[o2][a2];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
  nm.Composite = class {
    constructor(t3, e2, n2) {
      const i2 = n2 || nm.parseTrackName(e2);
      this._targetGroup = t3, this._bindings = t3.subscribe_(e2, i2);
    }
    getValue(t3, e2) {
      this.bind();
      const n2 = this._targetGroup.nCachedObjects_, i2 = this._bindings[n2];
      void 0 !== i2 && i2.getValue(t3, e2);
    }
    setValue(t3, e2) {
      const n2 = this._bindings;
      for (let i2 = this._targetGroup.nCachedObjects_, r2 = n2.length; i2 !== r2; ++i2) n2[i2].setValue(t3, e2);
    }
    bind() {
      const t3 = this._bindings;
      for (let e2 = this._targetGroup.nCachedObjects_, n2 = t3.length; e2 !== n2; ++e2) t3[e2].bind();
    }
    unbind() {
      const t3 = this._bindings;
      for (let e2 = this._targetGroup.nCachedObjects_, n2 = t3.length; e2 !== n2; ++e2) t3[e2].unbind();
    }
  }, nm.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }, nm.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }, nm.prototype.GetterByBindingType = [nm.prototype._getValue_direct, nm.prototype._getValue_array, nm.prototype._getValue_arrayElement, nm.prototype._getValue_toArray], nm.prototype.SetterByBindingTypeAndVersioning = [[nm.prototype._setValue_direct, nm.prototype._setValue_direct_setNeedsUpdate, nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [nm.prototype._setValue_array, nm.prototype._setValue_array_setNeedsUpdate, nm.prototype._setValue_array_setMatrixWorldNeedsUpdate], [nm.prototype._setValue_arrayElement, nm.prototype._setValue_arrayElement_setNeedsUpdate, nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [nm.prototype._setValue_fromArray, nm.prototype._setValue_fromArray_setNeedsUpdate, nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
  var sm = new Float32Array(1);
  var dm = new sr();
  var xm = new Jn();
  var Mm = new Ci();
  var Sm = new Ci();
  var Tm = new Ci();
  var Em = new Ci();
  var Am = new sr();
  var Rm = new sr();
  var Lm = new Ci();
  var Um = new Kr();
  var Dm = new Kr();
  var Bm = new Ci();
  var zm = new Ci();
  var km = new Ci();
  var Hm = new Ci();
  var Gm = new js();
  var jm = new Li();
  var Jm = new Ci();
  "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: t } })), "undefined" != typeof window && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = t);

  // vendor/RoundedBoxGeometry.js
  var _tempNormal = new Ci();
  function getUv(faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength) {
    const totArcLength = 2 * Math.PI * radius / 4;
    const centerLength = Math.max(sideLength - 2 * radius, 0);
    const halfArc = Math.PI / 4;
    _tempNormal.copy(normal);
    _tempNormal[projectionAxis] = 0;
    _tempNormal.normalize();
    const arcUvRatio = 0.5 * totArcLength / (totArcLength + centerLength);
    const arcAngleRatio = 1 - _tempNormal.angleTo(faceDirVector) / halfArc;
    if (Math.sign(_tempNormal[uvAxis]) === 1) {
      return arcAngleRatio * arcUvRatio;
    } else {
      const lenUv = centerLength / (totArcLength + centerLength);
      return lenUv + arcUvRatio + arcUvRatio * (1 - arcAngleRatio);
    }
  }
  var RoundedBoxGeometry = class extends ks {
    constructor(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1) {
      segments = segments * 2 + 1;
      radius = Math.min(width / 2, height / 2, depth / 2, radius);
      super(1, 1, 1, segments, segments, segments);
      if (segments === 1) return;
      const geometry2 = this.toNonIndexed();
      this.index = null;
      this.attributes.position = geometry2.attributes.position;
      this.attributes.normal = geometry2.attributes.normal;
      this.attributes.uv = geometry2.attributes.uv;
      const position = new Ci();
      const normal = new Ci();
      const box2 = new Ci(width, height, depth).divideScalar(2).subScalar(radius);
      const positions = this.attributes.position.array;
      const normals = this.attributes.normal.array;
      const uvs = this.attributes.uv.array;
      const faceTris = positions.length / 6;
      const faceDirVector = new Ci();
      const halfSegmentSize = 0.5 / segments;
      for (let i2 = 0, j3 = 0; i2 < positions.length; i2 += 3, j3 += 2) {
        position.fromArray(positions, i2);
        normal.copy(position);
        normal.x -= Math.sign(normal.x) * halfSegmentSize;
        normal.y -= Math.sign(normal.y) * halfSegmentSize;
        normal.z -= Math.sign(normal.z) * halfSegmentSize;
        normal.normalize();
        positions[i2 + 0] = box2.x * Math.sign(position.x) + normal.x * radius;
        positions[i2 + 1] = box2.y * Math.sign(position.y) + normal.y * radius;
        positions[i2 + 2] = box2.z * Math.sign(position.z) + normal.z * radius;
        normals[i2 + 0] = normal.x;
        normals[i2 + 1] = normal.y;
        normals[i2 + 2] = normal.z;
        const side = Math.floor(i2 / faceTris);
        switch (side) {
          case 0:
            faceDirVector.set(1, 0, 0);
            uvs[j3 + 0] = getUv(faceDirVector, normal, "z", "y", radius, depth);
            uvs[j3 + 1] = 1 - getUv(faceDirVector, normal, "y", "z", radius, height);
            break;
          case 1:
            faceDirVector.set(-1, 0, 0);
            uvs[j3 + 0] = 1 - getUv(faceDirVector, normal, "z", "y", radius, depth);
            uvs[j3 + 1] = 1 - getUv(faceDirVector, normal, "y", "z", radius, height);
            break;
          case 2:
            faceDirVector.set(0, 1, 0);
            uvs[j3 + 0] = 1 - getUv(faceDirVector, normal, "x", "z", radius, width);
            uvs[j3 + 1] = getUv(faceDirVector, normal, "z", "x", radius, depth);
            break;
          case 3:
            faceDirVector.set(0, -1, 0);
            uvs[j3 + 0] = 1 - getUv(faceDirVector, normal, "x", "z", radius, width);
            uvs[j3 + 1] = 1 - getUv(faceDirVector, normal, "z", "x", radius, depth);
            break;
          case 4:
            faceDirVector.set(0, 0, 1);
            uvs[j3 + 0] = 1 - getUv(faceDirVector, normal, "x", "y", radius, width);
            uvs[j3 + 1] = 1 - getUv(faceDirVector, normal, "y", "x", radius, height);
            break;
          case 5:
            faceDirVector.set(0, 0, -1);
            uvs[j3 + 0] = getUv(faceDirVector, normal, "x", "y", radius, width);
            uvs[j3 + 1] = 1 - getUv(faceDirVector, normal, "y", "x", radius, height);
            break;
        }
      }
    }
  };

  // src/gfx.js
  var COL = { pink: "#ff3f7f", sky: "#2fb4ff", lemon: "#ffc91f", mint: "#1fd18a", red: "#ff2f3f", blue: "#2f62ff", grape: "#a04bff", pearl: "#fff3ea" };
  var KO = { pink: "\uBD84\uD64D", sky: "\uD558\uB298", lemon: "\uB178\uB791", mint: "\uCD08\uB85D", red: "\uBE68\uAC15", blue: "\uD30C\uB791", grape: "\uBCF4\uB77C", pearl: "\uD558\uC591" };
  function makeEnv(renderer) {
    const s2 = new rc();
    s2.background = new Kr("#1c2b2c");
    const lamp = (x2, y3, z3, w3, h2, c2, k3) => {
      const m2 = new Bs(new ha(w3, h2), new es({ color: new Kr(c2).multiplyScalar(k3), side: p }));
      m2.position.set(x2, y3, z3);
      m2.lookAt(0, 0, 0);
      s2.add(m2);
    };
    lamp(0, 9, 2, 10, 5, "#fff6e6", 9);
    lamp(-9, 2, 4, 4, 8, "#ffd9e6", 5);
    lamp(9, 3, 4, 4, 8, "#d6f1ff", 5);
    lamp(0, -8, 3, 10, 4, "#ffb870", 1.4);
    lamp(0, 1, 11, 5, 2.5, "#ffffff", 4);
    for (let i2 = 0; i2 < 26; i2++) {
      const a2 = i2 * 2.4, y3 = -5 + i2 * 3.7 % 12;
      lamp(Math.cos(a2) * 9, y3, Math.sin(a2) * 9, 0.7, 0.7, i2 % 3 ? "#ffffff" : "#ffe2a8", 26);
    }
    const g3 = new Na(renderer), t3 = g3.fromScene(s2, 8e-3).texture;
    g3.dispose();
    return t3;
  }
  var clay = (c2, o2 = {}) => new md({ color: c2, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.3, ...o2 });
  var gold = () => new pd({ color: "#ffc44a", metalness: 1, roughness: 0.2, envMapIntensity: 1.25 });
  var gemMat = (k3) => k3 === "pearl" ? new md({ color: "#fff4ec", roughness: 0.18, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, sheen: 1, sheenColor: new Kr("#ffc6dc"), envMapIntensity: 0.8 }) : new md({ color: COL[k3], roughness: 0.03, metalness: 0.35, flatShading: true, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.1, emissive: COL[k3], emissiveIntensity: 0.34, iridescence: 0.25, iridescenceIOR: 1.8 });
  var mesh = (g3, m2, x2 = 0, y3 = 0, z3 = 0) => {
    const o2 = new Bs(g3, m2);
    o2.position.set(x2, y3, z3);
    return o2;
  };
  var add = (g3, ...c2) => {
    c2.forEach((x2) => g3.add(x2));
    return g3;
  };
  var box = (w3, h2, d2, r2, m2, x2, y3, z3) => mesh(new RoundedBoxGeometry(w3, h2, d2, 5, r2), m2, x2, y3, z3);
  var ball = (r2, m2, x2, y3, z3, sx = 1, sy = 1, sz = 1) => {
    const o2 = mesh(new id(r2, 32, 24), m2, x2, y3, z3);
    o2.scale.set(sx, sy, sz);
    return o2;
  };
  var cap = (r2, l, m2, x2, y3, z3, rz = 0, rx = 0) => {
    const o2 = mesh(new uu(r2, l, 6, 18), m2, x2, y3, z3);
    o2.rotation.set(rx, 0, rz);
    return o2;
  };
  var brilliant = (r2, n2 = 9) => {
    const g3 = new hu([[0, 0.42], [0.56, 0.42], [0.8, 0.26], [1, 0.04], [1, -0.04], [0.55, -0.45], [0, -0.85]].map((p3) => new Jn(p3[0] * r2, p3[1] * r2)).reverse(), n2);
    g3.rotateX(Math.PI / 2);
    const q3 = g3.toNonIndexed();
    q3.computeVertexNormals();
    return q3;
  };
  function outline(kind) {
    const s2 = new Su();
    if (kind === "heart") {
      s2.moveTo(0, -0.95);
      s2.bezierCurveTo(-0.5, -0.5, -1.05, -0.1, -1, 0.42);
      s2.bezierCurveTo(-0.95, 0.95, -0.25, 1, 0, 0.5);
      s2.bezierCurveTo(0.25, 1, 0.95, 0.95, 1, 0.42);
      s2.bezierCurveTo(1.05, -0.1, 0.5, -0.5, 0, -0.95);
    } else if (kind === "star") for (let i2 = 0; i2 < 10; i2++) {
      const a2 = Math.PI / 2 + i2 * Math.PI / 5, r2 = i2 % 2 ? 0.5 : 1.08;
      s2[i2 ? "lineTo" : "moveTo"](Math.cos(a2) * r2, Math.sin(a2) * r2);
    }
    else if (kind === "drop") {
      s2.moveTo(0, 1.1);
      s2.bezierCurveTo(0.25, 0.5, 0.78, 0.2, 0.78, -0.28);
      s2.bezierCurveTo(0.78, -1.1, -0.78, -1.1, -0.78, -0.28);
      s2.bezierCurveTo(-0.78, 0.2, -0.25, 0.5, 0, 1.1);
    }
    return s2;
  }
  var cutGem = (kind, r2) => {
    const g3 = new Ku(outline(kind), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelOffset: -0.3, bevelSegments: 2, curveSegments: 5 });
    g3.translate(0, 0, -0.08);
    g3.scale(r2, r2, r2);
    return g3;
  };
  var cache = {};
  var geo = (k3, f) => cache[k3] ||= f();
  function jewel(kind, color, r2 = 0.6) {
    const g3 = new jl();
    let m2;
    if (kind === "bead") {
      m2 = mesh(color === "pearl" ? geo("pearl" + r2, () => new sd(r2 * 0.55, r2 * 0.45, 22, 36)) : geo("bead" + r2, () => new sd(r2 * 0.55, r2 * 0.47, 6, 9)), gemMat(color));
      const q3 = new jl();
      m2.rotation.y = Math.PI / 2;
      m2.scale.z = 1.75;
      q3.add(m2);
      g3.add(q3);
      g3.userData.spin = q3;
    } else if (kind === "round") g3.add(m2 = mesh(geo("rb" + r2, () => brilliant(r2)), gemMat(color)));
    else g3.add(m2 = mesh(geo(kind + r2, () => cutGem(kind, r2)), gemMat(color)));
    if (kind === "heart" || kind === "star" || kind === "drop") {
      const t3 = mesh(new sd(r2 * 0.2, r2 * 0.06, 10, 24), gold(), 0, r2 * (kind === "heart" ? 0.85 : 1.22), 0);
      g3.add(t3);
      g3.userData.ring = t3;
    }
    Object.assign(g3.userData, { kind, color, r: r2, gem: m2 });
    return g3;
  }
  function necklace() {
    const g3 = new jl(), W4 = 2.35, strMat = new pd({ color: "#ffe6b0", roughness: 0.6, metalness: 0.3 });
    const str = mesh(new Es(), strMat);
    g3.add(str);
    const posts = [-1, 1].map((s2) => {
      const p3 = new jl();
      add(p3, ball(0.17, gold(), 0, 0, 0), mesh(new sd(0.2, 0.05, 10, 24), gold(), 0, 0.3, 0));
      p3.position.x = s2 * W4;
      g3.add(p3);
      return p3;
    });
    const o2 = {
      g: g3,
      W: W4,
      sag: 0.7,
      vs: 0,
      load: 0,
      slots: [],
      posts,
      at(t3) {
        const x2 = (t3 * 2 - 1) * W4;
        return new Ci(x2, -this.sag * (1 - (x2 / W4) ** 2), 0);
      },
      tan(t3) {
        return Math.atan(2 * this.sag * (t3 * 2 - 1) / W4);
      },
      bump(v2 = 1.6) {
        this.vs += v2;
      },
      update(dt3) {
        const goal2 = 0.62 + this.load * 0.1;
        for (let n2 = Math.ceil(dt3 / 0.02), h2 = dt3 / n2, i2 = 0; i2 < n2; i2++) {
          this.vs += ((goal2 - this.sag) * 70 - this.vs * 5) * h2;
          this.sag += this.vs * h2;
        }
        const c2 = new Jh([...Array(13)].map((_2, i2) => this.at(i2 / 12)));
        str.geometry.dispose();
        str.geometry = new od(c2, 36, 0.035, 6);
        for (const s2 of this.slots) {
          const p3 = this.at(s2.t);
          s2.ghost.position.copy(p3);
          s2.ghost.rotation.z = this.tan(s2.t);
          if (s2.pendant) s2.ghost.position.y -= s2.r * 1.25;
        }
      }
    };
    return o2;
  }
  function crown(big = 3) {
    const g3 = new jl(), in_ = new jl(), m2 = gold();
    g3.add(in_);
    in_.rotation.x = 0.2;
    const R4 = 1.62;
    const band = mesh(new pu(R4, R4 * 0.94, 0.74, 64, 1, true), m2);
    band.material.side = p;
    in_.add(band);
    for (const y3 of [-0.37, 0.37]) {
      const t3 = mesh(new sd(y3 < 0 ? R4 * 0.945 : R4, 0.07, 12, 72), m2, 0, y3, 0);
      t3.rotation.x = Math.PI / 2;
      in_.add(t3);
    }
    const velvet = ball(R4 * 0.93, clay("#b3263f", { roughness: 0.95, clearcoat: 0, sheen: 1, sheenColor: new Kr("#ff8f9e") }), 0, 0.22, 0, 1, 0.42, 1);
    in_.add(velvet);
    for (let i2 = 0; i2 < 9; i2++) {
      const a2 = i2 / 9 * Math.PI * 2, k3 = i2 % 9 === 0 ? 1.25 : 1;
      const p3 = new jl();
      const c2 = mesh(new mu(0.42, 1.05 * k3, 4), m2, 0, 0.84 + (k3 - 1) * 0.5, 0);
      c2.scale.z = 0.22;
      add(p3, c2, ball(0.14 * k3, m2, 0, k3 > 1 ? 1.66 : 1.42, 0));
      p3.position.set(Math.sin(a2) * R4, 0, Math.cos(a2) * R4);
      p3.rotation.y = a2;
      in_.add(p3);
    }
    const slots2 = (big === 3 ? [0, -0.72, 0.72] : [0, -0.72, 0.72, -1.3, 1.3]).map((a2) => {
      const s2 = new jl();
      s2.position.set(Math.sin(a2) * (R4 + 0.1), 0, Math.cos(a2) * (R4 + 0.1));
      s2.rotation.y = a2;
      const ring = mesh(new sd(0.47, 0.08, 12, 40), m2);
      const hole = mesh(new du(0.46, 32), new pd({ color: "#5a3410", roughness: 0.9 }), 0, 0, -0.03);
      add(s2, ring, hole);
      in_.add(s2);
      return { o: s2, r: 0.47, full: null };
    });
    return { g: g3, in_, slots: slots2, band };
  }
  function eyes(r2, gap, y3, z3, dark = "#2a1712") {
    const g3 = new jl(), list = [-1, 1].map((s2) => {
      const e2 = new jl();
      const w3 = ball(r2, clay("#ffffff", { roughness: 0.2 }), 0, 0, 0, 1, 1.12, 0.55), p3 = ball(r2 * 0.58, clay(dark, { roughness: 0.1, clearcoat: 1 }), 0, 0, r2 * 0.38, 1, 1.1, 0.5), h2 = ball(r2 * 0.18, new es({ color: "#fff" }), r2 * 0.2, r2 * 0.25, r2 * 0.66);
      const pp2 = add(new jl(), p3, h2);
      add(e2, w3, pp2);
      e2.userData.pupil = pp2;
      e2.position.set(s2 * gap, y3, z3);
      g3.add(e2);
      return e2;
    });
    g3.userData = { list, look(x2, yy) {
      list.forEach((e2) => e2.userData.pupil.position.set(x2 * r2 * 0.3, yy * r2 * 0.3, 0));
    }, blink(k3) {
      list.forEach((e2) => e2.scale.y = k3);
    } };
    return g3;
  }
  var smile = (r2, c2, x2, y3, z3, arc = Math.PI * 0.8) => {
    const m2 = mesh(new sd(r2, r2 * 0.17, 10, 28, arc), clay(c2, { roughness: 0.3 }), x2, y3, z3);
    m2.rotation.z = -Math.PI / 2 - arc / 2;
    const g3 = add(new jl(), m2);
    g3.userData.flip = (s2) => {
      m2.rotation.z = s2 ? Math.PI / 2 - arc / 2 : -Math.PI / 2 - arc / 2;
      m2.position.y = s2 ? y3 - r2 * 0.9 : y3;
    };
    return g3;
  };
  function goblin() {
    const g3 = new jl(), b2 = new jl();
    g3.add(b2);
    const skin = clay("#7fa6e8"), dk = clay("#31405f", { roughness: 0.8 }), vest = clay("#ff7a4d"), cream = clay("#fff0cf");
    add(b2, ball(1.25, skin, 0, 1.5, 0, 1, 1.06, 0.86), ball(1.28, vest, 0, 1.08, -0.02, 1, 0.74, 0.9), ball(0.8, cream, 0, 0.95, 0.52, 0.78, 0.72, 0.8));
    const patch = box(0.42, 0.42, 0.1, 0.05, clay("#ffd25a"), -0.78, 1.18, 0.84);
    patch.rotation.set(0, -0.65, 0.2);
    b2.add(patch);
    add(b2, ball(1.14, dk, 0, 2.02, -0.16, 1.04, 0.74, 0.84));
    for (let i2 = -3; i2 <= 3; i2++) {
      const t3 = mesh(new mu(0.2, 0.46, 10), dk, i2 * 0.27, 2.28 - Math.abs(i2) * 0.09, 0.76 - Math.abs(i2) * 0.06);
      t3.rotation.set(0.35, 0, Math.PI - i2 * 0.12);
      b2.add(t3);
    }
    add(b2, ball(0.34, dk, 0, 3, -0.1, 1, 1.15, 1), mesh(new sd(0.24, 0.08, 10, 24), vest, 0, 2.74, -0.1));
    b2.children.at(-1).rotation.x = Math.PI / 2;
    const ey = eyes(0.27, 0.42, 1.78, 0.98);
    b2.add(ey);
    const brows = [-1, 1].map((s2) => {
      const c2 = cap(0.07, 0.34, dk, s2 * 0.44, 2.14, 1.06, s2 * -0.35 + Math.PI / 2);
      b2.add(c2);
      return c2;
    });
    add(b2, ball(0.2, clay("#6b8fd4"), 0, 1.5, 1.1, 1.1, 0.85, 0.9), ball(0.17, clay("#ff9eb0"), -0.74, 1.42, 0.82), ball(0.17, clay("#ff9eb0"), 0.74, 1.42, 0.82));
    [-1, 1].forEach((s2) => b2.add(ball(0.28, skin, s2 * 1.2, 1.65, -0.05, 0.6, 1, 0.6)));
    const mouth = smile(0.3, "#5a2436", 0, 1.28, 1.05);
    b2.add(mouth);
    const tooth = box(0.14, 0.17, 0.1, 0.03, clay("#fff"), 0.14, 1.05, 1.12);
    b2.add(tooth);
    const arm = (s2) => {
      const a2 = new jl();
      add(a2, cap(0.2, 0.55, vest, 0, -0.34, 0), ball(0.27, skin, 0, -0.82, 0));
      a2.position.set(s2 * 1.1, 1.3, 0.15);
      a2.rotation.z = s2 * 0.5;
      b2.add(a2);
      return a2;
    };
    const L3 = arm(-1), R4 = arm(1);
    const club = new jl(), wood = clay("#9a5a2c", { roughness: 0.7 });
    const cl2 = mesh(new hu([[0, -1], [0.13, -1], [0.13, -0.3], [0.3, 0.5], [0.36, 1.1], [0.24, 1.4], [0, 1.45]].map((p3) => new Jn(...p3)), 24), wood);
    club.add(cl2);
    for (let i2 = 0; i2 < 14; i2++) {
      const a2 = i2 * 2.4, y3 = 0.25 + i2 % 5 * 0.24;
      club.add(ball(0.07, clay("#ffcf6b"), Math.cos(a2) * (0.24 + y3 * 0.1), y3, Math.sin(a2) * (0.24 + y3 * 0.1)));
    }
    club.position.set(0, -0.8, 0.25);
    club.rotation.x = 0.5;
    R4.add(club);
    const legs = [-1, 1].map((s2) => {
      const l = add(new jl(), cap(0.25, 0.25, cream, 0, -0.1, 0), ball(0.3, clay("#6a3f2a"), 0, -0.42, 0.12, 1, 0.62, 1.35));
      l.position.set(s2 * 0.52, 0.42, 0);
      b2.add(l);
      return l;
    });
    return { g: g3, b: b2, ey: ey.userData, L: L3, R: R4, club, legs, sad(k3) {
      mouth.userData.flip(k3);
      tooth.visible = !k3;
      brows.forEach((c2, i2) => c2.rotation.z = Math.PI / 2 + (i2 ? 1 : -1) * (k3 ? 0.45 : -0.35));
    } };
  }
  function officer() {
    const g3 = new jl(), b2 = new jl();
    g3.add(b2);
    const navy = clay("#24407e"), skin = clay("#ffd2ae"), brass = gold();
    add(b2, ball(0.86, navy, 0, 0.95, 0, 1, 1.1, 0.78), ball(0.84, skin, 0, 2.28, 0, 1, 0.95, 0.9), box(1.72, 0.2, 1.34, 0.09, clay("#101b38"), 0, 0.72, 0), box(0.34, 0.26, 0.1, 0.04, brass, 0, 0.72, 0.7));
    const hair = ball(0.87, clay("#4a2c20", { roughness: 0.8 }), 0, 2.38, -0.12, 1.02, 0.9, 0.88);
    b2.add(hair);
    const hat = new jl();
    const top = mesh(new pu(1.02, 0.82, 0.42, 40), navy, 0, 0.24, 0), bandm = mesh(new pu(0.84, 0.84, 0.22, 40), clay("#101b38"), 0, 0, 0), vis = mesh(new pu(0.74, 0.74, 0.07, 40, 1, false, -Math.PI / 2, Math.PI), clay("#101b38", { clearcoat: 1, roughness: 0.2 }), 0, -0.1, 0.42);
    vis.rotation.x = 0.2;
    const st2 = mesh(cutGem("star", 0.19), brass, 0, 0.22, 0.97);
    add(hat, top, bandm, vis, st2);
    hat.position.set(0, 2.9, 0.02);
    hat.rotation.x = -0.1;
    b2.add(hat);
    const ey = eyes(0.15, 0.31, 2.3, 0.7);
    add(b2, ey, ball(0.11, clay("#f5b58c"), 0, 2.12, 0.78), ball(0.13, clay("#ff9d94"), -0.5, 2.08, 0.6), ball(0.13, clay("#ff9d94"), 0.5, 2.08, 0.6), smile(0.2, "#8a3a34", 0, 2.03, 0.71), mesh(cutGem("star", 0.17), brass, -0.38, 1.3, 0.68));
    const arm = (s2) => {
      const a2 = new jl();
      add(a2, cap(0.18, 0.5, navy, 0, -0.3, 0), ball(0.22, skin, 0, -0.72, 0));
      a2.position.set(s2 * 0.8, 1.42, 0.05);
      a2.rotation.z = s2 * 0.35;
      b2.add(a2);
      return a2;
    };
    const L3 = arm(-1), R4 = arm(1);
    [-1, 1].forEach((s2) => add(b2, cap(0.23, 0.2, clay("#1a2c5c"), s2 * 0.36, 0.1, 0), ball(0.26, clay("#101b38"), s2 * 0.36, -0.16, 0.12, 1, 0.6, 1.35)));
    return { g: g3, b: b2, L: L3, R: R4, ey: ey.userData };
  }
  function police() {
    const g3 = new jl(), b2 = new jl();
    g3.add(b2);
    const wh2 = clay("#ffffff", { clearcoat: 1, roughness: 0.25 }), bl2 = clay("#2b63d9", { clearcoat: 1, roughness: 0.25 }), dark = clay("#26303a");
    add(b2, box(5.4, 1.15, 2.2, 0.45, wh2, 0, 0.95, 0), box(5.5, 0.34, 2.26, 0.16, bl2, 0, 0.9, 0), box(2.7, 0.3, 1.7, 0.12, dark, -0.35, 1.5, 0), box(0.32, 0.9, 1.7, 0.14, clay("#f0a15c"), -1.9, 1.75, 0), box(0.32, 0.8, 1.7, 0.14, clay("#f0a15c"), -0.35, 1.7, 0));
    const ws3 = box(0.12, 0.95, 1.8, 0.05, new md({ color: "#bfeaff", transparent: true, opacity: 0.45, roughness: 0.05 }), 1.2, 1.85, 0);
    ws3.rotation.z = 0.35;
    b2.add(ws3);
    const lights = [["#ff4d5a", -0.3], ["#3d8bff", 0.3]].map(([c2, z3]) => {
      const m2 = ball(0.24, new pd({ color: c2, emissive: c2, emissiveIntensity: 0.6, roughness: 0.2 }), 2.1, 1.66, z3 + 0.35);
      b2.add(m2);
      return m2;
    });
    add(b2, ball(0.25, new pd({ color: "#fff4c2", emissive: "#ffe28a", emissiveIntensity: 1 }), 2.6, 1.05, 0.8, 0.5, 1, 1));
    const star = mesh(cutGem("star", 0.36), gold(), 0.5, 0.95, 1.1);
    b2.add(star);
    const wheels = [-1.65, 1.65].map((x2) => {
      const w3 = add(new jl(), mesh(new pu(0.58, 0.58, 0.4, 32), dark), mesh(new pu(0.3, 0.3, 0.44, 20), clay("#dfe6ec")));
      w3.children.forEach((c2) => c2.rotation.x = Math.PI / 2);
      w3.children.push();
      for (let i2 = 0; i2 < 4; i2++) {
        const n2 = box(0.1, 0.42, 0.46, 0.03, clay("#9fb0bd"));
        n2.rotation.z = i2 * Math.PI / 4;
        w3.add(n2);
      }
      w3.position.set(x2, 0.5, 0.95);
      g3.add(w3);
      return w3;
    });
    return { g: g3, b: b2, wheels, lights };
  }
  function aircon() {
    const g3 = new jl(), w3 = clay("#f7fbfb", { roughness: 0.3, clearcoat: 0.8 });
    add(g3, box(6.2, 1.5, 1.2, 0.38, w3), box(5.5, 0.34, 0.2, 0.1, clay("#2b4648"), 0, -0.48, 0.56));
    const flap = new jl();
    flap.add(box(5.4, 0.1, 0.55, 0.05, w3, 0, 0, 0.26));
    flap.position.set(0, -0.62, 0.5);
    g3.add(flap);
    const led = ball(0.09, new pd({ color: "#43f0b0", emissive: "#43f0b0", emissiveIntensity: 2 }), 2.6, 0.1, 0.6);
    g3.add(led);
    const c2 = document.createElement("canvas");
    c2.width = 256;
    c2.height = 96;
    const x2 = c2.getContext("2d");
    const tx = new Vh(c2);
    tx.colorSpace = Je;
    const show2 = (s2) => {
      x2.clearRect(0, 0, 256, 96);
      x2.fillStyle = "#1aa59a";
      x2.font = "bold 76px -apple-system,sans-serif";
      x2.textAlign = "center";
      x2.fillText(s2, 128, 76);
      tx.needsUpdate = true;
    };
    show2("18\xB0");
    g3.add(mesh(new ha(1.1, 0.41), new es({ map: tx, transparent: true }), 1.9, 0.16, 0.606));
    return { g: g3, flap, led, show: show2 };
  }
  function palm(c2) {
    const g3 = new jl(), m2 = clay(c2);
    add(g3, ball(0.42, m2, 0, -0.14, 0, 1, 0.95, 0.4));
    [[-0.3, 0.36, 0.24, 0.27], [-0.1, 0.47, 0.07, 0.32], [0.12, 0.45, -0.08, 0.3], [0.32, 0.31, -0.26, 0.22]].forEach(([x2, y3, r2, l]) => g3.add(cap(0.1, l, m2, x2, y3, 0, r2)));
    g3.add(cap(0.11, 0.24, m2, -0.46, -0.02, 0, 0.95));
    return g3;
  }
  function pad(color) {
    const g3 = new jl();
    const base = mesh(new pu(1.12, 1.22, 0.34, 56), clay("#fff7e6")), top = mesh(new pu(0.96, 0.96, 0.3, 56), new md({ color, roughness: 0.3, clearcoat: 1, emissive: color, emissiveIntensity: 0.1, envMapIntensity: 0.6 }), 0, 0, 0.16);
    base.rotation.x = top.rotation.x = Math.PI / 2;
    const h2 = palm("#ffffff");
    h2.position.z = 0.4;
    h2.scale.setScalar(1.15);
    add(g3, base, top, h2);
    return { g: g3, top, h: h2 };
  }
  function hideout(i2) {
    const g3 = new jl(), lid = new jl();
    if (i2 === 0) {
      add(g3, box(2.5, 1.9, 1.8, 0.16, clay("#ff6f91"), 0, 0.95, 0), box(0.42, 1.94, 1.86, 0.05, clay("#fff0c9"), 0, 0.95, 0));
      add(lid, box(2.75, 0.5, 2, 0.14, clay("#ff8aa6"), 0, 0, 0), box(0.46, 0.54, 2.06, 0.05, clay("#fff0c9"), 0, 0, 0));
      [-1, 1].forEach((s2) => {
        const t3 = mesh(new sd(0.33, 0.12, 12, 28), clay("#ffd25a"), s2 * 0.32, 0.5, 0.2);
        t3.rotation.z = s2 * 0.5;
        t3.scale.y = 0.7;
        lid.add(t3);
      });
      lid.position.y = 2.05;
    }
    if (i2 === 1) {
      const br3 = clay("#8a4a2b", { clearcoat: 1, roughness: 0.35 });
      g3.add(mesh(new hu([[0, 0], [0.75, 0], [1.25, 0.7], [1.3, 1.25], [1, 1.95], [0.82, 2.1], [0.95, 2.2]].map((p3) => new Jn(...p3)), 48), br3));
      const r2 = mesh(new sd(1.27, 0.05, 8, 48), clay("#c07a45"), 0, 1.1, 0);
      r2.rotation.x = Math.PI / 2;
      g3.add(r2);
      add(lid, mesh(new hu([[1.08, 0], [1.05, 0.15], [0.5, 0.34], [0, 0.38]].map((p3) => new Jn(...p3)), 48), br3), ball(0.17, br3, 0, 0.5, 0));
      lid.position.y = 2.2;
    }
    if (i2 === 2) {
      const a2 = clay("#2f9e62", { roughness: 0.8 }), c2 = clay("#48bd78", { roughness: 0.8 });
      [[-0.9, 0.65, 0.75], [0.9, 0.65, 0.75], [0, 0.7, 0.95]].forEach(([x2, y3, r2], k3) => g3.add(ball(r2, k3 % 2 ? c2 : a2, x2, y3, 0)));
      [[-0.5, 0, 0.8], [0.55, 0.05, 0.75], [0, 0.5, 0.8]].forEach(([x2, y3, r2], k3) => lid.add(ball(r2, k3 % 2 ? a2 : c2, x2, y3, 0)));
      [[-0.6, 0.3], [0.3, 0.7], [0.8, 0]].forEach(([x2, y3]) => lid.add(ball(0.13, clay("#ffd9e6"), x2, y3, 0.74)));
      lid.position.y = 1.55;
    }
    g3.add(lid);
    return { g: g3, lid, ly: lid.position.y };
  }
  function critter(kind) {
    const g3 = new jl(), f = kind === "frog", m2 = clay(f ? "#63c95c" : "#ffd84d");
    add(g3, ball(0.72, m2, 0, 0.6, 0, 1, 0.88, 0.85));
    if (f) {
      [-1, 1].forEach((s2) => g3.add(ball(0.24, m2, s2 * 0.36, 1.2, 0.2)));
      const e2 = eyes(0.17, 0.36, 1.25, 0.36);
      add(g3, e2, smile(0.28, "#2b6a2c", 0, 0.72, 0.58));
    } else {
      const e2 = eyes(0.12, 0.25, 0.82, 0.54);
      const k3 = mesh(new mu(0.14, 0.28, 12), clay("#ff8a2b"), 0, 0.62, 0.7);
      k3.rotation.x = Math.PI / 2;
      add(g3, e2, k3, ball(0.1, m2, 0, 1.28, 0, 0.7, 1.6, 0.7));
    }
    return g3;
  }
  function tray(c2, w3 = 5.4) {
    const g3 = new jl();
    add(g3, box(w3, 0.34, 1.9, 0.16, gold(), 0, -0.08, 0), box(w3 - 0.3, 0.34, 1.62, 0.15, clay(c2, { roughness: 1, clearcoat: 0, envMapIntensity: 0.25 }), 0, 0.05, 0));
    g3.rotation.x = 0.32;
    return g3;
  }
  function bust(c2) {
    const g3 = new jl();
    g3.add(mesh(new hu([new Jn(0, 0), ...new au([[1.1, 0], [1.12, 0.16], [0.5, 0.38], [0.4, 0.8], [1.2, 1.35], [1.36, 1.95], [1.02, 2.5], [0.56, 2.9], [0.5, 3.4], [0.44, 3.58]].map((p3) => new Jn(...p3))).getPoints(60), new Jn(0, 3.62)], 64), clay(c2, { roughness: 0.95, clearcoat: 0, sheen: 1, sheenColor: new Kr("#fff") })));
    return g3;
  }
  var Sparks = class {
    constructor(scene2, n2 = 220) {
      const c2 = document.createElement("canvas");
      c2.width = c2.height = 64;
      const x2 = c2.getContext("2d"), gr3 = x2.createRadialGradient(32, 32, 0, 32, 32, 30);
      gr3.addColorStop(0, "#fff");
      gr3.addColorStop(0.25, "rgba(255,255,255,.55)");
      gr3.addColorStop(1, "rgba(255,255,255,0)");
      x2.fillStyle = gr3;
      x2.beginPath();
      for (let i2 = 0; i2 < 8; i2++) {
        const a2 = i2 * Math.PI / 4, r2 = i2 % 2 ? 7 : 31;
        x2.lineTo(32 + Math.cos(a2) * r2, 32 + Math.sin(a2) * r2);
      }
      x2.fill();
      const t3 = new Vh(c2);
      this.i = 0;
      this.p = [...Array(n2)].map(() => {
        const s2 = new Sc(new lc({ map: t3, blending: g, depthWrite: false, depthTest: false, transparent: true }));
        s2.visible = false;
        s2.renderOrder = 20;
        scene2.add(s2);
        return { s: s2, life: 0 };
      });
    }
    emit(x2, y3, n2 = 8, color = "#ffe9a8", sp2 = 3, size = 0.5, z3 = 1) {
      for (let k3 = 0; k3 < n2; k3++) {
        const p3 = this.p[this.i = (this.i + 1) % this.p.length], a2 = Math.random() * 6.28, v2 = sp2 * (0.3 + Math.random() * 0.7);
        p3.s.position.set(x2, y3, z3);
        p3.v = [Math.cos(a2) * v2, Math.sin(a2) * v2];
        p3.life = p3.max = 0.4 + Math.random() * 0.7;
        p3.size = size * (0.5 + Math.random());
        p3.s.material.color.set(color);
        p3.s.visible = true;
      }
    }
    update(dt3) {
      for (const p3 of this.p) if (p3.life > 0) {
        p3.life -= dt3;
        if (p3.life <= 0) {
          p3.s.visible = false;
          continue;
        }
        p3.v[1] -= 2.2 * dt3;
        p3.s.position.x += p3.v[0] * dt3;
        p3.s.position.y += p3.v[1] * dt3;
        const k3 = p3.life / p3.max;
        p3.s.scale.setScalar(p3.size * Math.sin(k3 * Math.PI) + 0.01);
        p3.s.material.rotation += dt3 * 3;
      }
    }
  };

  // vendor/vision_bundle.mjs
  var t2 = "undefined" != typeof self ? self : {};
  function e() {
    throw Error("Invalid UTF8");
  }
  function n(t3, e2) {
    return e2 = String.fromCharCode.apply(null, e2), null == t3 ? e2 : t3 + e2;
  }
  var r;
  var i;
  var s = "undefined" != typeof TextDecoder;
  var o;
  var a = "undefined" != typeof TextEncoder;
  function c(t3) {
    if (a) t3 = (o ||= new TextEncoder()).encode(t3);
    else {
      let n2 = 0;
      const r2 = new Uint8Array(3 * t3.length);
      for (let i2 = 0; i2 < t3.length; i2++) {
        var e2 = t3.charCodeAt(i2);
        if (e2 < 128) r2[n2++] = e2;
        else {
          if (e2 < 2048) r2[n2++] = e2 >> 6 | 192;
          else {
            if (e2 >= 55296 && e2 <= 57343) {
              if (e2 <= 56319 && i2 < t3.length) {
                const s2 = t3.charCodeAt(++i2);
                if (s2 >= 56320 && s2 <= 57343) {
                  e2 = 1024 * (e2 - 55296) + s2 - 56320 + 65536, r2[n2++] = e2 >> 18 | 240, r2[n2++] = e2 >> 12 & 63 | 128, r2[n2++] = e2 >> 6 & 63 | 128, r2[n2++] = 63 & e2 | 128;
                  continue;
                }
                i2--;
              }
              e2 = 65533;
            }
            r2[n2++] = e2 >> 12 | 224, r2[n2++] = e2 >> 6 & 63 | 128;
          }
          r2[n2++] = 63 & e2 | 128;
        }
      }
      t3 = n2 === r2.length ? r2 : r2.subarray(0, n2);
    }
    return t3;
  }
  var h;
  var u2;
  t: {
    for (l = ["CLOSURE_FLAGS"], d2 = t2, f = 0; f < l.length; f++) if (null == (d2 = d2[l[f]])) {
      u2 = null;
      break t;
    }
    u2 = d2;
  }
  var l;
  var d2;
  var f;
  var p2;
  var g2 = u2 && u2[610401301];
  h = null != g2 && g2;
  var m = t2.navigator;
  function y2(t3) {
    return !!h && (!!p2 && p2.brands.some(({ brand: e2 }) => e2 && -1 != e2.indexOf(t3)));
  }
  function _(e2) {
    var n2;
    return (n2 = t2.navigator) && (n2 = n2.userAgent) || (n2 = ""), -1 != n2.indexOf(e2);
  }
  function v() {
    return !!h && (!!p2 && p2.brands.length > 0);
  }
  function E2() {
    return v() ? y2("Chromium") : (_("Chrome") || _("CriOS")) && !(!v() && _("Edge")) || _("Silk");
  }
  function w2(t3) {
    return w2[" "](t3), t3;
  }
  p2 = m && m.userAgentData || null, w2[" "] = function() {
  };
  var T = !v() && (_("Trident") || _("MSIE"));
  !_("Android") || E2(), E2(), _("Safari") && (E2() || !v() && _("Coast") || !v() && _("Opera") || !v() && _("Edge") || (v() ? y2("Microsoft Edge") : _("Edg/")) || v() && y2("Opera"));
  var A2 = {};
  var b = null;
  function k2(t3) {
    const e2 = t3.length;
    let n2 = 3 * e2 / 4;
    n2 % 3 ? n2 = Math.floor(n2) : -1 != "=.".indexOf(t3[e2 - 1]) && (n2 = -1 != "=.".indexOf(t3[e2 - 2]) ? n2 - 2 : n2 - 1);
    const r2 = new Uint8Array(n2);
    let i2 = 0;
    return function(t4, e3) {
      function n3(e4) {
        for (; r3 < t4.length; ) {
          const e5 = t4.charAt(r3++), n4 = b[e5];
          if (null != n4) return n4;
          if (!/^[\s\xa0]*$/.test(e5)) throw Error("Unknown base64 encoding at char: " + e5);
        }
        return e4;
      }
      S2();
      let r3 = 0;
      for (; ; ) {
        const t5 = n3(-1), r4 = n3(0), i3 = n3(64), s2 = n3(64);
        if (64 === s2 && -1 === t5) break;
        e3(t5 << 2 | r4 >> 4), 64 != i3 && (e3(r4 << 4 & 240 | i3 >> 2), 64 != s2 && e3(i3 << 6 & 192 | s2));
      }
    }(t3, function(t4) {
      r2[i2++] = t4;
    }), i2 !== n2 ? r2.subarray(0, i2) : r2;
  }
  function S2() {
    if (!b) {
      b = {};
      var t3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), e2 = ["+/=", "+/", "-_=", "-_.", "-_"];
      for (let n2 = 0; n2 < 5; n2++) {
        const r2 = t3.concat(e2[n2].split(""));
        A2[n2] = r2;
        for (let t4 = 0; t4 < r2.length; t4++) {
          const e3 = r2[t4];
          void 0 === b[e3] && (b[e3] = t4);
        }
      }
    }
  }
  var x = "undefined" != typeof Uint8Array;
  var L2 = !T && "function" == typeof btoa;
  function R2(t3) {
    if (!L2) {
      var e2;
      void 0 === e2 && (e2 = 0), S2(), e2 = A2[e2];
      var n2 = Array(Math.floor(t3.length / 3)), r2 = e2[64] || "";
      let c2 = 0, h2 = 0;
      for (; c2 < t3.length - 2; c2 += 3) {
        var i2 = t3[c2], s2 = t3[c2 + 1], o2 = t3[c2 + 2], a2 = e2[i2 >> 2];
        i2 = e2[(3 & i2) << 4 | s2 >> 4], s2 = e2[(15 & s2) << 2 | o2 >> 6], o2 = e2[63 & o2], n2[h2++] = a2 + i2 + s2 + o2;
      }
      switch (a2 = 0, o2 = r2, t3.length - c2) {
        case 2:
          o2 = e2[(15 & (a2 = t3[c2 + 1])) << 2] || r2;
        case 1:
          t3 = t3[c2], n2[h2] = e2[t3 >> 2] + e2[(3 & t3) << 4 | a2 >> 4] + o2 + r2;
      }
      return n2.join("");
    }
    for (e2 = "", n2 = 0, r2 = t3.length - 10240; n2 < r2; ) e2 += String.fromCharCode.apply(null, t3.subarray(n2, n2 += 10240));
    return e2 += String.fromCharCode.apply(null, n2 ? t3.subarray(n2) : t3), btoa(e2);
  }
  var F2 = /[-_.]/g;
  var I2 = { "-": "+", _: "/", ".": "=" };
  function M2(t3) {
    return I2[t3] || "";
  }
  function P2(t3) {
    if (!L2) return k2(t3);
    F2.test(t3) && (t3 = t3.replace(F2, M2)), t3 = atob(t3);
    const e2 = new Uint8Array(t3.length);
    for (let n2 = 0; n2 < t3.length; n2++) e2[n2] = t3.charCodeAt(n2);
    return e2;
  }
  function O2(t3) {
    return x && null != t3 && t3 instanceof Uint8Array;
  }
  var C2 = {};
  function U2() {
    return B2 ||= new N2(null, C2);
  }
  function D2(t3) {
    j2(C2);
    var e2 = t3.g;
    return null == (e2 = null == e2 || O2(e2) ? e2 : "string" == typeof e2 ? P2(e2) : null) ? e2 : t3.g = e2;
  }
  var N2 = class {
    h() {
      return new Uint8Array(D2(this) || 0);
    }
    constructor(t3, e2) {
      if (j2(e2), this.g = t3, null != t3 && 0 === t3.length) throw Error("ByteString should be constructed with non-empty values");
    }
  };
  var B2;
  var G2;
  function j2(t3) {
    if (t3 !== C2) throw Error("illegal external caller");
  }
  function V2(t3, e2) {
    t3.__closure__error__context__984382 || (t3.__closure__error__context__984382 = {}), t3.__closure__error__context__984382.severity = e2;
  }
  function X2(t3) {
    return V2(t3 = Error(t3), "warning"), t3;
  }
  var H2 = "function" == typeof Symbol && "symbol" == typeof Symbol();
  var W2 = /* @__PURE__ */ new Set();
  function z2(t3, e2, n2 = false, r2 = false) {
    return t3 = "function" == typeof Symbol && "symbol" == typeof Symbol() ? r2 && Symbol.for && t3 ? Symbol.for(t3) : null != t3 ? Symbol(t3) : Symbol() : e2, n2 && W2.add(t3), t3;
  }
  var K = z2("jas", void 0, true, true);
  var Y = z2(void 0, "0di");
  var $ = z2(void 0, "2ex");
  var q2 = z2(void 0, "1oa", true);
  var J = z2(void 0, Symbol(), true);
  var Z = H2 ? K : "Ga";
  var Q = { Ga: { value: 0, configurable: true, writable: true, enumerable: false } };
  var tt = Object.defineProperties;
  function et2(t3, e2) {
    H2 || Z in t3 || tt(t3, Q), t3[Z] |= e2;
  }
  function nt(t3, e2) {
    H2 || Z in t3 || tt(t3, Q), t3[Z] = e2;
  }
  function rt(t3) {
    return et2(t3, 34), t3;
  }
  function it(t3, e2) {
    nt(e2, -30975 & (0 | t3));
  }
  function st(t3, e2) {
    nt(e2, -30941 & (34 | t3));
  }
  function ot2() {
    return "function" == typeof BigInt;
  }
  function at(t3) {
    return Array.prototype.slice.call(t3);
  }
  var ct2;
  var ht2 = {};
  var ut2 = {};
  function lt2(t3) {
    return !(!t3 || "object" != typeof t3 || t3.Ia !== ut2);
  }
  function dt2(t3) {
    return null !== t3 && "object" == typeof t3 && !Array.isArray(t3) && t3.constructor === Object;
  }
  function ft2(t3, e2) {
    if (null != t3) {
      if ("string" == typeof t3) t3 = t3 ? new N2(t3, C2) : U2();
      else if (t3.constructor !== N2) if (O2(t3)) t3 = t3.length ? new N2(new Uint8Array(t3), C2) : U2();
      else {
        if (!e2) throw Error();
        t3 = void 0;
      }
    }
    return t3;
  }
  function pt2(t3) {
    return !(!Array.isArray(t3) || t3.length) && !!(1 & (0 | t3[Z]));
  }
  var gt2 = [];
  function mt2(t3) {
    if (2 & t3) throw Error();
  }
  nt(gt2, 55), ct2 = Object.freeze(gt2);
  var yt = class _yt {
    constructor(t3, e2, n2) {
      this.l = 0, this.g = t3, this.h = e2, this.m = n2;
    }
    next() {
      if (this.l < this.g.length) {
        const t3 = this.g[this.l++];
        return { done: false, value: this.h ? this.h.call(this.m, t3) : t3 };
      }
      return { done: true, value: void 0 };
    }
    [Symbol.iterator]() {
      return new _yt(this.g, this.h, this.m);
    }
  };
  function _t(t3) {
    return J ? t3[J] : void 0;
  }
  var vt2 = Object.freeze({});
  function Et2(t3) {
    return t3.Qa = true, t3;
  }
  var wt = Et2((t3) => "number" == typeof t3);
  var Tt2 = Et2((t3) => "string" == typeof t3);
  var At2 = Et2((t3) => "boolean" == typeof t3);
  var bt = "function" == typeof t2.BigInt && "bigint" == typeof t2.BigInt(0);
  var kt2 = Et2((t3) => bt ? t3 >= xt2 && t3 <= Rt2 : "-" === t3[0] ? Ft2(t3, St2) : Ft2(t3, Lt2));
  var St2 = Number.MIN_SAFE_INTEGER.toString();
  var xt2 = bt ? BigInt(Number.MIN_SAFE_INTEGER) : void 0;
  var Lt2 = Number.MAX_SAFE_INTEGER.toString();
  var Rt2 = bt ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
  function Ft2(t3, e2) {
    if (t3.length > e2.length) return false;
    if (t3.length < e2.length || t3 === e2) return true;
    for (let n2 = 0; n2 < t3.length; n2++) {
      const r2 = t3[n2], i2 = e2[n2];
      if (r2 > i2) return false;
      if (r2 < i2) return true;
    }
  }
  var It2 = "function" == typeof Uint8Array.prototype.slice;
  var Mt2;
  var Pt2 = 0;
  var Ot2 = 0;
  function Ct2(t3) {
    const e2 = t3 >>> 0;
    Pt2 = e2, Ot2 = (t3 - e2) / 4294967296 >>> 0;
  }
  function Ut2(t3) {
    if (t3 < 0) {
      Ct2(-t3);
      const [e2, n2] = Xt2(Pt2, Ot2);
      Pt2 = e2 >>> 0, Ot2 = n2 >>> 0;
    } else Ct2(t3);
  }
  function Dt2(t3) {
    const e2 = Mt2 ||= new DataView(new ArrayBuffer(8));
    e2.setFloat32(0, +t3, true), Ot2 = 0, Pt2 = e2.getUint32(0, true);
  }
  function Nt2(t3, e2) {
    const n2 = 4294967296 * e2 + (t3 >>> 0);
    return Number.isSafeInteger(n2) ? n2 : Gt2(t3, e2);
  }
  function Bt2(t3, e2) {
    const n2 = 2147483648 & e2;
    return n2 && (e2 = ~e2 >>> 0, 0 == (t3 = 1 + ~t3 >>> 0) && (e2 = e2 + 1 >>> 0)), "number" == typeof (t3 = Nt2(t3, e2)) ? n2 ? -t3 : t3 : n2 ? "-" + t3 : t3;
  }
  function Gt2(t3, e2) {
    if (t3 >>>= 0, (e2 >>>= 0) <= 2097151) var n2 = "" + (4294967296 * e2 + t3);
    else ot2() ? n2 = "" + (BigInt(e2) << BigInt(32) | BigInt(t3)) : (t3 = (16777215 & t3) + 6777216 * (n2 = 16777215 & (t3 >>> 24 | e2 << 8)) + 6710656 * (e2 = e2 >> 16 & 65535), n2 += 8147497 * e2, e2 *= 2, t3 >= 1e7 && (n2 += t3 / 1e7 >>> 0, t3 %= 1e7), n2 >= 1e7 && (e2 += n2 / 1e7 >>> 0, n2 %= 1e7), n2 = e2 + jt2(n2) + jt2(t3));
    return n2;
  }
  function jt2(t3) {
    return t3 = String(t3), "0000000".slice(t3.length) + t3;
  }
  function Vt2(t3) {
    if (t3.length < 16) Ut2(Number(t3));
    else if (ot2()) t3 = BigInt(t3), Pt2 = Number(t3 & BigInt(4294967295)) >>> 0, Ot2 = Number(t3 >> BigInt(32) & BigInt(4294967295));
    else {
      const e2 = +("-" === t3[0]);
      Ot2 = Pt2 = 0;
      const n2 = t3.length;
      for (let r2 = e2, i2 = (n2 - e2) % 6 + e2; i2 <= n2; r2 = i2, i2 += 6) {
        const e3 = Number(t3.slice(r2, i2));
        Ot2 *= 1e6, Pt2 = 1e6 * Pt2 + e3, Pt2 >= 4294967296 && (Ot2 += Math.trunc(Pt2 / 4294967296), Ot2 >>>= 0, Pt2 >>>= 0);
      }
      if (e2) {
        const [t4, e3] = Xt2(Pt2, Ot2);
        Pt2 = t4, Ot2 = e3;
      }
    }
  }
  function Xt2(t3, e2) {
    return e2 = ~e2, t3 ? t3 = 1 + ~t3 : e2 += 1, [t3, e2];
  }
  var Ht2 = "function" == typeof BigInt ? BigInt.asIntN : void 0;
  var Wt2 = "function" == typeof BigInt ? BigInt.asUintN : void 0;
  var zt2 = Number.isSafeInteger;
  var Kt2 = Number.isFinite;
  var Yt2 = Math.trunc;
  function $t2(t3) {
    return null == t3 || "number" == typeof t3 ? t3 : "NaN" === t3 || "Infinity" === t3 || "-Infinity" === t3 ? Number(t3) : void 0;
  }
  function qt2(t3) {
    return null == t3 || "boolean" == typeof t3 ? t3 : "number" == typeof t3 ? !!t3 : void 0;
  }
  var Jt2 = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
  function Zt(t3) {
    switch (typeof t3) {
      case "bigint":
        return true;
      case "number":
        return Kt2(t3);
      case "string":
        return Jt2.test(t3);
      default:
        return false;
    }
  }
  function Qt2(t3) {
    if (null == t3) return t3;
    if ("string" == typeof t3 && t3) t3 = +t3;
    else if ("number" != typeof t3) return;
    return Kt2(t3) ? 0 | t3 : void 0;
  }
  function te2(t3) {
    if (null == t3) return t3;
    if ("string" == typeof t3 && t3) t3 = +t3;
    else if ("number" != typeof t3) return;
    return Kt2(t3) ? t3 >>> 0 : void 0;
  }
  function ee2(t3) {
    if ("-" === t3[0]) return false;
    const e2 = t3.length;
    return e2 < 20 || 20 === e2 && Number(t3.substring(0, 6)) < 184467;
  }
  function ne2(t3) {
    return t3 = Yt2(t3), zt2(t3) || (Ut2(t3), t3 = Bt2(Pt2, Ot2)), t3;
  }
  function re2(t3) {
    var e2 = Yt2(Number(t3));
    if (zt2(e2)) return String(e2);
    if (-1 !== (e2 = t3.indexOf(".")) && (t3 = t3.substring(0, e2)), e2 = t3.length, !("-" === t3[0] ? e2 < 20 || 20 === e2 && Number(t3.substring(0, 7)) > -922337 : e2 < 19 || 19 === e2 && Number(t3.substring(0, 6)) < 922337)) if (Vt2(t3), t3 = Pt2, 2147483648 & (e2 = Ot2)) if (ot2()) t3 = "" + (BigInt(0 | e2) << BigInt(32) | BigInt(t3 >>> 0));
    else {
      const [n2, r2] = Xt2(t3, e2);
      t3 = "-" + Gt2(n2, r2);
    }
    else t3 = Gt2(t3, e2);
    return t3;
  }
  function ie2(t3) {
    return null == t3 ? t3 : "bigint" == typeof t3 ? (kt2(t3) ? t3 = Number(t3) : (t3 = Ht2(64, t3), t3 = kt2(t3) ? Number(t3) : String(t3)), t3) : Zt(t3) ? "number" == typeof t3 ? ne2(t3) : re2(t3) : void 0;
  }
  function se2(t3) {
    if (null == t3) return t3;
    var e2 = typeof t3;
    if ("bigint" === e2) return String(Wt2(64, t3));
    if (Zt(t3)) {
      if ("string" === e2) return e2 = Yt2(Number(t3)), zt2(e2) && e2 >= 0 ? t3 = String(e2) : (-1 !== (e2 = t3.indexOf(".")) && (t3 = t3.substring(0, e2)), ee2(t3) || (Vt2(t3), t3 = Gt2(Pt2, Ot2))), t3;
      if ("number" === e2) return (t3 = Yt2(t3)) >= 0 && zt2(t3) ? t3 : function(t4) {
        if (t4 < 0) {
          Ut2(t4);
          var e3 = Gt2(Pt2, Ot2);
          return t4 = Number(e3), zt2(t4) ? t4 : e3;
        }
        return ee2(e3 = String(t4)) ? e3 : (Ut2(t4), Nt2(Pt2, Ot2));
      }(t3);
    }
  }
  function oe2(t3) {
    if ("string" != typeof t3) throw Error();
    return t3;
  }
  function ae2(t3) {
    if (null != t3 && "string" != typeof t3) throw Error();
    return t3;
  }
  function ce2(t3) {
    return null == t3 || "string" == typeof t3 ? t3 : void 0;
  }
  function he2(t3, e2, n2, r2) {
    if (null != t3 && "object" == typeof t3 && t3.W === ht2) return t3;
    if (!Array.isArray(t3)) return n2 ? 2 & r2 ? ((t3 = e2[Y]) || (rt((t3 = new e2()).u), t3 = e2[Y] = t3), e2 = t3) : e2 = new e2() : e2 = void 0, e2;
    let i2 = n2 = 0 | t3[Z];
    return 0 === i2 && (i2 |= 32 & r2), i2 |= 2 & r2, i2 !== n2 && nt(t3, i2), new e2(t3);
  }
  function ue2(t3, e2, n2) {
    if (e2) t: {
      if (!Zt(e2 = t3)) throw X2("int64");
      switch (typeof e2) {
        case "string":
          e2 = re2(e2);
          break t;
        case "bigint":
          if (t3 = e2 = Ht2(64, e2), Tt2(t3)) {
            if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t3)) throw Error(String(t3));
          } else if (wt(t3) && !Number.isSafeInteger(t3)) throw Error(String(t3));
          e2 = bt ? BigInt(e2) : At2(e2) ? e2 ? "1" : "0" : Tt2(e2) ? e2.trim() || "0" : String(e2);
          break t;
        default:
          e2 = ne2(e2);
      }
    }
    else e2 = ie2(t3);
    return "string" == typeof (n2 = null == (t3 = e2) ? n2 ? 0 : void 0 : t3) && zt2(e2 = +n2) ? e2 : n2;
  }
  var le2 = {};
  var de2 = function() {
    try {
      return w2(new class extends Map {
        constructor() {
          super();
        }
      }()), false;
    } catch {
      return true;
    }
  }();
  var fe2 = class {
    constructor() {
      this.g = /* @__PURE__ */ new Map();
    }
    get(t3) {
      return this.g.get(t3);
    }
    set(t3, e2) {
      return this.g.set(t3, e2), this.size = this.g.size, this;
    }
    delete(t3) {
      return t3 = this.g.delete(t3), this.size = this.g.size, t3;
    }
    clear() {
      this.g.clear(), this.size = this.g.size;
    }
    has(t3) {
      return this.g.has(t3);
    }
    entries() {
      return this.g.entries();
    }
    keys() {
      return this.g.keys();
    }
    values() {
      return this.g.values();
    }
    forEach(t3, e2) {
      return this.g.forEach(t3, e2);
    }
    [Symbol.iterator]() {
      return this.entries();
    }
  };
  var pe2 = de2 ? (Object.setPrototypeOf(fe2.prototype, Map.prototype), Object.defineProperties(fe2.prototype, { size: { value: 0, configurable: true, enumerable: true, writable: true } }), fe2) : class extends Map {
    constructor() {
      super();
    }
  };
  function ge2(t3) {
    return t3;
  }
  function me2(t3) {
    if (2 & t3.L) throw Error("Cannot mutate an immutable Map");
  }
  var ye2 = class extends pe2 {
    constructor(t3, e2, n2 = ge2, r2 = ge2) {
      super();
      let i2 = 0 | t3[Z];
      i2 |= 64, nt(t3, i2), this.L = i2, this.S = e2, this.R = n2, this.Y = this.S ? _e2 : r2;
      for (let s2 = 0; s2 < t3.length; s2++) {
        const o2 = t3[s2], a2 = n2(o2[0], false, true);
        let c2 = o2[1];
        e2 ? void 0 === c2 && (c2 = null) : c2 = r2(o2[1], false, true, void 0, void 0, i2), super.set(a2, c2);
      }
    }
    na(t3 = ve2) {
      if (0 !== this.size) return this.X(t3);
    }
    X(t3 = ve2) {
      const e2 = [], n2 = super.entries();
      for (var r2; !(r2 = n2.next()).done; ) (r2 = r2.value)[0] = t3(r2[0]), r2[1] = t3(r2[1]), e2.push(r2);
      return e2;
    }
    clear() {
      me2(this), super.clear();
    }
    delete(t3) {
      return me2(this), super.delete(this.R(t3, true, false));
    }
    entries() {
      var t3 = this.ma();
      return new yt(t3, Ee2, this);
    }
    keys() {
      return this.Ha();
    }
    values() {
      var t3 = this.ma();
      return new yt(t3, ye2.prototype.get, this);
    }
    forEach(t3, e2) {
      super.forEach((n2, r2) => {
        t3.call(e2, this.get(r2), r2, this);
      });
    }
    set(t3, e2) {
      return me2(this), null == (t3 = this.R(t3, true, false)) ? this : null == e2 ? (super.delete(t3), this) : super.set(t3, this.Y(e2, true, true, this.S, false, this.L));
    }
    Na(t3) {
      const e2 = this.R(t3[0], false, true);
      t3 = t3[1], t3 = this.S ? void 0 === t3 ? null : t3 : this.Y(t3, false, true, void 0, false, this.L), super.set(e2, t3);
    }
    has(t3) {
      return super.has(this.R(t3, false, false));
    }
    get(t3) {
      t3 = this.R(t3, false, false);
      const e2 = super.get(t3);
      if (void 0 !== e2) {
        var n2 = this.S;
        return n2 ? ((n2 = this.Y(e2, false, true, n2, this.ra, this.L)) !== e2 && super.set(t3, n2), n2) : e2;
      }
    }
    ma() {
      return Array.from(super.keys());
    }
    Ha() {
      return super.keys();
    }
    [Symbol.iterator]() {
      return this.entries();
    }
  };
  function _e2(t3, e2, n2, r2, i2, s2) {
    return t3 = he2(t3, r2, n2, s2), i2 && (t3 = Oe2(t3)), t3;
  }
  function ve2(t3) {
    return t3;
  }
  function Ee2(t3) {
    return [t3, this.get(t3)];
  }
  var we2;
  var Te2;
  var Ae2;
  function be2() {
    return we2 ||= new ye2(rt([]), void 0, void 0, void 0, le2);
  }
  function ke(t3, e2, n2, r2, i2) {
    if (null != t3) {
      if (Array.isArray(t3)) t3 = pt2(t3) ? void 0 : i2 && 2 & (0 | t3[Z]) ? t3 : Se2(t3, e2, n2, void 0 !== r2, i2);
      else if (dt2(t3)) {
        const s2 = {};
        for (let o2 in t3) s2[o2] = ke(t3[o2], e2, n2, r2, i2);
        t3 = s2;
      } else t3 = e2(t3, r2);
      return t3;
    }
  }
  function Se2(t3, e2, n2, r2, i2) {
    const s2 = r2 || n2 ? 0 | t3[Z] : 0, o2 = r2 ? !!(32 & s2) : void 0;
    r2 = at(t3);
    for (let t4 = 0; t4 < r2.length; t4++) r2[t4] = ke(r2[t4], e2, n2, o2, i2);
    return n2 && ((t3 = _t(t3)) && (r2[J] = at(t3)), n2(s2, r2)), r2;
  }
  function xe2(t3) {
    return ke(t3, Le2, void 0, void 0, false);
  }
  function Le2(t3) {
    return t3.W === ht2 ? t3.toJSON() : t3 instanceof ye2 ? t3.na(xe2) : function(t4) {
      switch (typeof t4) {
        case "number":
          return isFinite(t4) ? t4 : String(t4);
        case "bigint":
          return kt2(t4) ? Number(t4) : String(t4);
        case "boolean":
          return t4 ? 1 : 0;
        case "object":
          if (t4) if (Array.isArray(t4)) {
            if (pt2(t4)) return;
          } else {
            if (O2(t4)) return R2(t4);
            if (t4 instanceof N2) {
              const e2 = t4.g;
              return null == e2 ? "" : "string" == typeof e2 ? e2 : t4.g = R2(e2);
            }
            if (t4 instanceof ye2) return t4.na();
          }
      }
      return t4;
    }(t3);
  }
  function Re2(t3) {
    return Se2(t3, Le2, void 0, void 0, false);
  }
  function Fe2(t3, e2, n2) {
    return t3 = Ie(t3, e2[0], e2[1], n2 ? 1 : 2), e2 !== Te2 && n2 && et2(t3, 16384), t3;
  }
  function Ie(t3, e2, n2, r2) {
    if (null == t3) {
      var i2 = 96;
      n2 ? (t3 = [n2], i2 |= 512) : t3 = [], e2 && (i2 = -33521665 & i2 | (1023 & e2) << 15);
    } else {
      if (!Array.isArray(t3)) throw Error("narr");
      if (2048 & (i2 = 0 | t3[Z])) throw Error("farr");
      if (64 & i2) return t3;
      if (1 === r2 || 2 === r2 || (i2 |= 64), n2 && (i2 |= 512, n2 !== t3[0])) throw Error("mid");
      t: {
        if (r2 = (n2 = t3).length) {
          const t4 = r2 - 1;
          if (dt2(n2[t4])) {
            if ((e2 = t4 - (512 & (i2 |= 256) ? 0 : -1)) >= 1024) throw Error("pvtlmt");
            i2 = -33521665 & i2 | (1023 & e2) << 15;
            break t;
          }
        }
        if (e2) {
          if ((e2 = Math.max(e2, r2 - (512 & i2 ? 0 : -1))) > 1024) throw Error("spvt");
          i2 = -33521665 & i2 | (1023 & e2) << 15;
        }
      }
    }
    return nt(t3, i2), t3;
  }
  function Me2(t3, e2, n2 = st) {
    if (null != t3) {
      if (x && t3 instanceof Uint8Array) return e2 ? t3 : new Uint8Array(t3);
      if (Array.isArray(t3)) {
        var r2 = 0 | t3[Z];
        return 2 & r2 ? t3 : (e2 &&= 0 === r2 || !!(32 & r2) && !(64 & r2 || !(16 & r2)), e2 ? (nt(t3, -12293 & (34 | r2)), t3) : Se2(t3, Me2, 4 & r2 ? st : n2, true, true));
      }
      return t3.W === ht2 ? t3 = 2 & (r2 = 0 | (n2 = t3.u)[Z]) ? t3 : new t3.constructor(Pe(n2, r2, true)) : t3 instanceof ye2 && !(2 & t3.L) && (n2 = rt(t3.X(Me2)), t3 = new ye2(n2, t3.S, t3.R, t3.Y)), t3;
    }
  }
  function Pe(t3, e2, n2) {
    const r2 = n2 || 2 & e2 ? st : it, i2 = !!(32 & e2);
    return t3 = function(t4, e3, n3) {
      const r3 = at(t4);
      var i3 = r3.length;
      const s2 = 256 & e3 ? r3[i3 - 1] : void 0;
      for (i3 += s2 ? -1 : 0, e3 = 512 & e3 ? 1 : 0; e3 < i3; e3++) r3[e3] = n3(r3[e3]);
      if (s2) {
        e3 = r3[e3] = {};
        for (const t5 in s2) e3[t5] = n3(s2[t5]);
      }
      return (t4 = _t(t4)) && (r3[J] = at(t4)), r3;
    }(t3, e2, (t4) => Me2(t4, i2, r2)), et2(t3, 32 | (n2 ? 2 : 0)), t3;
  }
  function Oe2(t3) {
    const e2 = t3.u, n2 = 0 | e2[Z];
    return 2 & n2 ? new t3.constructor(Pe(e2, n2, false)) : t3;
  }
  function Ce(t3, e2) {
    return Ue2(t3 = t3.u, 0 | t3[Z], e2);
  }
  function Ue2(e2, n2, r2, i2) {
    if (-1 === r2) return null;
    var s2 = r2 + (512 & n2 ? 0 : -1);
    const o2 = e2.length - 1;
    return s2 >= o2 && 256 & n2 ? e2[o2][r2] : i2 && 256 & n2 && null != (n2 = e2[o2][r2]) ? (null != e2[s2] && null != $ && ((s2 = (e2 = G2 ??= {})[$] || 0) >= 4 || (e2[$] = s2 + 1, V2(e2 = Error(), "incident"), function(e3) {
      t2.setTimeout(() => {
        throw e3;
      }, 0);
    }(e2))), n2) : s2 <= o2 ? e2[s2] : void 0;
  }
  function De2(t3, e2, n2) {
    const r2 = t3.u;
    let i2 = 0 | r2[Z];
    return mt2(i2), Ne2(r2, i2, e2, n2), t3;
  }
  function Ne2(t3, e2, n2, r2) {
    const i2 = 512 & e2 ? 0 : -1, s2 = n2 + i2;
    var o2 = t3.length - 1;
    return s2 >= o2 && 256 & e2 ? (t3[o2][n2] = r2, e2) : s2 <= o2 ? (t3[s2] = r2, 256 & e2 && (n2 in (t3 = t3[o2]) && delete t3[n2]), e2) : (void 0 !== r2 && (n2 >= (o2 = e2 >> 15 & 1023 || 536870912) ? null != r2 && (t3[o2 + i2] = { [n2]: r2 }, nt(t3, e2 |= 256)) : t3[s2] = r2), e2);
  }
  function Be(t3, e2) {
    let n2 = 0 | (t3 = t3.u)[Z];
    const r2 = Ue2(t3, n2, e2), i2 = $t2(r2);
    return null != i2 && i2 !== r2 && Ne2(t3, n2, e2, i2), i2;
  }
  function Ge(t3) {
    let e2 = 0 | (t3 = t3.u)[Z];
    const n2 = Ue2(t3, e2, 1), r2 = ft2(n2, true);
    return null != r2 && r2 !== n2 && Ne2(t3, e2, 1, r2), r2;
  }
  function je() {
    return void 0 === vt2 ? 2 : 4;
  }
  function Ve(t3, e2, n2, r2, i2) {
    const s2 = t3.u, o2 = 2 & (t3 = 0 | s2[Z]) ? 1 : r2;
    i2 = !!i2;
    let a2 = 0 | (r2 = Xe(s2, t3, e2))[Z];
    if (!(4 & a2)) {
      4 & a2 && (r2 = at(r2), a2 = an(a2, t3), t3 = Ne2(s2, t3, e2, r2));
      let i3 = 0, o3 = 0;
      for (; i3 < r2.length; i3++) {
        const t4 = n2(r2[i3]);
        null != t4 && (r2[o3++] = t4);
      }
      o3 < i3 && (r2.length = o3), a2 = He(a2, t3), n2 = -4097 & (20 | a2), a2 = n2 &= -8193, nt(r2, a2), 2 & a2 && Object.freeze(r2);
    }
    return 1 === o2 || 4 === o2 && 32 & a2 ? We(a2) || (i2 = a2, a2 |= 2, a2 !== i2 && nt(r2, a2), Object.freeze(r2)) : (2 === o2 && We(a2) && (r2 = at(r2), a2 = an(a2, t3), a2 = cn(a2, t3, i2), nt(r2, a2), t3 = Ne2(s2, t3, e2, r2)), We(a2) || (e2 = a2, a2 = cn(a2, t3, i2), a2 !== e2 && nt(r2, a2))), r2;
  }
  function Xe(t3, e2, n2, r2) {
    return t3 = Ue2(t3, e2, n2, r2), Array.isArray(t3) ? t3 : ct2;
  }
  function He(t3, e2) {
    return 0 === t3 && (t3 = an(t3, e2)), 1 | t3;
  }
  function We(t3) {
    return !!(2 & t3) && !!(4 & t3) || !!(2048 & t3);
  }
  function ze(t3) {
    t3 = at(t3);
    for (let e2 = 0; e2 < t3.length; e2++) {
      const n2 = t3[e2] = at(t3[e2]);
      Array.isArray(n2[1]) && (n2[1] = rt(n2[1]));
    }
    return t3;
  }
  function Ke2(t3, e2, n2, r2) {
    let i2 = 0 | (t3 = t3.u)[Z];
    mt2(i2), Ne2(t3, i2, e2, ("0" === r2 ? 0 === Number(n2) : n2 === r2) ? void 0 : n2);
  }
  function Ye(t3, e2, n2, r2, i2) {
    mt2(e2);
    var s2 = !(!(64 & e2) && 16384 & e2);
    const o2 = (i2 = Xe(t3, e2, n2, i2)) !== ct2;
    if (s2 || !o2) {
      let a2 = s2 = o2 ? 0 | i2[Z] : 0;
      (!o2 || 2 & a2 || We(a2) || 4 & a2 && !(32 & a2)) && (i2 = at(i2), a2 = an(a2, e2), e2 = Ne2(t3, e2, n2, i2)), a2 = -13 & He(a2, e2), a2 = cn(r2 ? -17 & a2 : 16 | a2, e2, true), a2 !== s2 && nt(i2, a2);
    }
    return i2;
  }
  function $e2(t3, e2) {
    var n2 = vs;
    return Ze2(qe(t3 = t3.u), t3, 0 | t3[Z], n2) === e2 ? e2 : -1;
  }
  function qe(t3) {
    if (H2) return t3[q2] ?? (t3[q2] = /* @__PURE__ */ new Map());
    if (q2 in t3) return t3[q2];
    const e2 = /* @__PURE__ */ new Map();
    return Object.defineProperty(t3, q2, { value: e2 }), e2;
  }
  function Je2(t3, e2, n2, r2) {
    const i2 = qe(t3), s2 = Ze2(i2, t3, e2, n2);
    return s2 !== r2 && (s2 && (e2 = Ne2(t3, e2, s2)), i2.set(n2, r2)), e2;
  }
  function Ze2(t3, e2, n2, r2) {
    let i2 = t3.get(r2);
    if (null != i2) return i2;
    i2 = 0;
    for (let t4 = 0; t4 < r2.length; t4++) {
      const s2 = r2[t4];
      null != Ue2(e2, n2, s2) && (0 !== i2 && (n2 = Ne2(e2, n2, i2)), i2 = s2);
    }
    return t3.set(r2, i2), i2;
  }
  function Qe2(t3, e2, n2, r2) {
    let i2, s2 = 0 | t3[Z];
    if (null != (r2 = Ue2(t3, s2, n2, r2)) && r2.W === ht2) return (e2 = Oe2(r2)) !== r2 && Ne2(t3, s2, n2, e2), e2.u;
    if (Array.isArray(r2)) {
      const t4 = 0 | r2[Z];
      i2 = 2 & t4 ? Fe2(Pe(r2, t4, false), e2, true) : 64 & t4 ? r2 : Fe2(i2, e2, true);
    } else i2 = Fe2(void 0, e2, true);
    return i2 !== r2 && Ne2(t3, s2, n2, i2), i2;
  }
  function tn(t3, e2, n2, r2) {
    let i2 = 0 | (t3 = t3.u)[Z];
    return (e2 = he2(r2 = Ue2(t3, i2, n2, r2), e2, false, i2)) !== r2 && null != e2 && Ne2(t3, i2, n2, e2), e2;
  }
  function en2(t3, e2, n2, r2 = false) {
    if (null == (e2 = tn(t3, e2, n2, r2))) return e2;
    if (!(2 & (r2 = 0 | (t3 = t3.u)[Z]))) {
      const i2 = Oe2(e2);
      i2 !== e2 && Ne2(t3, r2, n2, e2 = i2);
    }
    return e2;
  }
  function nn(t3, e2, n2, r2, i2, s2, o2) {
    t3 = t3.u;
    var a2 = !!(2 & e2);
    const c2 = a2 ? 1 : i2;
    s2 = !!s2, o2 &&= !a2;
    var h2 = 0 | (i2 = Xe(t3, e2, r2))[Z];
    if (!(a2 = !!(4 & h2))) {
      var u3 = i2, l = e2;
      const t4 = !!(2 & (h2 = He(h2, e2)));
      t4 && (l |= 2);
      let r3 = !t4, s3 = true, o3 = 0, a3 = 0;
      for (; o3 < u3.length; o3++) {
        const e3 = he2(u3[o3], n2, false, l);
        if (e3 instanceof n2) {
          if (!t4) {
            const t5 = !!(2 & (0 | e3.u[Z]));
            r3 &&= !t5, s3 &&= t5;
          }
          u3[a3++] = e3;
        }
      }
      a3 < o3 && (u3.length = a3), h2 |= 4, h2 = s3 ? 16 | h2 : -17 & h2, nt(u3, h2 = r3 ? 8 | h2 : -9 & h2), t4 && Object.freeze(u3);
    }
    if (o2 && !(8 & h2 || !i2.length && (1 === c2 || 4 === c2 && 32 & h2))) {
      for (We(h2) && (i2 = at(i2), h2 = an(h2, e2), e2 = Ne2(t3, e2, r2, i2)), n2 = i2, o2 = h2, u3 = 0; u3 < n2.length; u3++) (h2 = n2[u3]) !== (l = Oe2(h2)) && (n2[u3] = l);
      o2 |= 8, nt(n2, o2 = n2.length ? -17 & o2 : 16 | o2), h2 = o2;
    }
    return 1 === c2 || 4 === c2 && 32 & h2 ? We(h2) || (e2 = h2, (h2 |= !i2.length || 16 & h2 && (!a2 || 32 & h2) ? 2 : 2048) !== e2 && nt(i2, h2), Object.freeze(i2)) : (2 === c2 && We(h2) && (nt(i2 = at(i2), h2 = cn(h2 = an(h2, e2), e2, s2)), e2 = Ne2(t3, e2, r2, i2)), We(h2) || (r2 = h2, (h2 = cn(h2, e2, s2)) !== r2 && nt(i2, h2))), i2;
  }
  function rn(t3, e2, n2) {
    const r2 = 0 | t3.u[Z];
    return nn(t3, r2, e2, n2, je(), false, !(2 & r2));
  }
  function sn(t3, e2, n2, r2) {
    return null == r2 && (r2 = void 0), De2(t3, n2, r2);
  }
  function on(t3, e2, n2, r2) {
    null == r2 && (r2 = void 0);
    t: {
      let i2 = 0 | (t3 = t3.u)[Z];
      if (mt2(i2), null == r2) {
        const r3 = qe(t3);
        if (Ze2(r3, t3, i2, n2) !== e2) break t;
        r3.set(n2, 0);
      } else i2 = Je2(t3, i2, n2, e2);
      Ne2(t3, i2, e2, r2);
    }
  }
  function an(t3, e2) {
    return -2049 & (t3 = 32 | (2 & e2 ? 2 | t3 : -3 & t3));
  }
  function cn(t3, e2, n2) {
    return 32 & e2 && n2 || (t3 &= -33), t3;
  }
  function hn(t3, e2, n2, r2) {
    const i2 = 0 | t3.u[Z];
    mt2(i2), t3 = nn(t3, i2, n2, e2, 2, true), r2 = null != r2 ? r2 : new n2(), t3.push(r2), t3[Z] = 2 & (0 | r2.u[Z]) ? -9 & t3[Z] : -17 & t3[Z];
  }
  function un(t3, e2) {
    return Qt2(Ce(t3, e2));
  }
  function ln(t3, e2) {
    return ce2(Ce(t3, e2));
  }
  function dn(t3, e2) {
    return Be(t3, e2) ?? 0;
  }
  function fn(t3, e2, n2) {
    if (null != n2 && "boolean" != typeof n2) throw t3 = typeof n2, Error(`Expected boolean but got ${"object" != t3 ? t3 : n2 ? Array.isArray(n2) ? "array" : t3 : "null"}: ${n2}`);
    De2(t3, e2, n2);
  }
  function pn(t3, e2, n2) {
    if (null != n2) {
      if ("number" != typeof n2) throw X2("int32");
      if (!Kt2(n2)) throw X2("int32");
      n2 |= 0;
    }
    De2(t3, e2, n2);
  }
  function gn(t3, e2, n2) {
    if (null != n2 && "number" != typeof n2) throw Error(`Value of float/double field must be a number, found ${typeof n2}: ${n2}`);
    De2(t3, e2, n2);
  }
  function mn(t3, e2, n2) {
    {
      const o2 = t3.u;
      let a2 = 0 | o2[Z];
      if (mt2(a2), null == n2) Ne2(o2, a2, e2);
      else {
        var r2 = t3 = 0 | n2[Z], i2 = We(t3), s2 = i2 || Object.isFrozen(n2);
        for (i2 || (t3 = 0), s2 || (n2 = at(n2), r2 = 0, t3 = cn(t3 = an(t3, a2), a2, true), s2 = false), t3 |= 21, i2 = 0; i2 < n2.length; i2++) {
          const e3 = n2[i2], o3 = oe2(e3);
          Object.is(e3, o3) || (s2 && (n2 = at(n2), r2 = 0, t3 = cn(t3 = an(t3, a2), a2, true), s2 = false), n2[i2] = o3);
        }
        t3 !== r2 && (s2 && (n2 = at(n2), t3 = cn(t3 = an(t3, a2), a2, true)), nt(n2, t3)), Ne2(o2, a2, e2, n2);
      }
    }
  }
  function yn2(t3, e2, n2) {
    mt2(0 | t3.u[Z]), Ve(t3, e2, ce2, 2, true).push(oe2(n2));
  }
  function _n2(t3, e2) {
    return Error(`Invalid wire type: ${t3} (at position ${e2})`);
  }
  function vn2() {
    return Error("Failed to read varint, encoding is invalid.");
  }
  function En(t3, e2) {
    return Error(`Tried to read past the end of the data ${e2} > ${t3}`);
  }
  function wn2(t3) {
    if ("string" == typeof t3) return { buffer: P2(t3), N: false };
    if (Array.isArray(t3)) return { buffer: new Uint8Array(t3), N: false };
    if (t3.constructor === Uint8Array) return { buffer: t3, N: false };
    if (t3.constructor === ArrayBuffer) return { buffer: new Uint8Array(t3), N: false };
    if (t3.constructor === N2) return { buffer: D2(t3) || new Uint8Array(0), N: true };
    if (t3 instanceof Uint8Array) return { buffer: new Uint8Array(t3.buffer, t3.byteOffset, t3.byteLength), N: false };
    throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers");
  }
  function Tn2(t3, e2) {
    let n2, r2 = 0, i2 = 0, s2 = 0;
    const o2 = t3.h;
    let a2 = t3.g;
    do {
      n2 = o2[a2++], r2 |= (127 & n2) << s2, s2 += 7;
    } while (s2 < 32 && 128 & n2);
    for (s2 > 32 && (i2 |= (127 & n2) >> 4), s2 = 3; s2 < 32 && 128 & n2; s2 += 7) n2 = o2[a2++], i2 |= (127 & n2) << s2;
    if (Fn2(t3, a2), n2 < 128) return e2(r2 >>> 0, i2 >>> 0);
    throw vn2();
  }
  function An(t3) {
    let e2 = 0, n2 = t3.g;
    const r2 = n2 + 10, i2 = t3.h;
    for (; n2 < r2; ) {
      const r3 = i2[n2++];
      if (e2 |= r3, 0 == (128 & r3)) return Fn2(t3, n2), !!(127 & e2);
    }
    throw vn2();
  }
  function bn2(t3) {
    const e2 = t3.h;
    let n2 = t3.g, r2 = e2[n2++], i2 = 127 & r2;
    if (128 & r2 && (r2 = e2[n2++], i2 |= (127 & r2) << 7, 128 & r2 && (r2 = e2[n2++], i2 |= (127 & r2) << 14, 128 & r2 && (r2 = e2[n2++], i2 |= (127 & r2) << 21, 128 & r2 && (r2 = e2[n2++], i2 |= r2 << 28, 128 & r2 && 128 & e2[n2++] && 128 & e2[n2++] && 128 & e2[n2++] && 128 & e2[n2++] && 128 & e2[n2++]))))) throw vn2();
    return Fn2(t3, n2), i2;
  }
  function kn(t3) {
    return bn2(t3) >>> 0;
  }
  function Sn2(t3) {
    var e2 = t3.h;
    const n2 = t3.g, r2 = e2[n2], i2 = e2[n2 + 1], s2 = e2[n2 + 2];
    return e2 = e2[n2 + 3], Fn2(t3, t3.g + 4), (r2 << 0 | i2 << 8 | s2 << 16 | e2 << 24) >>> 0;
  }
  function xn2(t3) {
    var e2 = Sn2(t3);
    t3 = 2 * (e2 >> 31) + 1;
    const n2 = e2 >>> 23 & 255;
    return e2 &= 8388607, 255 == n2 ? e2 ? NaN : t3 * (1 / 0) : 0 == n2 ? 1401298464324817e-60 * t3 * e2 : t3 * Math.pow(2, n2 - 150) * (e2 + 8388608);
  }
  function Ln(t3) {
    return bn2(t3);
  }
  function Rn(t3, e2, { ba: n2 = false } = {}) {
    t3.ba = n2, e2 && (e2 = wn2(e2), t3.h = e2.buffer, t3.m = e2.N, t3.j = 0, t3.l = t3.h.length, t3.g = t3.j);
  }
  function Fn2(t3, e2) {
    if (t3.g = e2, e2 > t3.l) throw En(t3.l, e2);
  }
  function In(t3, e2) {
    if (e2 < 0) throw Error(`Tried to read a negative byte length: ${e2}`);
    const n2 = t3.g, r2 = n2 + e2;
    if (r2 > t3.l) throw En(e2, t3.l - n2);
    return t3.g = r2, n2;
  }
  function Mn2(t3, e2) {
    if (0 == e2) return U2();
    var n2 = In(t3, e2);
    return t3.ba && t3.m ? n2 = t3.h.subarray(n2, n2 + e2) : (t3 = t3.h, n2 = n2 === (e2 = n2 + e2) ? new Uint8Array(0) : It2 ? t3.slice(n2, e2) : new Uint8Array(t3.subarray(n2, e2))), 0 == n2.length ? U2() : new N2(n2, C2);
  }
  ye2.prototype.toJSON = void 0, ye2.prototype.Ia = ut2;
  var Pn = [];
  function On2(t3) {
    var e2 = t3.g;
    if (e2.g == e2.l) return false;
    t3.l = t3.g.g;
    var n2 = kn(t3.g);
    if (e2 = n2 >>> 3, !((n2 &= 7) >= 0 && n2 <= 5)) throw _n2(n2, t3.l);
    if (e2 < 1) throw Error(`Invalid field number: ${e2} (at position ${t3.l})`);
    return t3.m = e2, t3.h = n2, true;
  }
  function Cn(t3) {
    switch (t3.h) {
      case 0:
        0 != t3.h ? Cn(t3) : An(t3.g);
        break;
      case 1:
        Fn2(t3 = t3.g, t3.g + 8);
        break;
      case 2:
        if (2 != t3.h) Cn(t3);
        else {
          var e2 = kn(t3.g);
          Fn2(t3 = t3.g, t3.g + e2);
        }
        break;
      case 5:
        Fn2(t3 = t3.g, t3.g + 4);
        break;
      case 3:
        for (e2 = t3.m; ; ) {
          if (!On2(t3)) throw Error("Unmatched start-group tag: stream EOF");
          if (4 == t3.h) {
            if (t3.m != e2) throw Error("Unmatched end-group tag");
            break;
          }
          Cn(t3);
        }
        break;
      default:
        throw _n2(t3.h, t3.l);
    }
  }
  function Un(t3, e2, n2) {
    const r2 = t3.g.l, i2 = kn(t3.g), s2 = t3.g.g + i2;
    let o2 = s2 - r2;
    if (o2 <= 0 && (t3.g.l = s2, n2(e2, t3, void 0, void 0, void 0), o2 = s2 - t3.g.g), o2) throw Error(`Message parsing ended unexpectedly. Expected to read ${i2} bytes, instead read ${i2 - o2} bytes, either the data ended unexpectedly or the message misreported its own length`);
    return t3.g.g = s2, t3.g.l = r2, e2;
  }
  function Dn(t3) {
    var o2 = kn(t3.g), a2 = In(t3 = t3.g, o2);
    if (t3 = t3.h, s) {
      var c2, h2 = t3;
      (c2 = i) || (c2 = i = new TextDecoder("utf-8", { fatal: true })), o2 = a2 + o2, h2 = 0 === a2 && o2 === h2.length ? h2 : h2.subarray(a2, o2);
      try {
        var u3 = c2.decode(h2);
      } catch (t4) {
        if (void 0 === r) {
          try {
            c2.decode(new Uint8Array([128]));
          } catch (t5) {
          }
          try {
            c2.decode(new Uint8Array([97])), r = true;
          } catch (t5) {
            r = false;
          }
        }
        throw !r && (i = void 0), t4;
      }
    } else {
      o2 = (u3 = a2) + o2, a2 = [];
      let r2, i2 = null;
      for (; u3 < o2; ) {
        var l = t3[u3++];
        l < 128 ? a2.push(l) : l < 224 ? u3 >= o2 ? e() : (r2 = t3[u3++], l < 194 || 128 != (192 & r2) ? (u3--, e()) : a2.push((31 & l) << 6 | 63 & r2)) : l < 240 ? u3 >= o2 - 1 ? e() : (r2 = t3[u3++], 128 != (192 & r2) || 224 === l && r2 < 160 || 237 === l && r2 >= 160 || 128 != (192 & (c2 = t3[u3++])) ? (u3--, e()) : a2.push((15 & l) << 12 | (63 & r2) << 6 | 63 & c2)) : l <= 244 ? u3 >= o2 - 2 ? e() : (r2 = t3[u3++], 128 != (192 & r2) || r2 - 144 + (l << 28) >> 30 != 0 || 128 != (192 & (c2 = t3[u3++])) || 128 != (192 & (h2 = t3[u3++])) ? (u3--, e()) : (l = (7 & l) << 18 | (63 & r2) << 12 | (63 & c2) << 6 | 63 & h2, l -= 65536, a2.push(55296 + (l >> 10 & 1023), 56320 + (1023 & l)))) : e(), a2.length >= 8192 && (i2 = n(i2, a2), a2.length = 0);
      }
      u3 = n(i2, a2);
    }
    return u3;
  }
  function Nn2(t3) {
    const e2 = kn(t3.g);
    return Mn2(t3.g, e2);
  }
  function Bn2(t3, e2, n2) {
    var r2 = kn(t3.g);
    for (r2 = t3.g.g + r2; t3.g.g < r2; ) n2.push(e2(t3.g));
  }
  var Gn2 = [];
  function jn2(t3) {
    return t3;
  }
  var Vn2;
  function Xn2(t3, e2, n2) {
    e2.g ? e2.m(t3, e2.g, e2.h, n2) : e2.m(t3, e2.h, n2);
  }
  var Hn2 = class {
    constructor(t3, e2) {
      this.u = Ie(t3, e2);
    }
    toJSON() {
      const t3 = !Vn2;
      try {
        return t3 && (Vn2 = Re2), Wn2(this);
      } finally {
        t3 && (Vn2 = void 0);
      }
    }
    l() {
      var t3 = go2;
      return t3.g ? t3.l(this, t3.g, t3.h, true) : t3.l(this, t3.h, t3.defaultValue, true);
    }
    clone() {
      const t3 = this.u;
      return new this.constructor(Pe(t3, 0 | t3[Z], false));
    }
    N() {
      return !!(2 & (0 | this.u[Z]));
    }
  };
  function Wn2(t3) {
    var e2 = t3.u;
    {
      e2 = (t3 = Vn2(e2)) !== e2;
      let h2 = t3.length;
      if (h2) {
        var n2 = t3[h2 - 1], r2 = dt2(n2);
        r2 ? h2-- : n2 = void 0;
        var i2 = t3;
        if (r2) {
          t: {
            var s2, o2 = n2, a2 = false;
            if (o2) for (let t4 in o2) isNaN(+t4) ? (s2 ??= {})[t4] = o2[t4] : (r2 = o2[t4], Array.isArray(r2) && (pt2(r2) || lt2(r2) && 0 === r2.size) && (r2 = null), null == r2 && (a2 = true), null != r2 && ((s2 ??= {})[t4] = r2));
            if (a2 || (s2 = o2), s2) for (let t4 in s2) {
              a2 = s2;
              break t;
            }
            a2 = null;
          }
          o2 = null == a2 ? null != n2 : a2 !== n2;
        }
        for (; h2 > 0 && (null == (s2 = i2[h2 - 1]) || pt2(s2) || lt2(s2) && 0 === s2.size); h2--) var c2 = true;
        (i2 !== t3 || o2 || c2) && (e2 ? (c2 || o2 || a2) && (i2.length = h2) : i2 = Array.prototype.slice.call(i2, 0, h2), a2 && i2.push(a2)), c2 = i2;
      } else c2 = t3;
    }
    return c2;
  }
  function zn2(t3) {
    return t3 ? /^\d+$/.test(t3) ? (Vt2(t3), new Kn2(Pt2, Ot2)) : null : Yn2 ||= new Kn2(0, 0);
  }
  Hn2.prototype.W = ht2, Hn2.prototype.toString = function() {
    try {
      return Vn2 = jn2, Wn2(this).toString();
    } finally {
      Vn2 = void 0;
    }
  };
  var Kn2 = class {
    constructor(t3, e2) {
      this.h = t3 >>> 0, this.g = e2 >>> 0;
    }
  };
  var Yn2;
  function $n2(t3) {
    return t3 ? /^-?\d+$/.test(t3) ? (Vt2(t3), new qn2(Pt2, Ot2)) : null : Jn2 ||= new qn2(0, 0);
  }
  var qn2 = class {
    constructor(t3, e2) {
      this.h = t3 >>> 0, this.g = e2 >>> 0;
    }
  };
  var Jn2;
  function Zn(t3, e2, n2) {
    for (; n2 > 0 || e2 > 127; ) t3.g.push(127 & e2 | 128), e2 = (e2 >>> 7 | n2 << 25) >>> 0, n2 >>>= 7;
    t3.g.push(e2);
  }
  function Qn2(t3, e2) {
    for (; e2 > 127; ) t3.g.push(127 & e2 | 128), e2 >>>= 7;
    t3.g.push(e2);
  }
  function tr2(t3, e2) {
    if (e2 >= 0) Qn2(t3, e2);
    else {
      for (let n2 = 0; n2 < 9; n2++) t3.g.push(127 & e2 | 128), e2 >>= 7;
      t3.g.push(1);
    }
  }
  function er2(t3, e2) {
    t3.g.push(e2 >>> 0 & 255), t3.g.push(e2 >>> 8 & 255), t3.g.push(e2 >>> 16 & 255), t3.g.push(e2 >>> 24 & 255);
  }
  function nr2(t3, e2) {
    0 !== e2.length && (t3.l.push(e2), t3.h += e2.length);
  }
  function rr2(t3, e2, n2) {
    Qn2(t3.g, 8 * e2 + n2);
  }
  function ir2(t3, e2) {
    return rr2(t3, e2, 2), e2 = t3.g.end(), nr2(t3, e2), e2.push(t3.h), e2;
  }
  function sr2(t3, e2) {
    var n2 = e2.pop();
    for (n2 = t3.h + t3.g.length() - n2; n2 > 127; ) e2.push(127 & n2 | 128), n2 >>>= 7, t3.h++;
    e2.push(n2), t3.h++;
  }
  function or2(t3, e2, n2) {
    rr2(t3, e2, 2), Qn2(t3.g, n2.length), nr2(t3, t3.g.end()), nr2(t3, n2);
  }
  function ar2(t3, e2, n2, r2) {
    null != n2 && (e2 = ir2(t3, e2), r2(n2, t3), sr2(t3, e2));
  }
  function cr2() {
    const t3 = class {
      constructor() {
        throw Error();
      }
    };
    return Object.setPrototypeOf(t3, t3.prototype), t3;
  }
  var hr2 = cr2();
  var ur2 = cr2();
  var lr2 = cr2();
  var dr2 = cr2();
  var fr2 = cr2();
  var pr2 = cr2();
  var gr2 = cr2();
  var mr2 = cr2();
  var yr2 = cr2();
  var _r2 = class {
    constructor(t3, e2, n2) {
      this.g = t3, this.h = e2, t3 = hr2, this.l = !!t3 && n2 === t3 || false;
    }
  };
  function vr2(t3, e2) {
    return new _r2(t3, e2, hr2);
  }
  function Er2(t3, e2, n2, r2, i2) {
    ar2(t3, n2, Ir2(e2, r2), i2);
  }
  var wr2 = vr2(function(t3, e2, n2, r2, i2) {
    return 2 === t3.h && (Un(t3, Qe2(e2, r2, n2), i2), true);
  }, Er2);
  var Tr2 = vr2(function(t3, e2, n2, r2, i2) {
    return 2 === t3.h && (Un(t3, Qe2(e2, r2, n2, true), i2), true);
  }, Er2);
  var Ar2 = Symbol();
  var br2 = Symbol();
  var kr2 = Symbol();
  var Sr2 = Symbol();
  var xr2;
  var Lr2;
  function Rr2(t3, e2, n2, r2) {
    var i2 = r2[t3];
    if (i2) return i2;
    (i2 = {}).Pa = r2, i2.V = function(t4) {
      switch (typeof t4) {
        case "boolean":
          return Te2 ||= [0, void 0, true];
        case "number":
          return t4 > 0 ? void 0 : 0 === t4 ? Ae2 ||= [0, void 0] : [-t4, void 0];
        case "string":
          return [0, t4];
        case "object":
          return t4;
      }
    }(r2[0]);
    var s2 = r2[1];
    let o2 = 1;
    s2 && s2.constructor === Object && (i2.ga = s2, "function" == typeof (s2 = r2[++o2]) && (i2.la = true, xr2 ??= s2, Lr2 ??= r2[o2 + 1], s2 = r2[o2 += 2]));
    const a2 = {};
    for (; s2 && Array.isArray(s2) && s2.length && "number" == typeof s2[0] && s2[0] > 0; ) {
      for (var c2 = 0; c2 < s2.length; c2++) a2[s2[c2]] = s2;
      s2 = r2[++o2];
    }
    for (c2 = 1; void 0 !== s2; ) {
      let t4;
      "number" == typeof s2 && (c2 += s2, s2 = r2[++o2]);
      var h2 = void 0;
      if (s2 instanceof _r2 ? t4 = s2 : (t4 = wr2, o2--), t4?.l) {
        s2 = r2[++o2], h2 = r2;
        var u3 = o2;
        "function" == typeof s2 && (s2 = s2(), h2[u3] = s2), h2 = s2;
      }
      for (u3 = c2 + 1, "number" == typeof (s2 = r2[++o2]) && s2 < 0 && (u3 -= s2, s2 = r2[++o2]); c2 < u3; c2++) {
        const r3 = a2[c2];
        h2 ? n2(i2, c2, t4, h2, r3) : e2(i2, c2, t4, r3);
      }
    }
    return r2[t3] = i2;
  }
  function Fr2(t3) {
    return Array.isArray(t3) ? t3[0] instanceof _r2 ? t3 : [Tr2, t3] : [t3, void 0];
  }
  function Ir2(t3, e2) {
    return t3 instanceof Hn2 ? t3.u : Array.isArray(t3) ? Fe2(t3, e2, false) : void 0;
  }
  function Mr2(t3, e2, n2, r2) {
    const i2 = n2.g;
    t3[e2] = r2 ? (t4, e3, n3) => i2(t4, e3, n3, r2) : i2;
  }
  function Pr2(t3, e2, n2, r2, i2) {
    const s2 = n2.g;
    let o2, a2;
    t3[e2] = (t4, e3, n3) => s2(t4, e3, n3, a2 ||= Rr2(br2, Mr2, Pr2, r2).V, o2 ||= Or2(r2), i2);
  }
  function Or2(t3) {
    let e2 = t3[kr2];
    if (null != e2) return e2;
    const n2 = Rr2(br2, Mr2, Pr2, t3);
    return e2 = n2.la ? (t4, e3) => xr2(t4, e3, n2) : (t4, e3) => {
      const r2 = 0 | t4[Z];
      for (; On2(e3) && 4 != e3.h; ) {
        var i2 = e3.m, s2 = n2[i2];
        if (null == s2) {
          var o2 = n2.ga;
          o2 && (o2 = o2[i2]) && (null != (o2 = Cr2(o2)) && (s2 = n2[i2] = o2));
        }
        null != s2 && s2(e3, t4, i2) || (i2 = (s2 = e3).l, Cn(s2), s2.fa ? s2 = void 0 : (o2 = s2.g.g - i2, s2.g.g = i2, s2 = Mn2(s2.g, o2)), i2 = t4, s2 && ((o2 = i2[J]) ? o2.push(s2) : i2[J] = [s2]));
      }
      return 16384 & r2 && rt(t4), true;
    }, t3[kr2] = e2;
  }
  function Cr2(t3) {
    const e2 = (t3 = Fr2(t3))[0].g;
    if (t3 = t3[1]) {
      const n2 = Or2(t3), r2 = Rr2(br2, Mr2, Pr2, t3).V;
      return (t4, i2, s2) => e2(t4, i2, s2, r2, n2);
    }
    return e2;
  }
  function Ur2(t3, e2, n2) {
    t3[e2] = n2.h;
  }
  function Dr2(t3, e2, n2, r2) {
    let i2, s2;
    const o2 = n2.h;
    t3[e2] = (t4, e3, n3) => o2(t4, e3, n3, s2 ||= Rr2(Ar2, Ur2, Dr2, r2).V, i2 ||= Nr2(r2));
  }
  function Nr2(t3) {
    let e2 = t3[Sr2];
    if (!e2) {
      const n2 = Rr2(Ar2, Ur2, Dr2, t3);
      e2 = (t4, e3) => Br2(t4, e3, n2), t3[Sr2] = e2;
    }
    return e2;
  }
  function Br2(t3, e2, n2) {
    for (var r2 = 0 | t3[Z], i2 = 512 & r2 ? 0 : -1, s2 = t3.length, o2 = 512 & r2 ? 1 : 0, a2 = s2 + (256 & r2 ? -1 : 0); o2 < a2; o2++) {
      const r3 = t3[o2];
      if (null == r3) continue;
      const s3 = o2 - i2, a3 = Gr2(n2, s3);
      a3 && a3(e2, r3, s3);
    }
    if (256 & r2) {
      r2 = t3[s2 - 1];
      for (const t4 in r2) i2 = +t4, Number.isNaN(i2) || null != (s2 = r2[i2]) && (a2 = Gr2(n2, i2)) && a2(e2, s2, i2);
    }
    if (t3 = _t(t3)) for (nr2(e2, e2.g.end()), n2 = 0; n2 < t3.length; n2++) nr2(e2, D2(t3[n2]) || new Uint8Array(0));
  }
  function Gr2(t3, e2) {
    var n2 = t3[e2];
    if (n2) return n2;
    if ((n2 = t3.ga) && (n2 = n2[e2])) {
      var r2 = (n2 = Fr2(n2))[0].h;
      if (n2 = n2[1]) {
        const e3 = Nr2(n2), i2 = Rr2(Ar2, Ur2, Dr2, n2).V;
        n2 = t3.la ? Lr2(i2, e3) : (t4, n3, s2) => r2(t4, n3, s2, i2, e3);
      } else n2 = r2;
      return t3[e2] = n2;
    }
  }
  function jr2(t3, e2) {
    if (Array.isArray(e2)) {
      var n2 = 0 | e2[Z];
      if (4 & n2) return e2;
      for (var r2 = 0, i2 = 0; r2 < e2.length; r2++) {
        const n3 = t3(e2[r2]);
        null != n3 && (e2[i2++] = n3);
      }
      return i2 < r2 && (e2.length = i2), nt(e2, -12289 & (5 | n2)), 2 & n2 && Object.freeze(e2), e2;
    }
  }
  function Vr2(t3, e2, n2) {
    return new _r2(t3, e2, n2);
  }
  function Xr2(t3, e2, n2) {
    return new _r2(t3, e2, n2);
  }
  function Hr2(t3, e2, n2) {
    Ne2(t3, 0 | t3[Z], e2, n2);
  }
  var Wr2 = vr2(function(t3, e2, n2, r2, i2) {
    return 2 === t3.h && (t3 = Un(t3, Fe2([void 0, void 0], r2, true), i2), mt2(r2 = 0 | e2[Z]), (i2 = Ue2(e2, r2, n2)) instanceof ye2 ? 0 != (2 & i2.L) ? ((i2 = i2.X()).push(t3), Ne2(e2, r2, n2, i2)) : i2.Na(t3) : Array.isArray(i2) ? (2 & (0 | i2[Z]) && Ne2(e2, r2, n2, i2 = ze(i2)), i2.push(t3)) : Ne2(e2, r2, n2, [t3]), true);
  }, function(t3, e2, n2, r2, i2) {
    if (e2 instanceof ye2) e2.forEach((e3, s2) => {
      ar2(t3, n2, Fe2([s2, e3], r2, false), i2);
    });
    else if (Array.isArray(e2)) for (let s2 = 0; s2 < e2.length; s2++) {
      const o2 = e2[s2];
      Array.isArray(o2) && ar2(t3, n2, Fe2(o2, r2, false), i2);
    }
  });
  function zr2(t3, e2, n2) {
    if (e2 = function(t4) {
      if (null == t4) return t4;
      const e3 = typeof t4;
      if ("bigint" === e3) return String(Ht2(64, t4));
      if (Zt(t4)) {
        if ("string" === e3) return re2(t4);
        if ("number" === e3) return ne2(t4);
      }
    }(e2), null != e2) {
      if ("string" == typeof e2) $n2(e2);
      if (null != e2) switch (rr2(t3, n2, 0), typeof e2) {
        case "number":
          t3 = t3.g, Ut2(e2), Zn(t3, Pt2, Ot2);
          break;
        case "bigint":
          n2 = BigInt.asUintN(64, e2), n2 = new qn2(Number(n2 & BigInt(4294967295)), Number(n2 >> BigInt(32))), Zn(t3.g, n2.h, n2.g);
          break;
        default:
          n2 = $n2(e2), Zn(t3.g, n2.h, n2.g);
      }
    }
  }
  function Kr2(t3, e2, n2) {
    null != (e2 = Qt2(e2)) && null != e2 && (rr2(t3, n2, 0), tr2(t3.g, e2));
  }
  function Yr2(t3, e2, n2) {
    null != (e2 = qt2(e2)) && (rr2(t3, n2, 0), t3.g.g.push(e2 ? 1 : 0));
  }
  function $r2(t3, e2, n2) {
    null != (e2 = ce2(e2)) && or2(t3, n2, c(e2));
  }
  function qr2(t3, e2, n2, r2, i2) {
    ar2(t3, n2, Ir2(e2, r2), i2);
  }
  function Jr2(t3, e2, n2) {
    null != (e2 = null == e2 || "string" == typeof e2 || O2(e2) || e2 instanceof N2 ? e2 : void 0) && or2(t3, n2, wn2(e2).buffer);
  }
  function Zr2(t3, e2, n2) {
    return (5 === t3.h || 2 === t3.h) && (e2 = Ye(e2, 0 | e2[Z], n2, false, false), 2 == t3.h ? Bn2(t3, xn2, e2) : e2.push(xn2(t3.g)), true);
  }
  var Qr2 = Vr2(function(t3, e2, n2) {
    if (1 !== t3.h) return false;
    var r2 = t3.g;
    t3 = Sn2(r2);
    const i2 = Sn2(r2);
    r2 = 2 * (i2 >> 31) + 1;
    const s2 = i2 >>> 20 & 2047;
    return t3 = 4294967296 * (1048575 & i2) + t3, Hr2(e2, n2, 2047 == s2 ? t3 ? NaN : r2 * (1 / 0) : 0 == s2 ? 5e-324 * r2 * t3 : r2 * Math.pow(2, s2 - 1075) * (t3 + 4503599627370496)), true;
  }, function(t3, e2, n2) {
    null != (e2 = $t2(e2)) && (rr2(t3, n2, 1), t3 = t3.g, (n2 = Mt2 ||= new DataView(new ArrayBuffer(8))).setFloat64(0, +e2, true), Pt2 = n2.getUint32(0, true), Ot2 = n2.getUint32(4, true), er2(t3, Pt2), er2(t3, Ot2));
  }, cr2());
  var ti = Vr2(function(t3, e2, n2) {
    return 5 === t3.h && (Hr2(e2, n2, xn2(t3.g)), true);
  }, function(t3, e2, n2) {
    null != (e2 = $t2(e2)) && (rr2(t3, n2, 5), t3 = t3.g, Dt2(e2), er2(t3, Pt2));
  }, gr2);
  var ei = Xr2(Zr2, function(t3, e2, n2) {
    if (null != (e2 = jr2($t2, e2))) for (let o2 = 0; o2 < e2.length; o2++) {
      var r2 = t3, i2 = n2, s2 = e2[o2];
      null != s2 && (rr2(r2, i2, 5), r2 = r2.g, Dt2(s2), er2(r2, Pt2));
    }
  }, gr2);
  var ni2 = Xr2(Zr2, function(t3, e2, n2) {
    if (null != (e2 = jr2($t2, e2)) && e2.length) {
      rr2(t3, n2, 2), Qn2(t3.g, 4 * e2.length);
      for (let r2 = 0; r2 < e2.length; r2++) n2 = t3.g, Dt2(e2[r2]), er2(n2, Pt2);
    }
  }, gr2);
  var ri2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, Tn2(t3.g, Bt2)), true);
  }, zr2, pr2);
  var ii2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, 0 === (t3 = Tn2(t3.g, Bt2)) ? void 0 : t3), true);
  }, zr2, pr2);
  var si2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, Tn2(t3.g, Nt2)), true);
  }, function(t3, e2, n2) {
    if (null != (e2 = se2(e2))) {
      if ("string" == typeof e2) zn2(e2);
      if (null != e2) switch (rr2(t3, n2, 0), typeof e2) {
        case "number":
          t3 = t3.g, Ut2(e2), Zn(t3, Pt2, Ot2);
          break;
        case "bigint":
          n2 = BigInt.asUintN(64, e2), n2 = new Kn2(Number(n2 & BigInt(4294967295)), Number(n2 >> BigInt(32))), Zn(t3.g, n2.h, n2.g);
          break;
        default:
          n2 = zn2(e2), Zn(t3.g, n2.h, n2.g);
      }
    }
  }, cr2());
  var oi2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, bn2(t3.g)), true);
  }, Kr2, dr2);
  var ai2 = Xr2(function(t3, e2, n2) {
    return (0 === t3.h || 2 === t3.h) && (e2 = Ye(e2, 0 | e2[Z], n2, false, false), 2 == t3.h ? Bn2(t3, bn2, e2) : e2.push(bn2(t3.g)), true);
  }, function(t3, e2, n2) {
    if (null != (e2 = jr2(Qt2, e2)) && e2.length) {
      n2 = ir2(t3, n2);
      for (let n3 = 0; n3 < e2.length; n3++) tr2(t3.g, e2[n3]);
      sr2(t3, n2);
    }
  }, dr2);
  var ci2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, 0 === (t3 = bn2(t3.g)) ? void 0 : t3), true);
  }, Kr2, dr2);
  var hi2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, An(t3.g)), true);
  }, Yr2, ur2);
  var ui2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, false === (t3 = An(t3.g)) ? void 0 : t3), true);
  }, Yr2, ur2);
  var li2 = Xr2(function(t3, e2, n2) {
    return 2 === t3.h && (t3 = Dn(t3), Ye(e2, 0 | e2[Z], n2, false).push(t3), true);
  }, function(t3, e2, n2) {
    if (null != (e2 = jr2(ce2, e2))) for (let o2 = 0; o2 < e2.length; o2++) {
      var r2 = t3, i2 = n2, s2 = e2[o2];
      null != s2 && or2(r2, i2, c(s2));
    }
  }, lr2);
  var di2 = Vr2(function(t3, e2, n2) {
    return 2 === t3.h && (Hr2(e2, n2, "" === (t3 = Dn(t3)) ? void 0 : t3), true);
  }, $r2, lr2);
  var fi2 = Vr2(function(t3, e2, n2) {
    return 2 === t3.h && (Hr2(e2, n2, Dn(t3)), true);
  }, $r2, lr2);
  var pi2 = function(t3, e2, n2 = hr2) {
    return new _r2(t3, e2, n2);
  }(function(t3, e2, n2, r2, i2) {
    return 2 === t3.h && (r2 = Fe2(void 0, r2, true), Ye(e2, 0 | e2[Z], n2, true).push(r2), Un(t3, r2, i2), true);
  }, function(t3, e2, n2, r2, i2) {
    if (Array.isArray(e2)) for (let s2 = 0; s2 < e2.length; s2++) qr2(t3, e2[s2], n2, r2, i2);
  });
  var gi2 = vr2(function(t3, e2, n2, r2, i2, s2) {
    return 2 === t3.h && (Je2(e2, 0 | e2[Z], s2, n2), Un(t3, e2 = Qe2(e2, r2, n2), i2), true);
  }, qr2);
  var mi2 = Vr2(function(t3, e2, n2) {
    return 2 === t3.h && (Hr2(e2, n2, Nn2(t3)), true);
  }, Jr2, mr2);
  var yi2 = Xr2(function(t3, e2, n2) {
    return (0 === t3.h || 2 === t3.h) && (e2 = Ye(e2, 0 | e2[Z], n2, false, false), 2 == t3.h ? Bn2(t3, kn, e2) : e2.push(kn(t3.g)), true);
  }, function(t3, e2, n2) {
    if (null != (e2 = jr2(te2, e2))) for (let o2 = 0; o2 < e2.length; o2++) {
      var r2 = t3, i2 = n2, s2 = e2[o2];
      null != s2 && (rr2(r2, i2, 0), Qn2(r2.g, s2));
    }
  }, fr2);
  var _i2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, 0 === (t3 = kn(t3.g)) ? void 0 : t3), true);
  }, function(t3, e2, n2) {
    null != (e2 = te2(e2)) && null != e2 && (rr2(t3, n2, 0), Qn2(t3.g, e2));
  }, fr2);
  var vi2 = Vr2(function(t3, e2, n2) {
    return 0 === t3.h && (Hr2(e2, n2, bn2(t3.g)), true);
  }, function(t3, e2, n2) {
    null != (e2 = Qt2(e2)) && (e2 = parseInt(e2, 10), rr2(t3, n2, 0), tr2(t3.g, e2));
  }, yr2);
  var Ei2 = class {
    constructor(t3, e2) {
      this.h = t3, this.g = e2, this.l = en2, this.m = sn, this.defaultValue = void 0;
    }
  };
  function wi(t3, e2) {
    return new Ei2(t3, e2);
  }
  function Ti2(t3, e2) {
    return (n2, r2) => {
      if (Gn2.length) {
        const t4 = Gn2.pop();
        t4.o(r2), Rn(t4.g, n2, r2), n2 = t4;
      } else n2 = new class {
        constructor(t4, e3) {
          if (Pn.length) {
            const n3 = Pn.pop();
            Rn(n3, t4, e3), t4 = n3;
          } else t4 = new class {
            constructor(t5, e4) {
              this.h = null, this.m = false, this.g = this.l = this.j = 0, Rn(this, t5, e4);
            }
            clear() {
              this.h = null, this.m = false, this.g = this.l = this.j = 0, this.ba = false;
            }
          }(t4, e3);
          this.g = t4, this.l = this.g.g, this.h = this.m = -1, this.o(e3);
        }
        o({ fa: t4 = false } = {}) {
          this.fa = t4;
        }
      }(n2, r2);
      try {
        const r3 = new t3(), s2 = r3.u;
        Or2(e2)(s2, n2);
        var i2 = r3;
      } finally {
        n2.g.clear(), n2.m = -1, n2.h = -1, Gn2.length < 100 && Gn2.push(n2);
      }
      return i2;
    };
  }
  function Ai(t3) {
    return function() {
      const e2 = new class {
        constructor() {
          this.l = [], this.h = 0, this.g = new class {
            constructor() {
              this.g = [];
            }
            length() {
              return this.g.length;
            }
            end() {
              const t4 = this.g;
              return this.g = [], t4;
            }
          }();
        }
      }();
      Br2(this.u, e2, Rr2(Ar2, Ur2, Dr2, t3)), nr2(e2, e2.g.end());
      const n2 = new Uint8Array(e2.h), r2 = e2.l, i2 = r2.length;
      let s2 = 0;
      for (let t4 = 0; t4 < i2; t4++) {
        const e3 = r2[t4];
        n2.set(e3, s2), s2 += e3.length;
      }
      return e2.l = [n2], n2;
    };
  }
  var bi2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var ki2 = [0, di2, Vr2(function(t3, e2, n2) {
    return 2 === t3.h && (Hr2(e2, n2, (t3 = Nn2(t3)) === U2() ? void 0 : t3), true);
  }, function(t3, e2, n2) {
    if (null != e2) {
      if (e2 instanceof Hn2) {
        const r2 = e2.Ra;
        return void (r2 && (e2 = r2(e2), null != e2 && or2(t3, n2, wn2(e2).buffer)));
      }
      if (Array.isArray(e2)) return;
    }
    Jr2(t3, e2, n2);
  }, mr2)];
  var Si2;
  var xi2 = globalThis.trustedTypes;
  function Li2(t3) {
    void 0 === Si2 && (Si2 = function() {
      let t4 = null;
      if (!xi2) return t4;
      try {
        const e3 = (t5) => t5;
        t4 = xi2.createPolicy("goog#html", { createHTML: e3, createScript: e3, createScriptURL: e3 });
      } catch (t5) {
      }
      return t4;
    }());
    var e2 = Si2;
    return new class {
      constructor(t4) {
        this.g = t4;
      }
      toString() {
        return this.g + "";
      }
    }(e2 ? e2.createScriptURL(t3) : t3);
  }
  function Ri2(t3, ...e2) {
    if (0 === e2.length) return Li2(t3[0]);
    let n2 = t3[0];
    for (let r2 = 0; r2 < e2.length; r2++) n2 += encodeURIComponent(e2[r2]) + t3[r2 + 1];
    return Li2(n2);
  }
  var Fi2 = [0, oi2, vi2, hi2, -1, ai2, vi2, -1];
  var Ii2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Mi2 = [0, hi2, fi2, hi2, vi2, -1, Xr2(function(t3, e2, n2) {
    return (0 === t3.h || 2 === t3.h) && (e2 = Ye(e2, 0 | e2[Z], n2, false, false), 2 == t3.h ? Bn2(t3, Ln, e2) : e2.push(bn2(t3.g)), true);
  }, function(t3, e2, n2) {
    if (null != (e2 = jr2(Qt2, e2)) && e2.length) {
      n2 = ir2(t3, n2);
      for (let n3 = 0; n3 < e2.length; n3++) tr2(t3.g, e2[n3]);
      sr2(t3, n2);
    }
  }, yr2), fi2, -1, [0, hi2, -1], vi2, hi2, -1];
  var Pi2 = [0, fi2, -2];
  var Oi2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ci2 = [0];
  var Ui2 = [0, oi2, hi2, 1, hi2, -3];
  var Di2 = class extends Hn2 {
    constructor(t3) {
      super(t3, 2);
    }
  };
  var Ni2 = {};
  Ni2[336783863] = [0, fi2, hi2, -1, oi2, [0, [1, 2, 3, 4, 5, 6, 7, 8], gi2, Ci2, gi2, Mi2, gi2, Pi2, gi2, Ui2, gi2, Fi2, gi2, [0, fi2, -2], gi2, [0, fi2, vi2], gi2, [0, vi2, fi2]], [0, fi2], hi2, [0, [1, 3], [2, 4], gi2, [0, ai2], -1, gi2, [0, li2], -1, pi2, [0, fi2, -1]], fi2];
  var Bi2 = [0, ii2, -1, ui2, -3, ii2, ai2, di2, ci2, ii2, -1, ui2, ci2, ui2, -2, di2];
  function Gi2(t3, e2) {
    Ke2(t3, 2, ae2(e2), "");
  }
  function ji2(t3, e2) {
    yn2(t3, 3, e2);
  }
  function Vi2(t3, e2) {
    yn2(t3, 4, e2);
  }
  var Xi2 = class extends Hn2 {
    constructor(t3) {
      super(t3, 500);
    }
    o(t3) {
      return sn(this, 0, 7, t3);
    }
  };
  var Hi2 = [-1, {}];
  var Wi2 = [0, fi2, 1, Hi2];
  var zi2 = [0, fi2, li2, Hi2];
  function Ki2(t3, e2) {
    hn(t3, 1, Xi2, e2);
  }
  function Yi2(t3, e2) {
    yn2(t3, 10, e2);
  }
  function $i2(t3, e2) {
    yn2(t3, 15, e2);
  }
  var qi2 = class extends Hn2 {
    constructor(t3) {
      super(t3, 500);
    }
    o(t3) {
      return sn(this, 0, 1001, t3);
    }
  };
  var Ji2 = [-500, pi2, [-500, di2, -1, li2, -3, [-2, Ni2, hi2], pi2, ki2, ci2, -1, Wi2, zi2, pi2, [0, di2, ui2], di2, Bi2, ci2, li2, 987, li2], 4, pi2, [-500, fi2, -1, [-1, {}], 998, fi2], pi2, [-500, fi2, li2, -1, [-2, {}, hi2], 997, li2, -1], ci2, pi2, [-500, fi2, li2, Hi2, 998, li2], li2, ci2, Wi2, zi2, pi2, [0, di2, -1, Hi2], li2, -2, Bi2, di2, -1, ui2, [0, ui2, _i2], 978, Hi2, pi2, ki2];
  qi2.prototype.g = Ai(Ji2);
  var Zi2 = Ti2(qi2, Ji2);
  var Qi2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var ts2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    g() {
      return rn(this, Qi2, 1);
    }
  };
  var es2 = [0, pi2, [0, oi2, ti, fi2, -1]];
  var ns2 = Ti2(ts2, es2);
  var rs = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var is2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var ss = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    h() {
      return en2(this, rs, 2);
    }
    g() {
      return rn(this, is2, 5);
    }
  };
  var os2 = Ti2(class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  }, [0, li2, ai2, ni2, [0, vi2, [0, oi2, -3], [0, ti, -3], [0, oi2, -1, [0, pi2, [0, oi2, -2]]], pi2, [0, ti, -1, fi2, ti]], fi2, -1, ri2, pi2, [0, oi2, ti], li2, ri2]);
  var as = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var cs2 = Ti2(class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  }, [0, pi2, [0, ti, -4]]);
  var hs = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var us = Ti2(class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  }, [0, pi2, [0, ti, -4]]);
  var ls2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var ds = [0, oi2, -1, ni2, vi2];
  var fs = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  fs.prototype.g = Ai([0, ti, -4, ri2]);
  var ps = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var gs2 = Ti2(class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  }, [0, pi2, [0, 1, oi2, fi2, es2], ri2]);
  var ms2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var ys2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    oa() {
      const t3 = Ge(this);
      return null == t3 ? U2() : t3;
    }
  };
  var _s2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var vs = [1, 2];
  var Es2 = Ti2(class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  }, [0, pi2, [0, vs, gi2, [0, ni2], gi2, [0, mi2], oi2, fi2], ri2]);
  var ws2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ts2 = [0, fi2, oi2, ti, li2, -1];
  var As2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var bs2 = [0, hi2, -1];
  var ks2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ss2 = [1, 2, 3, 4, 5];
  var xs2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    g() {
      return null != Ge(this);
    }
    h() {
      return null != ln(this, 2);
    }
  };
  var Ls2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    g() {
      return qt2(Ce(this, 2)) ?? false;
    }
  };
  var Rs2 = [0, mi2, fi2, [0, oi2, ri2, -1], [0, si2, ri2]];
  var Fs2 = [0, Rs2, hi2, [0, Ss2, gi2, Ui2, gi2, Mi2, gi2, Fi2, gi2, Ci2, gi2, Pi2], vi2];
  var Is2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ms2 = [0, Fs2, ti, -1, oi2];
  var Ps2 = wi(502141897, Is2);
  Ni2[502141897] = Ms2;
  var Os2 = Ti2(class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  }, [0, [0, vi2, -1, ei, yi2], ds]);
  var Cs2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Us2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ds2 = [0, Fs2, ti, [0, Fs2], hi2];
  var Ns2 = [0, Fs2, Ms2, Ds2, ti, [0, [0, Rs2]]];
  var Bs2 = wi(508968150, Us2);
  Ni2[508968150] = Ns2, Ni2[508968149] = Ds2;
  var Gs2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var js2 = wi(513916220, Gs2);
  Ni2[513916220] = [0, Fs2, Ns2, oi2];
  var Vs2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    h() {
      return en2(this, ws2, 2);
    }
    g() {
      De2(this, 2);
    }
  };
  var Xs2 = [0, Fs2, Ts2];
  Ni2[478825465] = Xs2;
  var Hs2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ws2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var zs2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ks2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Ys2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var $s2 = [0, Fs2, [0, Fs2], Xs2, -1];
  var qs2 = [0, Fs2, ti, oi2];
  var Js2 = [0, Fs2, ti];
  var Zs2 = [0, Fs2, qs2, Js2, ti];
  var Qs2 = wi(479097054, Ys2);
  Ni2[479097054] = [0, Fs2, Zs2, $s2], Ni2[463370452] = $s2, Ni2[464864288] = qs2;
  var to2 = wi(462713202, Ks2);
  Ni2[462713202] = Zs2, Ni2[474472470] = Js2;
  var eo2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var no2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var ro2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var io2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var so2 = [0, Fs2, ti, -1, oi2];
  var oo2 = [0, Fs2, ti, hi2];
  io2.prototype.g = Ai([0, Fs2, Js2, [0, Fs2], Ms2, Ds2, so2, oo2]);
  var ao2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var co2 = wi(456383383, ao2);
  Ni2[456383383] = [0, Fs2, Ts2];
  var ho2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var uo2 = wi(476348187, ho2);
  Ni2[476348187] = [0, Fs2, bs2];
  var lo2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var fo2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var po2 = [0, vi2, -1];
  var go2 = wi(458105876, class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
    g() {
      var t3 = this.u;
      const e2 = 0 | t3[Z];
      const n2 = 2 & e2;
      return t3 = function(t4, e3, n3) {
        var r2 = fo2;
        const i2 = 2 & e3;
        let s2 = false;
        if (null == n3) {
          if (i2) return be2();
          n3 = [];
        } else if (n3.constructor === ye2) {
          if (0 == (2 & n3.L) || i2) return n3;
          n3 = n3.X();
        } else Array.isArray(n3) ? s2 = !!(2 & (0 | n3[Z])) : n3 = [];
        if (i2) {
          if (!n3.length) return be2();
          s2 || (s2 = true, rt(n3));
        } else s2 && (s2 = false, n3 = ze(n3));
        return s2 || (64 & (0 | n3[Z]) ? n3[Z] &= -33 : 32 & e3 && et2(n3, 32)), Ne2(t4, e3, 2, r2 = new ye2(n3, r2, ue2, void 0)), r2;
      }(t3, e2, Ue2(t3, e2, 2)), !n2 && fo2 && (t3.ra = true), t3;
    }
  });
  Ni2[458105876] = [0, po2, Wr2, [true, ri2, [0, fi2, -1, li2]]];
  var mo2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var yo2 = wi(458105758, mo2);
  Ni2[458105758] = [0, Fs2, fi2, po2];
  var _o2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var vo2 = wi(443442058, _o2);
  Ni2[443442058] = [0, Fs2, fi2, oi2, ti, li2, -1, hi2, ti], Ni2[514774813] = so2;
  var Eo2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var wo2 = wi(516587230, Eo2);
  function To2(t3, e2) {
    return e2 = e2 ? e2.clone() : new ws2(), void 0 !== t3.displayNamesLocale ? De2(e2, 1, ae2(t3.displayNamesLocale)) : void 0 === t3.displayNamesLocale && De2(e2, 1), void 0 !== t3.maxResults ? pn(e2, 2, t3.maxResults) : "maxResults" in t3 && De2(e2, 2), void 0 !== t3.scoreThreshold ? gn(e2, 3, t3.scoreThreshold) : "scoreThreshold" in t3 && De2(e2, 3), void 0 !== t3.categoryAllowlist ? mn(e2, 4, t3.categoryAllowlist) : "categoryAllowlist" in t3 && De2(e2, 4), void 0 !== t3.categoryDenylist ? mn(e2, 5, t3.categoryDenylist) : "categoryDenylist" in t3 && De2(e2, 5), e2;
  }
  function Ao2(t3, e2 = -1, n2 = "") {
    return { categories: t3.map((t4) => ({ index: un(t4, 1) ?? 0 ?? -1, score: dn(t4, 2) ?? 0, categoryName: ln(t4, 3) ?? "" ?? "", displayName: ln(t4, 4) ?? "" ?? "" })), headIndex: e2, headName: n2 };
  }
  function bo2(t3) {
    var e2 = Ve(t3, 3, $t2, je()), n2 = Ve(t3, 2, Qt2, je()), r2 = Ve(t3, 1, ce2, je()), i2 = Ve(t3, 9, ce2, je());
    const s2 = { categories: [], keypoints: [] };
    for (let t4 = 0; t4 < e2.length; t4++) s2.categories.push({ score: e2[t4], index: n2[t4] ?? -1, categoryName: r2[t4] ?? "", displayName: i2[t4] ?? "" });
    if ((e2 = en2(t3, ss, 4)?.h()) && (s2.boundingBox = { originX: un(e2, 1) ?? 0, originY: un(e2, 2) ?? 0, width: un(e2, 3) ?? 0, height: un(e2, 4) ?? 0, angle: 0 }), en2(t3, ss, 4)?.g().length) for (const e3 of en2(t3, ss, 4).g()) s2.keypoints.push({ x: Be(e3, 1) ?? 0, y: Be(e3, 2) ?? 0, score: Be(e3, 4) ?? 0, label: ln(e3, 3) ?? "" });
    return s2;
  }
  function ko2(t3) {
    const e2 = [];
    for (const n2 of rn(t3, hs, 1)) e2.push({ x: dn(n2, 1) ?? 0, y: dn(n2, 2) ?? 0, z: dn(n2, 3) ?? 0, visibility: dn(n2, 4) ?? 0 });
    return e2;
  }
  function So2(t3) {
    const e2 = [];
    for (const n2 of rn(t3, as, 1)) e2.push({ x: dn(n2, 1) ?? 0, y: dn(n2, 2) ?? 0, z: dn(n2, 3) ?? 0, visibility: dn(n2, 4) ?? 0 });
    return e2;
  }
  function xo2(t3) {
    return Array.from(t3, (t4) => t4 > 127 ? t4 - 256 : t4);
  }
  function Lo2(t3, e2) {
    if (t3.length !== e2.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t3.length} vs. ${e2.length}).`);
    let n2 = 0, r2 = 0, i2 = 0;
    for (let s2 = 0; s2 < t3.length; s2++) n2 += t3[s2] * e2[s2], r2 += t3[s2] * t3[s2], i2 += e2[s2] * e2[s2];
    if (r2 <= 0 || i2 <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
    return n2 / Math.sqrt(r2 * i2);
  }
  var Ro2;
  Ni2[516587230] = [0, Fs2, so2, oo2, ti], Ni2[518928384] = oo2;
  var Fo2 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);
  async function Io2() {
    if (void 0 === Ro2) try {
      await WebAssembly.instantiate(Fo2), Ro2 = true;
    } catch {
      Ro2 = false;
    }
    return Ro2;
  }
  async function Mo2(t3, e2 = Ri2``) {
    const n2 = await Io2() ? "wasm_internal" : "wasm_nosimd_internal";
    return { wasmLoaderPath: `${e2}/${t3}_${n2}.js`, wasmBinaryPath: `${e2}/${t3}_${n2}.wasm` };
  }
  var Po2 = class {
  };
  function Oo2() {
    var t3 = navigator;
    return "undefined" != typeof OffscreenCanvas && (!function(t4 = navigator) {
      return (t4 = t4.userAgent).includes("Safari") && !t4.includes("Chrome");
    }(t3) || !!((t3 = t3.userAgent.match(/Version\/([\d]+).*Safari/)) && t3.length >= 1 && Number(t3[1]) >= 17));
  }
  async function Co2(t3) {
    if ("function" != typeof importScripts) {
      const e2 = document.createElement("script");
      return e2.src = t3.toString(), e2.crossOrigin = "anonymous", new Promise((t4, n2) => {
        e2.addEventListener("load", () => {
          t4();
        }, false), e2.addEventListener("error", (t5) => {
          n2(t5);
        }, false), document.body.appendChild(e2);
      });
    }
    importScripts(t3.toString());
  }
  function Uo2(t3) {
    return void 0 !== t3.videoWidth ? [t3.videoWidth, t3.videoHeight] : void 0 !== t3.naturalWidth ? [t3.naturalWidth, t3.naturalHeight] : void 0 !== t3.displayWidth ? [t3.displayWidth, t3.displayHeight] : [t3.width, t3.height];
  }
  function Do2(t3, e2, n2) {
    t3.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n2(e2 = t3.i.stringToNewUTF8(e2)), t3.i._free(e2);
  }
  function No2(t3, e2, n2) {
    if (!t3.i.canvas) throw Error("No OpenGL canvas configured.");
    if (n2 ? t3.i._bindTextureToStream(n2) : t3.i._bindTextureToCanvas(), !(n2 = t3.i.canvas.getContext("webgl2") || t3.i.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
    t3.i.gpuOriginForWebTexturesIsBottomLeft && n2.pixelStorei(n2.UNPACK_FLIP_Y_WEBGL, true), n2.texImage2D(n2.TEXTURE_2D, 0, n2.RGBA, n2.RGBA, n2.UNSIGNED_BYTE, e2), t3.i.gpuOriginForWebTexturesIsBottomLeft && n2.pixelStorei(n2.UNPACK_FLIP_Y_WEBGL, false);
    const [r2, i2] = Uo2(e2);
    return !t3.l || r2 === t3.i.canvas.width && i2 === t3.i.canvas.height || (t3.i.canvas.width = r2, t3.i.canvas.height = i2), [r2, i2];
  }
  function Bo2(t3, e2, n2) {
    t3.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
    const r2 = new Uint32Array(e2.length);
    for (let n3 = 0; n3 < e2.length; n3++) r2[n3] = t3.i.stringToNewUTF8(e2[n3]);
    e2 = t3.i._malloc(4 * r2.length), t3.i.HEAPU32.set(r2, e2 >> 2), n2(e2);
    for (const e3 of r2) t3.i._free(e3);
    t3.i._free(e2);
  }
  function Go2(t3, e2, n2) {
    t3.i.simpleListeners = t3.i.simpleListeners || {}, t3.i.simpleListeners[e2] = n2;
  }
  function jo2(t3, e2, n2) {
    let r2 = [];
    t3.i.simpleListeners = t3.i.simpleListeners || {}, t3.i.simpleListeners[e2] = (t4, e3, i2) => {
      e3 ? (n2(r2, i2), r2 = []) : r2.push(t4);
    };
  }
  Po2.forVisionTasks = function(t3) {
    return Mo2("vision", t3);
  }, Po2.forTextTasks = function(t3) {
    return Mo2("text", t3);
  }, Po2.forGenAiExperimentalTasks = function(t3) {
    return Mo2("genai_experimental", t3);
  }, Po2.forGenAiTasks = function(t3) {
    return Mo2("genai", t3);
  }, Po2.forAudioTasks = function(t3) {
    return Mo2("audio", t3);
  }, Po2.isSimdSupported = function() {
    return Io2();
  };
  async function Vo2(t3, e2, n2, r2) {
    return t3 = await (async (t4, e3, n3, r3, i2) => {
      if (e3 && await Co2(e3), !self.ModuleFactory) throw Error("ModuleFactory not set.");
      if (n3 && (await Co2(n3), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
      return self.Module && i2 && ((e3 = self.Module).locateFile = i2.locateFile, i2.mainScriptUrlOrBlob && (e3.mainScriptUrlOrBlob = i2.mainScriptUrlOrBlob)), i2 = await self.ModuleFactory(self.Module || i2), self.ModuleFactory = self.Module = void 0, new t4(i2, r3);
    })(t3, n2.wasmLoaderPath, n2.assetLoaderPath, e2, { locateFile: (t4) => t4.endsWith(".wasm") ? n2.wasmBinaryPath.toString() : n2.assetBinaryPath && t4.endsWith(".data") ? n2.assetBinaryPath.toString() : t4 }), await t3.o(r2), t3;
  }
  function Xo2(t3, e2) {
    const n2 = en2(t3.baseOptions, xs2, 1) || new xs2();
    "string" == typeof e2 ? (De2(n2, 2, ae2(e2)), De2(n2, 1)) : e2 instanceof Uint8Array && (De2(n2, 1, ft2(e2, false)), De2(n2, 2)), sn(t3.baseOptions, 0, 1, n2);
  }
  function Ho2(t3) {
    try {
      const e2 = t3.G.length;
      if (1 === e2) throw Error(t3.G[0].message);
      if (e2 > 1) throw Error("Encountered multiple errors: " + t3.G.map((t4) => t4.message).join(", "));
    } finally {
      t3.G = [];
    }
  }
  function Wo2(t3, e2) {
    t3.B = Math.max(t3.B, e2);
  }
  function zo2(t3, e2) {
    t3.A = new Xi2(), Gi2(t3.A, "PassThroughCalculator"), ji2(t3.A, "free_memory"), Vi2(t3.A, "free_memory_unused_out"), Yi2(e2, "free_memory"), Ki2(e2, t3.A);
  }
  function Ko2(t3, e2) {
    ji2(t3.A, e2), Vi2(t3.A, e2 + "_unused_out");
  }
  function Yo2(t3) {
    t3.g.addBoolToStream(true, "free_memory", t3.B);
  }
  var $o2 = class {
    constructor(t3) {
      this.g = t3, this.G = [], this.B = 0, this.g.setAutoRenderToScreen(false);
    }
    l(t3, e2 = true) {
      if (e2) {
        const e3 = t3.baseOptions || {};
        if (t3.baseOptions?.modelAssetBuffer && t3.baseOptions?.modelAssetPath) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
        if (!(en2(this.baseOptions, xs2, 1)?.g() || en2(this.baseOptions, xs2, 1)?.h() || t3.baseOptions?.modelAssetBuffer || t3.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
        if (function(t4, e4) {
          let n2 = en2(t4.baseOptions, ks2, 3);
          if (!n2) {
            var r2 = n2 = new ks2(), i2 = new Oi2();
            on(r2, 4, Ss2, i2);
          }
          "delegate" in e4 && ("GPU" === e4.delegate ? (e4 = n2, r2 = new Ii2(), on(e4, 2, Ss2, r2)) : (e4 = n2, r2 = new Oi2(), on(e4, 4, Ss2, r2))), sn(t4.baseOptions, 0, 3, n2);
        }(this, e3), e3.modelAssetPath) return fetch(e3.modelAssetPath.toString()).then((t4) => {
          if (t4.ok) return t4.arrayBuffer();
          throw Error(`Failed to fetch model: ${e3.modelAssetPath} (${t4.status})`);
        }).then((t4) => {
          try {
            this.g.i.FS_unlink("/model.dat");
          } catch {
          }
          this.g.i.FS_createDataFile("/", "model.dat", new Uint8Array(t4), true, false, false), Xo2(this, "/model.dat"), this.m(), this.I();
        });
        if (e3.modelAssetBuffer instanceof Uint8Array) Xo2(this, e3.modelAssetBuffer);
        else if (e3.modelAssetBuffer) return async function(t4) {
          const e4 = [];
          for (var n2 = 0; ; ) {
            const { done: r2, value: i2 } = await t4.read();
            if (r2) break;
            e4.push(i2), n2 += i2.length;
          }
          if (0 === e4.length) return new Uint8Array(0);
          if (1 === e4.length) return e4[0];
          t4 = new Uint8Array(n2), n2 = 0;
          for (const r2 of e4) t4.set(r2, n2), n2 += r2.length;
          return t4;
        }(e3.modelAssetBuffer).then((t4) => {
          Xo2(this, t4), this.m(), this.I();
        });
      }
      return this.m(), this.I(), Promise.resolve();
    }
    I() {
    }
    da() {
      let t3;
      if (this.g.da((e2) => {
        t3 = Zi2(e2);
      }), !t3) throw Error("Failed to retrieve CalculatorGraphConfig");
      return t3;
    }
    setGraph(t3, e2) {
      this.g.attachErrorListener((t4, e3) => {
        this.G.push(Error(e3));
      }), this.g.La(), this.g.setGraph(t3, e2), this.A = void 0, Ho2(this);
    }
    finishProcessing() {
      this.g.finishProcessing(), Ho2(this);
    }
    close() {
      this.A = void 0, this.g.closeGraph();
    }
  };
  function qo2(t3, e2) {
    if (!t3) throw Error(`Unable to obtain required WebGL resource: ${e2}`);
    return t3;
  }
  $o2.prototype.close = $o2.prototype.close, function(e2, n2) {
    e2 = e2.split(".");
    var r2, i2 = t2;
    e2[0] in i2 || void 0 === i2.execScript || i2.execScript("var " + e2[0]);
    for (; e2.length && (r2 = e2.shift()); ) e2.length || void 0 === n2 ? i2 = i2[r2] && i2[r2] !== Object.prototype[r2] ? i2[r2] : i2[r2] = {} : i2[r2] = n2;
  }("TaskRunner", $o2);
  var Jo2 = class {
    constructor(t3, e2, n2, r2) {
      this.g = t3, this.h = e2, this.m = n2, this.l = r2;
    }
    bind() {
      this.g.bindVertexArray(this.h);
    }
    close() {
      this.g.deleteVertexArray(this.h), this.g.deleteBuffer(this.m), this.g.deleteBuffer(this.l);
    }
  };
  function Zo2(t3, e2, n2) {
    const r2 = t3.g;
    if (n2 = qo2(r2.createShader(n2), "Failed to create WebGL shader"), r2.shaderSource(n2, e2), r2.compileShader(n2), !r2.getShaderParameter(n2, r2.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${r2.getShaderInfoLog(n2)}`);
    return r2.attachShader(t3.h, n2), n2;
  }
  function Qo2(t3, e2) {
    const n2 = t3.g, r2 = qo2(n2.createVertexArray(), "Failed to create vertex array");
    n2.bindVertexArray(r2);
    const i2 = qo2(n2.createBuffer(), "Failed to create buffer");
    n2.bindBuffer(n2.ARRAY_BUFFER, i2), n2.enableVertexAttribArray(t3.O), n2.vertexAttribPointer(t3.O, 2, n2.FLOAT, false, 0, 0), n2.bufferData(n2.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n2.STATIC_DRAW);
    const s2 = qo2(n2.createBuffer(), "Failed to create buffer");
    return n2.bindBuffer(n2.ARRAY_BUFFER, s2), n2.enableVertexAttribArray(t3.I), n2.vertexAttribPointer(t3.I, 2, n2.FLOAT, false, 0, 0), n2.bufferData(n2.ARRAY_BUFFER, new Float32Array(e2 ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n2.STATIC_DRAW), n2.bindBuffer(n2.ARRAY_BUFFER, null), n2.bindVertexArray(null), new Jo2(n2, r2, i2, s2);
  }
  function ta2(t3, e2) {
    if (t3.g) {
      if (e2 !== t3.g) throw Error("Cannot change GL context once initialized");
    } else t3.g = e2;
  }
  function ea2(t3, e2, n2, r2) {
    return ta2(t3, e2), t3.h || (t3.m(), t3.C()), n2 ? (t3.s || (t3.s = Qo2(t3, true)), n2 = t3.s) : (t3.v || (t3.v = Qo2(t3, false)), n2 = t3.v), e2.useProgram(t3.h), n2.bind(), t3.l(), t3 = r2(), n2.g.bindVertexArray(null), t3;
  }
  function na2(t3, e2, n2) {
    return ta2(t3, e2), t3 = qo2(e2.createTexture(), "Failed to create texture"), e2.bindTexture(e2.TEXTURE_2D, t3), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_WRAP_S, e2.CLAMP_TO_EDGE), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_WRAP_T, e2.CLAMP_TO_EDGE), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_MIN_FILTER, n2 ?? e2.LINEAR), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_MAG_FILTER, n2 ?? e2.LINEAR), e2.bindTexture(e2.TEXTURE_2D, null), t3;
  }
  function ra2(t3, e2, n2) {
    ta2(t3, e2), t3.A || (t3.A = qo2(e2.createFramebuffer(), "Failed to create framebuffe.")), e2.bindFramebuffer(e2.FRAMEBUFFER, t3.A), e2.framebufferTexture2D(e2.FRAMEBUFFER, e2.COLOR_ATTACHMENT0, e2.TEXTURE_2D, n2, 0);
  }
  function ia2(t3) {
    t3.g?.bindFramebuffer(t3.g.FRAMEBUFFER, null);
  }
  var sa2 = class {
    G() {
      return "\n  precision mediump float;\n  varying vec2 vTex;\n  uniform sampler2D inputTexture;\n  void main() {\n    gl_FragColor = texture2D(inputTexture, vTex);\n  }\n ";
    }
    m() {
      const t3 = this.g;
      if (this.h = qo2(t3.createProgram(), "Failed to create WebGL program"), this.aa = Zo2(this, "\n  attribute vec2 aVertex;\n  attribute vec2 aTex;\n  varying vec2 vTex;\n  void main(void) {\n    gl_Position = vec4(aVertex, 0.0, 1.0);\n    vTex = aTex;\n  }", t3.VERTEX_SHADER), this.Z = Zo2(this, this.G(), t3.FRAGMENT_SHADER), t3.linkProgram(this.h), !t3.getProgramParameter(this.h, t3.LINK_STATUS)) throw Error(`Error during program linking: ${t3.getProgramInfoLog(this.h)}`);
      this.O = t3.getAttribLocation(this.h, "aVertex"), this.I = t3.getAttribLocation(this.h, "aTex");
    }
    C() {
    }
    l() {
    }
    close() {
      if (this.h) {
        const t3 = this.g;
        t3.deleteProgram(this.h), t3.deleteShader(this.aa), t3.deleteShader(this.Z);
      }
      this.A && this.g.deleteFramebuffer(this.A), this.v && this.v.close(), this.s && this.s.close();
    }
  };
  var oa2 = class extends sa2 {
    G() {
      return "\n  precision mediump float;\n  uniform sampler2D backgroundTexture;\n  uniform sampler2D maskTexture;\n  uniform sampler2D colorMappingTexture;\n  varying vec2 vTex;\n  void main() {\n    vec4 backgroundColor = texture2D(backgroundTexture, vTex);\n    float category = texture2D(maskTexture, vTex).r;\n    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));\n    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);\n  }\n ";
    }
    C() {
      const t3 = this.g;
      t3.activeTexture(t3.TEXTURE1), this.B = na2(this, t3, t3.LINEAR), t3.activeTexture(t3.TEXTURE2), this.j = na2(this, t3, t3.NEAREST);
    }
    m() {
      super.m();
      const t3 = this.g;
      this.K = qo2(t3.getUniformLocation(this.h, "backgroundTexture"), "Uniform location"), this.T = qo2(t3.getUniformLocation(this.h, "colorMappingTexture"), "Uniform location"), this.J = qo2(t3.getUniformLocation(this.h, "maskTexture"), "Uniform location");
    }
    l() {
      super.l();
      const t3 = this.g;
      t3.uniform1i(this.J, 0), t3.uniform1i(this.K, 1), t3.uniform1i(this.T, 2);
    }
    close() {
      this.B && this.g.deleteTexture(this.B), this.j && this.g.deleteTexture(this.j), super.close();
    }
  };
  var aa2 = class extends sa2 {
    G() {
      return "\n  precision mediump float;\n  uniform sampler2D maskTexture;\n  uniform sampler2D defaultTexture;\n  uniform sampler2D overlayTexture;\n  varying vec2 vTex;\n  void main() {\n    float confidence = texture2D(maskTexture, vTex).r;\n    vec4 defaultColor = texture2D(defaultTexture, vTex);\n    vec4 overlayColor = texture2D(overlayTexture, vTex);\n    // Apply the alpha from the overlay and merge in the default color\n    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);\n    gl_FragColor = mix(defaultColor, overlayColor, confidence);\n  }\n ";
    }
    C() {
      const t3 = this.g;
      t3.activeTexture(t3.TEXTURE1), this.j = na2(this, t3), t3.activeTexture(t3.TEXTURE2), this.B = na2(this, t3);
    }
    m() {
      super.m();
      const t3 = this.g;
      this.J = qo2(t3.getUniformLocation(this.h, "defaultTexture"), "Uniform location"), this.K = qo2(t3.getUniformLocation(this.h, "overlayTexture"), "Uniform location"), this.H = qo2(t3.getUniformLocation(this.h, "maskTexture"), "Uniform location");
    }
    l() {
      super.l();
      const t3 = this.g;
      t3.uniform1i(this.H, 0), t3.uniform1i(this.J, 1), t3.uniform1i(this.K, 2);
    }
    close() {
      this.j && this.g.deleteTexture(this.j), this.B && this.g.deleteTexture(this.B), super.close();
    }
  };
  function ca2(t3, e2) {
    switch (e2) {
      case 0:
        return t3.g.find((t4) => t4 instanceof Uint8Array);
      case 1:
        return t3.g.find((t4) => t4 instanceof Float32Array);
      case 2:
        return t3.g.find((t4) => "undefined" != typeof WebGLTexture && t4 instanceof WebGLTexture);
      default:
        throw Error(`Type is not supported: ${e2}`);
    }
  }
  function ha2(t3) {
    var e2 = ca2(t3, 1);
    if (!e2) {
      if (e2 = ca2(t3, 0)) e2 = new Float32Array(e2).map((t4) => t4 / 255);
      else {
        e2 = new Float32Array(t3.width * t3.height);
        const r2 = la2(t3);
        var n2 = fa2(t3);
        if (ra2(n2, r2, ua2(t3)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
          n2 = new Float32Array(t3.width * t3.height * 4), r2.readPixels(0, 0, t3.width, t3.height, r2.RGBA, r2.FLOAT, n2);
          for (let t4 = 0, r3 = 0; t4 < e2.length; ++t4, r3 += 4) e2[t4] = n2[r3];
        } else r2.readPixels(0, 0, t3.width, t3.height, r2.RED, r2.FLOAT, e2);
      }
      t3.g.push(e2);
    }
    return e2;
  }
  function ua2(t3) {
    let e2 = ca2(t3, 2);
    if (!e2) {
      const n2 = la2(t3);
      e2 = pa2(t3);
      const r2 = ha2(t3), i2 = da2(t3);
      n2.texImage2D(n2.TEXTURE_2D, 0, i2, t3.width, t3.height, 0, n2.RED, n2.FLOAT, r2), ga2(t3);
    }
    return e2;
  }
  function la2(t3) {
    if (!t3.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
    return t3.h || (t3.h = qo2(t3.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t3.h;
  }
  function da2(t3) {
    if (t3 = la2(t3), !ma2) if (t3.getExtension("EXT_color_buffer_float") && t3.getExtension("OES_texture_float_linear") && t3.getExtension("EXT_float_blend")) ma2 = t3.R32F;
    else {
      if (!t3.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
      ma2 = t3.R16F;
    }
    return ma2;
  }
  function fa2(t3) {
    return t3.l || (t3.l = new sa2()), t3.l;
  }
  function pa2(t3) {
    const e2 = la2(t3);
    e2.viewport(0, 0, t3.width, t3.height), e2.activeTexture(e2.TEXTURE0);
    let n2 = ca2(t3, 2);
    return n2 || (n2 = na2(fa2(t3), e2, t3.m ? e2.LINEAR : e2.NEAREST), t3.g.push(n2), t3.j = true), e2.bindTexture(e2.TEXTURE_2D, n2), n2;
  }
  function ga2(t3) {
    t3.h.bindTexture(t3.h.TEXTURE_2D, null);
  }
  var ma2;
  var ya2 = class {
    constructor(t3, e2, n2, r2, i2, s2, o2) {
      this.g = t3, this.m = e2, this.j = n2, this.canvas = r2, this.l = i2, this.width = s2, this.height = o2, this.j && (0 === --_a2 && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources."));
    }
    Fa() {
      return !!ca2(this, 0);
    }
    ja() {
      return !!ca2(this, 1);
    }
    P() {
      return !!ca2(this, 2);
    }
    ia() {
      return (e2 = ca2(t3 = this, 0)) || (e2 = ha2(t3), e2 = new Uint8Array(e2.map((t4) => 255 * t4)), t3.g.push(e2)), e2;
      var t3, e2;
    }
    ha() {
      return ha2(this);
    }
    M() {
      return ua2(this);
    }
    clone() {
      const t3 = [];
      for (const e2 of this.g) {
        let n2;
        if (e2 instanceof Uint8Array) n2 = new Uint8Array(e2);
        else if (e2 instanceof Float32Array) n2 = new Float32Array(e2);
        else {
          if (!(e2 instanceof WebGLTexture)) throw Error(`Type is not supported: ${e2}`);
          {
            const t4 = la2(this), e3 = fa2(this);
            t4.activeTexture(t4.TEXTURE1), n2 = na2(e3, t4, this.m ? t4.LINEAR : t4.NEAREST), t4.bindTexture(t4.TEXTURE_2D, n2);
            const r2 = da2(this);
            t4.texImage2D(t4.TEXTURE_2D, 0, r2, this.width, this.height, 0, t4.RED, t4.FLOAT, null), t4.bindTexture(t4.TEXTURE_2D, null), ra2(e3, t4, n2), ea2(e3, t4, false, () => {
              pa2(this), t4.clearColor(0, 0, 0, 0), t4.clear(t4.COLOR_BUFFER_BIT), t4.drawArrays(t4.TRIANGLE_FAN, 0, 4), ga2(this);
            }), ia2(e3), ga2(this);
          }
        }
        t3.push(n2);
      }
      return new ya2(t3, this.m, this.P(), this.canvas, this.l, this.width, this.height);
    }
    close() {
      this.j && la2(this).deleteTexture(ca2(this, 2)), _a2 = -1;
    }
  };
  ya2.prototype.close = ya2.prototype.close, ya2.prototype.clone = ya2.prototype.clone, ya2.prototype.getAsWebGLTexture = ya2.prototype.M, ya2.prototype.getAsFloat32Array = ya2.prototype.ha, ya2.prototype.getAsUint8Array = ya2.prototype.ia, ya2.prototype.hasWebGLTexture = ya2.prototype.P, ya2.prototype.hasFloat32Array = ya2.prototype.ja, ya2.prototype.hasUint8Array = ya2.prototype.Fa;
  var _a2 = 250;
  var va2 = { color: "white", lineWidth: 4, radius: 6 };
  function Ea2(t3) {
    return { ...va2, fillColor: (t3 = t3 || {}).color, ...t3 };
  }
  function wa2(t3, e2) {
    return t3 instanceof Function ? t3(e2) : t3;
  }
  function Ta2(t3, e2, n2) {
    return Math.max(Math.min(e2, n2), Math.min(Math.max(e2, n2), t3));
  }
  function Aa2(t3) {
    if (!t3.l) throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");
    return t3.l;
  }
  function ba2(t3) {
    if (!t3.j) throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");
    return t3.j;
  }
  function ka2(t3, e2, n2) {
    if (e2.P()) n2(e2.M());
    else {
      const r2 = e2.ja() ? e2.ha() : e2.ia();
      t3.m = t3.m ?? new sa2();
      const i2 = ba2(t3);
      n2((t3 = new ya2([r2], e2.m, false, i2.canvas, t3.m, e2.width, e2.height)).M()), t3.close();
    }
  }
  function Sa2(t3, e2, n2, r2) {
    const i2 = function(t4) {
      return t4.g || (t4.g = new oa2()), t4.g;
    }(t3), s2 = ba2(t3), o2 = Array.isArray(n2) ? new ImageData(new Uint8ClampedArray(n2), 1, 1) : n2;
    ea2(i2, s2, true, () => {
      !function(t5, e3, n3, r3) {
        const i3 = t5.g;
        if (i3.activeTexture(i3.TEXTURE0), i3.bindTexture(i3.TEXTURE_2D, e3), i3.activeTexture(i3.TEXTURE1), i3.bindTexture(i3.TEXTURE_2D, t5.B), i3.texImage2D(i3.TEXTURE_2D, 0, i3.RGBA, i3.RGBA, i3.UNSIGNED_BYTE, n3), t5.H && function(t6, e4) {
          if (t6 !== e4) return false;
          t6 = t6.entries(), e4 = e4.entries();
          for (const [r4, i4] of t6) {
            t6 = r4;
            const s3 = i4;
            var n4 = e4.next();
            if (n4.done) return false;
            const [o3, a2] = n4.value;
            if (n4 = a2, t6 !== o3 || s3[0] !== n4[0] || s3[1] !== n4[1] || s3[2] !== n4[2] || s3[3] !== n4[3]) return false;
          }
          return !!e4.next().done;
        }(t5.H, r3)) i3.activeTexture(i3.TEXTURE2), i3.bindTexture(i3.TEXTURE_2D, t5.j);
        else {
          t5.H = r3;
          const e4 = Array(1024).fill(0);
          r3.forEach((t6, n4) => {
            if (4 !== t6.length) throw Error(`Color at index ${n4} is not a four-channel value.`);
            e4[4 * n4] = t6[0], e4[4 * n4 + 1] = t6[1], e4[4 * n4 + 2] = t6[2], e4[4 * n4 + 3] = t6[3];
          }), i3.activeTexture(i3.TEXTURE2), i3.bindTexture(i3.TEXTURE_2D, t5.j), i3.texImage2D(i3.TEXTURE_2D, 0, i3.RGBA, 256, 1, 0, i3.RGBA, i3.UNSIGNED_BYTE, new Uint8Array(e4));
        }
      }(i2, e2, o2, r2), s2.clearColor(0, 0, 0, 0), s2.clear(s2.COLOR_BUFFER_BIT), s2.drawArrays(s2.TRIANGLE_FAN, 0, 4);
      const t4 = i2.g;
      t4.activeTexture(t4.TEXTURE0), t4.bindTexture(t4.TEXTURE_2D, null), t4.activeTexture(t4.TEXTURE1), t4.bindTexture(t4.TEXTURE_2D, null), t4.activeTexture(t4.TEXTURE2), t4.bindTexture(t4.TEXTURE_2D, null);
    });
  }
  function xa2(t3, e2, n2, r2) {
    const i2 = ba2(t3), s2 = function(t4) {
      return t4.h || (t4.h = new aa2()), t4.h;
    }(t3), o2 = Array.isArray(n2) ? new ImageData(new Uint8ClampedArray(n2), 1, 1) : n2, a2 = Array.isArray(r2) ? new ImageData(new Uint8ClampedArray(r2), 1, 1) : r2;
    ea2(s2, i2, true, () => {
      var t4 = s2.g;
      t4.activeTexture(t4.TEXTURE0), t4.bindTexture(t4.TEXTURE_2D, e2), t4.activeTexture(t4.TEXTURE1), t4.bindTexture(t4.TEXTURE_2D, s2.j), t4.texImage2D(t4.TEXTURE_2D, 0, t4.RGBA, t4.RGBA, t4.UNSIGNED_BYTE, o2), t4.activeTexture(t4.TEXTURE2), t4.bindTexture(t4.TEXTURE_2D, s2.B), t4.texImage2D(t4.TEXTURE_2D, 0, t4.RGBA, t4.RGBA, t4.UNSIGNED_BYTE, a2), i2.clearColor(0, 0, 0, 0), i2.clear(i2.COLOR_BUFFER_BIT), i2.drawArrays(i2.TRIANGLE_FAN, 0, 4), i2.bindTexture(i2.TEXTURE_2D, null), (t4 = s2.g).activeTexture(t4.TEXTURE0), t4.bindTexture(t4.TEXTURE_2D, null), t4.activeTexture(t4.TEXTURE1), t4.bindTexture(t4.TEXTURE_2D, null), t4.activeTexture(t4.TEXTURE2), t4.bindTexture(t4.TEXTURE_2D, null);
    });
  }
  var La2 = class {
    constructor(t3, e2) {
      t3 instanceof CanvasRenderingContext2D || t3 instanceof OffscreenCanvasRenderingContext2D ? (this.l = t3, this.j = e2) : this.j = t3;
    }
    ya(t3, e2) {
      if (t3) {
        var n2 = Aa2(this);
        e2 = Ea2(e2), n2.save();
        var r2 = n2.canvas, i2 = 0;
        for (const s2 of t3) n2.fillStyle = wa2(e2.fillColor, { index: i2, from: s2 }), n2.strokeStyle = wa2(e2.color, { index: i2, from: s2 }), n2.lineWidth = wa2(e2.lineWidth, { index: i2, from: s2 }), (t3 = new Path2D()).arc(s2.x * r2.width, s2.y * r2.height, wa2(e2.radius, { index: i2, from: s2 }), 0, 2 * Math.PI), n2.fill(t3), n2.stroke(t3), ++i2;
        n2.restore();
      }
    }
    xa(t3, e2, n2) {
      if (t3 && e2) {
        var r2 = Aa2(this);
        n2 = Ea2(n2), r2.save();
        var i2 = r2.canvas, s2 = 0;
        for (const o2 of e2) {
          r2.beginPath(), e2 = t3[o2.start];
          const a2 = t3[o2.end];
          e2 && a2 && (r2.strokeStyle = wa2(n2.color, { index: s2, from: e2, to: a2 }), r2.lineWidth = wa2(n2.lineWidth, { index: s2, from: e2, to: a2 }), r2.moveTo(e2.x * i2.width, e2.y * i2.height), r2.lineTo(a2.x * i2.width, a2.y * i2.height)), ++s2, r2.stroke();
        }
        r2.restore();
      }
    }
    ua(t3, e2) {
      const n2 = Aa2(this);
      e2 = Ea2(e2), n2.save(), n2.beginPath(), n2.lineWidth = wa2(e2.lineWidth, {}), n2.strokeStyle = wa2(e2.color, {}), n2.fillStyle = wa2(e2.fillColor, {}), n2.moveTo(t3.originX, t3.originY), n2.lineTo(t3.originX + t3.width, t3.originY), n2.lineTo(t3.originX + t3.width, t3.originY + t3.height), n2.lineTo(t3.originX, t3.originY + t3.height), n2.lineTo(t3.originX, t3.originY), n2.stroke(), n2.fill(), n2.restore();
    }
    va(t3, e2, n2 = [0, 0, 0, 255]) {
      this.l ? function(t4, e3, n3, r2) {
        const i2 = ba2(t4);
        ka2(t4, e3, (e4) => {
          Sa2(t4, e4, n3, r2), (e4 = Aa2(t4)).drawImage(i2.canvas, 0, 0, e4.canvas.width, e4.canvas.height);
        });
      }(this, t3, n2, e2) : Sa2(this, t3.M(), n2, e2);
    }
    wa(t3, e2, n2) {
      this.l ? function(t4, e3, n3, r2) {
        const i2 = ba2(t4);
        ka2(t4, e3, (e4) => {
          xa2(t4, e4, n3, r2), (e4 = Aa2(t4)).drawImage(i2.canvas, 0, 0, e4.canvas.width, e4.canvas.height);
        });
      }(this, t3, e2, n2) : xa2(this, t3.M(), e2, n2);
    }
    close() {
      this.g?.close(), this.g = void 0, this.h?.close(), this.h = void 0, this.m?.close(), this.m = void 0;
    }
  };
  function Ra2(t3, e2) {
    switch (e2) {
      case 0:
        return t3.g.find((t4) => t4 instanceof ImageData);
      case 1:
        return t3.g.find((t4) => "undefined" != typeof ImageBitmap && t4 instanceof ImageBitmap);
      case 2:
        return t3.g.find((t4) => "undefined" != typeof WebGLTexture && t4 instanceof WebGLTexture);
      default:
        throw Error(`Type is not supported: ${e2}`);
    }
  }
  function Fa2(t3) {
    var e2 = Ra2(t3, 0);
    if (!e2) {
      e2 = Ma2(t3);
      const n2 = Pa2(t3), r2 = new Uint8Array(t3.width * t3.height * 4);
      ra2(n2, e2, Ia2(t3)), e2.readPixels(0, 0, t3.width, t3.height, e2.RGBA, e2.UNSIGNED_BYTE, r2), ia2(n2), e2 = new ImageData(new Uint8ClampedArray(r2.buffer), t3.width, t3.height), t3.g.push(e2);
    }
    return e2;
  }
  function Ia2(t3) {
    let e2 = Ra2(t3, 2);
    if (!e2) {
      const n2 = Ma2(t3);
      e2 = Oa2(t3);
      const r2 = Ra2(t3, 1) || Fa2(t3);
      n2.texImage2D(n2.TEXTURE_2D, 0, n2.RGBA, n2.RGBA, n2.UNSIGNED_BYTE, r2), Ca2(t3);
    }
    return e2;
  }
  function Ma2(t3) {
    if (!t3.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
    return t3.h || (t3.h = qo2(t3.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t3.h;
  }
  function Pa2(t3) {
    return t3.l || (t3.l = new sa2()), t3.l;
  }
  function Oa2(t3) {
    const e2 = Ma2(t3);
    e2.viewport(0, 0, t3.width, t3.height), e2.activeTexture(e2.TEXTURE0);
    let n2 = Ra2(t3, 2);
    return n2 || (n2 = na2(Pa2(t3), e2), t3.g.push(n2), t3.m = true), e2.bindTexture(e2.TEXTURE_2D, n2), n2;
  }
  function Ca2(t3) {
    t3.h.bindTexture(t3.h.TEXTURE_2D, null);
  }
  function Ua2(t3) {
    const e2 = Ma2(t3);
    return ea2(Pa2(t3), e2, true, () => function(t4, e3) {
      const n2 = t4.canvas;
      if (n2.width === t4.width && n2.height === t4.height) return e3();
      const r2 = n2.width, i2 = n2.height;
      return n2.width = t4.width, n2.height = t4.height, t4 = e3(), n2.width = r2, n2.height = i2, t4;
    }(t3, () => {
      if (e2.bindFramebuffer(e2.FRAMEBUFFER, null), e2.clearColor(0, 0, 0, 0), e2.clear(e2.COLOR_BUFFER_BIT), e2.drawArrays(e2.TRIANGLE_FAN, 0, 4), !(t3.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
      return t3.canvas.transferToImageBitmap();
    }));
  }
  La2.prototype.close = La2.prototype.close, La2.prototype.drawConfidenceMask = La2.prototype.wa, La2.prototype.drawCategoryMask = La2.prototype.va, La2.prototype.drawBoundingBox = La2.prototype.ua, La2.prototype.drawConnectors = La2.prototype.xa, La2.prototype.drawLandmarks = La2.prototype.ya, La2.lerp = function(t3, e2, n2, r2, i2) {
    return Ta2(r2 * (1 - (t3 - e2) / (n2 - e2)) + i2 * (1 - (n2 - t3) / (n2 - e2)), r2, i2);
  }, La2.clamp = Ta2;
  var Da2 = class {
    constructor(t3, e2, n2, r2, i2, s2, o2) {
      this.g = t3, this.j = e2, this.m = n2, this.canvas = r2, this.l = i2, this.width = s2, this.height = o2, (this.j || this.m) && (0 === --Na2 && console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources."));
    }
    Ea() {
      return !!Ra2(this, 0);
    }
    ka() {
      return !!Ra2(this, 1);
    }
    P() {
      return !!Ra2(this, 2);
    }
    Ca() {
      return Fa2(this);
    }
    Ba() {
      var t3 = Ra2(this, 1);
      return t3 || (Ia2(this), Oa2(this), t3 = Ua2(this), Ca2(this), this.g.push(t3), this.j = true), t3;
    }
    M() {
      return Ia2(this);
    }
    clone() {
      const t3 = [];
      for (const e2 of this.g) {
        let n2;
        if (e2 instanceof ImageData) n2 = new ImageData(e2.data, this.width, this.height);
        else if (e2 instanceof WebGLTexture) {
          const t4 = Ma2(this), e3 = Pa2(this);
          t4.activeTexture(t4.TEXTURE1), n2 = na2(e3, t4), t4.bindTexture(t4.TEXTURE_2D, n2), t4.texImage2D(t4.TEXTURE_2D, 0, t4.RGBA, this.width, this.height, 0, t4.RGBA, t4.UNSIGNED_BYTE, null), t4.bindTexture(t4.TEXTURE_2D, null), ra2(e3, t4, n2), ea2(e3, t4, false, () => {
            Oa2(this), t4.clearColor(0, 0, 0, 0), t4.clear(t4.COLOR_BUFFER_BIT), t4.drawArrays(t4.TRIANGLE_FAN, 0, 4), Ca2(this);
          }), ia2(e3), Ca2(this);
        } else {
          if (!(e2 instanceof ImageBitmap)) throw Error(`Type is not supported: ${e2}`);
          Ia2(this), Oa2(this), n2 = Ua2(this), Ca2(this);
        }
        t3.push(n2);
      }
      return new Da2(t3, this.ka(), this.P(), this.canvas, this.l, this.width, this.height);
    }
    close() {
      this.j && Ra2(this, 1).close(), this.m && Ma2(this).deleteTexture(Ra2(this, 2)), Na2 = -1;
    }
  };
  Da2.prototype.close = Da2.prototype.close, Da2.prototype.clone = Da2.prototype.clone, Da2.prototype.getAsWebGLTexture = Da2.prototype.M, Da2.prototype.getAsImageBitmap = Da2.prototype.Ba, Da2.prototype.getAsImageData = Da2.prototype.Ca, Da2.prototype.hasWebGLTexture = Da2.prototype.P, Da2.prototype.hasImageBitmap = Da2.prototype.ka, Da2.prototype.hasImageData = Da2.prototype.Ea;
  var Na2 = 250;
  function Ba2(...t3) {
    return t3.map(([t4, e2]) => ({ start: t4, end: e2 }));
  }
  var Ga2 = /* @__PURE__ */ function(t3) {
    return class extends t3 {
      La() {
        this.i._registerModelResourcesGraphService();
      }
    };
  }((ja2 = class {
    constructor(t3, e2) {
      this.l = true, this.i = t3, this.g = null, this.h = 0, this.m = "function" == typeof this.i._addIntToInputStream, void 0 !== e2 ? this.i.canvas = e2 : Oo2() ? this.i.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.i.canvas = document.createElement("canvas"));
    }
    async initializeGraph(t3) {
      const e2 = await (await fetch(t3)).arrayBuffer();
      t3 = !(t3.endsWith(".pbtxt") || t3.endsWith(".textproto")), this.setGraph(new Uint8Array(e2), t3);
    }
    setGraphFromString(t3) {
      this.setGraph(new TextEncoder().encode(t3), false);
    }
    setGraph(t3, e2) {
      const n2 = t3.length, r2 = this.i._malloc(n2);
      this.i.HEAPU8.set(t3, r2), e2 ? this.i._changeBinaryGraph(n2, r2) : this.i._changeTextGraph(n2, r2), this.i._free(r2);
    }
    configureAudio(t3, e2, n2, r2, i2) {
      this.i._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), Do2(this, r2 || "input_audio", (r3) => {
        Do2(this, i2 = i2 || "audio_header", (i3) => {
          this.i._configureAudio(r3, i3, t3, e2 ?? 0, n2);
        });
      });
    }
    setAutoResizeCanvas(t3) {
      this.l = t3;
    }
    setAutoRenderToScreen(t3) {
      this.i._setAutoRenderToScreen(t3);
    }
    setGpuBufferVerticalFlip(t3) {
      this.i.gpuOriginForWebTexturesIsBottomLeft = t3;
    }
    da(t3) {
      Go2(this, "__graph_config__", (e2) => {
        t3(e2);
      }), Do2(this, "__graph_config__", (t4) => {
        this.i._getGraphConfig(t4, void 0);
      }), delete this.i.simpleListeners.__graph_config__;
    }
    attachErrorListener(t3) {
      this.i.errorListener = t3;
    }
    attachEmptyPacketListener(t3, e2) {
      this.i.emptyPacketListeners = this.i.emptyPacketListeners || {}, this.i.emptyPacketListeners[t3] = e2;
    }
    addAudioToStream(t3, e2, n2) {
      this.addAudioToStreamWithShape(t3, 0, 0, e2, n2);
    }
    addAudioToStreamWithShape(t3, e2, n2, r2, i2) {
      const s2 = 4 * t3.length;
      this.h !== s2 && (this.g && this.i._free(this.g), this.g = this.i._malloc(s2), this.h = s2), this.i.HEAPF32.set(t3, this.g / 4), Do2(this, r2, (t4) => {
        this.i._addAudioToInputStream(this.g, e2, n2, t4, i2);
      });
    }
    addGpuBufferToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const [r2, i2] = No2(this, t3, e3);
        this.i._addBoundTextureToStream(e3, r2, i2, n2);
      });
    }
    addBoolToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        this.i._addBoolToInputStream(t3, e3, n2);
      });
    }
    addDoubleToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        this.i._addDoubleToInputStream(t3, e3, n2);
      });
    }
    addFloatToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        this.i._addFloatToInputStream(t3, e3, n2);
      });
    }
    addIntToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        this.i._addIntToInputStream(t3, e3, n2);
      });
    }
    addUintToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        this.i._addUintToInputStream(t3, e3, n2);
      });
    }
    addStringToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        Do2(this, t3, (t4) => {
          this.i._addStringToInputStream(t4, e3, n2);
        });
      });
    }
    addStringRecordToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        Bo2(this, Object.keys(t3), (r2) => {
          Bo2(this, Object.values(t3), (i2) => {
            this.i._addFlatHashMapToInputStream(r2, i2, Object.keys(t3).length, e3, n2);
          });
        });
      });
    }
    addProtoToStream(t3, e2, n2, r2) {
      Do2(this, n2, (n3) => {
        Do2(this, e2, (e3) => {
          const i2 = this.i._malloc(t3.length);
          this.i.HEAPU8.set(t3, i2), this.i._addProtoToInputStream(i2, t3.length, e3, n3, r2), this.i._free(i2);
        });
      });
    }
    addEmptyPacketToStream(t3, e2) {
      Do2(this, t3, (t4) => {
        this.i._addEmptyPacketToInputStream(t4, e2);
      });
    }
    addBoolVectorToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const r2 = this.i._allocateBoolVector(t3.length);
        if (!r2) throw Error("Unable to allocate new bool vector on heap.");
        for (const e4 of t3) this.i._addBoolVectorEntry(r2, e4);
        this.i._addBoolVectorToInputStream(r2, e3, n2);
      });
    }
    addDoubleVectorToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const r2 = this.i._allocateDoubleVector(t3.length);
        if (!r2) throw Error("Unable to allocate new double vector on heap.");
        for (const e4 of t3) this.i._addDoubleVectorEntry(r2, e4);
        this.i._addDoubleVectorToInputStream(r2, e3, n2);
      });
    }
    addFloatVectorToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const r2 = this.i._allocateFloatVector(t3.length);
        if (!r2) throw Error("Unable to allocate new float vector on heap.");
        for (const e4 of t3) this.i._addFloatVectorEntry(r2, e4);
        this.i._addFloatVectorToInputStream(r2, e3, n2);
      });
    }
    addIntVectorToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const r2 = this.i._allocateIntVector(t3.length);
        if (!r2) throw Error("Unable to allocate new int vector on heap.");
        for (const e4 of t3) this.i._addIntVectorEntry(r2, e4);
        this.i._addIntVectorToInputStream(r2, e3, n2);
      });
    }
    addUintVectorToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const r2 = this.i._allocateUintVector(t3.length);
        if (!r2) throw Error("Unable to allocate new unsigned int vector on heap.");
        for (const e4 of t3) this.i._addUintVectorEntry(r2, e4);
        this.i._addUintVectorToInputStream(r2, e3, n2);
      });
    }
    addStringVectorToStream(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const r2 = this.i._allocateStringVector(t3.length);
        if (!r2) throw Error("Unable to allocate new string vector on heap.");
        for (const e4 of t3) Do2(this, e4, (t4) => {
          this.i._addStringVectorEntry(r2, t4);
        });
        this.i._addStringVectorToInputStream(r2, e3, n2);
      });
    }
    addBoolToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        this.i._addBoolToInputSidePacket(t3, e3);
      });
    }
    addDoubleToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        this.i._addDoubleToInputSidePacket(t3, e3);
      });
    }
    addFloatToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        this.i._addFloatToInputSidePacket(t3, e3);
      });
    }
    addIntToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        this.i._addIntToInputSidePacket(t3, e3);
      });
    }
    addUintToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        this.i._addUintToInputSidePacket(t3, e3);
      });
    }
    addStringToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        Do2(this, t3, (t4) => {
          this.i._addStringToInputSidePacket(t4, e3);
        });
      });
    }
    addProtoToInputSidePacket(t3, e2, n2) {
      Do2(this, n2, (n3) => {
        Do2(this, e2, (e3) => {
          const r2 = this.i._malloc(t3.length);
          this.i.HEAPU8.set(t3, r2), this.i._addProtoToInputSidePacket(r2, t3.length, e3, n3), this.i._free(r2);
        });
      });
    }
    addBoolVectorToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        const n2 = this.i._allocateBoolVector(t3.length);
        if (!n2) throw Error("Unable to allocate new bool vector on heap.");
        for (const e4 of t3) this.i._addBoolVectorEntry(n2, e4);
        this.i._addBoolVectorToInputSidePacket(n2, e3);
      });
    }
    addDoubleVectorToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        const n2 = this.i._allocateDoubleVector(t3.length);
        if (!n2) throw Error("Unable to allocate new double vector on heap.");
        for (const e4 of t3) this.i._addDoubleVectorEntry(n2, e4);
        this.i._addDoubleVectorToInputSidePacket(n2, e3);
      });
    }
    addFloatVectorToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        const n2 = this.i._allocateFloatVector(t3.length);
        if (!n2) throw Error("Unable to allocate new float vector on heap.");
        for (const e4 of t3) this.i._addFloatVectorEntry(n2, e4);
        this.i._addFloatVectorToInputSidePacket(n2, e3);
      });
    }
    addIntVectorToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        const n2 = this.i._allocateIntVector(t3.length);
        if (!n2) throw Error("Unable to allocate new int vector on heap.");
        for (const e4 of t3) this.i._addIntVectorEntry(n2, e4);
        this.i._addIntVectorToInputSidePacket(n2, e3);
      });
    }
    addUintVectorToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        const n2 = this.i._allocateUintVector(t3.length);
        if (!n2) throw Error("Unable to allocate new unsigned int vector on heap.");
        for (const e4 of t3) this.i._addUintVectorEntry(n2, e4);
        this.i._addUintVectorToInputSidePacket(n2, e3);
      });
    }
    addStringVectorToInputSidePacket(t3, e2) {
      Do2(this, e2, (e3) => {
        const n2 = this.i._allocateStringVector(t3.length);
        if (!n2) throw Error("Unable to allocate new string vector on heap.");
        for (const e4 of t3) Do2(this, e4, (t4) => {
          this.i._addStringVectorEntry(n2, t4);
        });
        this.i._addStringVectorToInputSidePacket(n2, e3);
      });
    }
    attachBoolListener(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachBoolListener(t4);
      });
    }
    attachBoolVectorListener(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachBoolVectorListener(t4);
      });
    }
    attachIntListener(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachIntListener(t4);
      });
    }
    attachIntVectorListener(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachIntVectorListener(t4);
      });
    }
    attachUintListener(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachUintListener(t4);
      });
    }
    attachUintVectorListener(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachUintVectorListener(t4);
      });
    }
    attachDoubleListener(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachDoubleListener(t4);
      });
    }
    attachDoubleVectorListener(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachDoubleVectorListener(t4);
      });
    }
    attachFloatListener(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachFloatListener(t4);
      });
    }
    attachFloatVectorListener(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachFloatVectorListener(t4);
      });
    }
    attachStringListener(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachStringListener(t4);
      });
    }
    attachStringVectorListener(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachStringVectorListener(t4);
      });
    }
    attachProtoListener(t3, e2, n2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachProtoListener(t4, n2 || false);
      });
    }
    attachProtoVectorListener(t3, e2, n2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.i._attachProtoVectorListener(t4, n2 || false);
      });
    }
    attachAudioListener(t3, e2, n2) {
      this.i._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), Go2(this, t3, (t4, n3) => {
        t4 = new Float32Array(t4.buffer, t4.byteOffset, t4.length / 4), e2(t4, n3);
      }), Do2(this, t3, (t4) => {
        this.i._attachAudioListener(t4, n2 || false);
      });
    }
    finishProcessing() {
      this.i._waitUntilIdle();
    }
    closeGraph() {
      this.i._closeGraph(), this.i.simpleListeners = void 0, this.i.emptyPacketListeners = void 0;
    }
  }, class extends ja2 {
    get ea() {
      return this.i;
    }
    qa(t3, e2, n2) {
      Do2(this, e2, (e3) => {
        const [r2, i2] = No2(this, t3, e3);
        this.ea._addBoundTextureAsImageToStream(e3, r2, i2, n2);
      });
    }
    U(t3, e2) {
      Go2(this, t3, e2), Do2(this, t3, (t4) => {
        this.ea._attachImageListener(t4);
      });
    }
    ca(t3, e2) {
      jo2(this, t3, e2), Do2(this, t3, (t4) => {
        this.ea._attachImageVectorListener(t4);
      });
    }
  }));
  var ja2;
  var Va2 = class extends Ga2 {
  };
  async function Xa2(t3, e2, n2) {
    return async function(t4, e3, n3, r2) {
      return Vo2(t4, e3, n3, r2);
    }(t3, n2.canvas ?? (Oo2() ? void 0 : document.createElement("canvas")), e2, n2);
  }
  function Ha2(t3, e2, n2, r2) {
    if (t3.T) {
      const s2 = new fs();
      if (n2?.regionOfInterest) {
        if (!t3.pa) throw Error("This task doesn't support region-of-interest.");
        var i2 = n2.regionOfInterest;
        if (i2.left >= i2.right || i2.top >= i2.bottom) throw Error("Expected RectF with left < right and top < bottom.");
        if (i2.left < 0 || i2.top < 0 || i2.right > 1 || i2.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
        gn(s2, 1, (i2.left + i2.right) / 2), gn(s2, 2, (i2.top + i2.bottom) / 2), gn(s2, 4, i2.right - i2.left), gn(s2, 3, i2.bottom - i2.top);
      } else gn(s2, 1, 0.5), gn(s2, 2, 0.5), gn(s2, 4, 1), gn(s2, 3, 1);
      if (n2?.rotationDegrees) {
        if (n2?.rotationDegrees % 90 != 0) throw Error("Expected rotation to be a multiple of 90\xB0.");
        if (gn(s2, 5, -Math.PI * n2.rotationDegrees / 180), n2?.rotationDegrees % 180 != 0) {
          const [t4, r3] = Uo2(e2);
          n2 = dn(s2, 3) * r3 / t4, i2 = dn(s2, 4) * t4 / r3, gn(s2, 4, n2), gn(s2, 3, i2);
        }
      }
      t3.g.addProtoToStream(s2.g(), "mediapipe.NormalizedRect", t3.T, r2);
    }
    t3.g.qa(e2, t3.aa, r2 ?? performance.now()), t3.finishProcessing();
  }
  function Wa2(t3, e2, n2) {
    if (t3.baseOptions?.g()) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
    Ha2(t3, e2, n2, t3.B + 1);
  }
  function za2(t3, e2, n2, r2) {
    if (!t3.baseOptions?.g()) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
    Ha2(t3, e2, n2, r2);
  }
  function Ka2(t3, e2, n2, r2) {
    var i2 = e2.data;
    const s2 = e2.width, o2 = s2 * (e2 = e2.height);
    if ((i2 instanceof Uint8Array || i2 instanceof Float32Array) && i2.length !== o2) throw Error("Unsupported channel count: " + i2.length / o2);
    return t3 = new ya2([i2], n2, false, t3.g.i.canvas, t3.O, s2, e2), r2 ? t3.clone() : t3;
  }
  var Ya2 = class extends $o2 {
    constructor(t3, e2, n2, r2) {
      super(t3), this.g = t3, this.aa = e2, this.T = n2, this.pa = r2, this.O = new sa2();
    }
    l(t3, e2 = true) {
      if ("runningMode" in t3 && fn(this.baseOptions, 2, !!t3.runningMode && "IMAGE" !== t3.runningMode), void 0 !== t3.canvas && this.g.i.canvas !== t3.canvas) throw Error("You must create a new task to reset the canvas.");
      return super.l(t3, e2);
    }
    close() {
      this.O.close(), super.close();
    }
  };
  Ya2.prototype.close = Ya2.prototype.close;
  var $a2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect_in", false), this.j = { detections: [] }, sn(t3 = this.h = new Is2(), 0, 1, e2 = new Ls2()), gn(this.h, 2, 0.5), gn(this.h, 3, 0.3);
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return "minDetectionConfidence" in t3 && gn(this.h, 2, t3.minDetectionConfidence ?? 0.5), "minSuppressionThreshold" in t3 && gn(this.h, 3, t3.minSuppressionThreshold ?? 0.3), this.l(t3);
    }
    D(t3, e2) {
      return this.j = { detections: [] }, Wa2(this, t3, e2), this.j;
    }
    F(t3, e2, n2) {
      return this.j = { detections: [] }, za2(this, t3, n2, e2), this.j;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect_in"), $i2(t3, "detections");
      const e2 = new Di2();
      Xn2(e2, Ps2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect_in"), Vi2(n2, "DETECTIONS:detections"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoVectorListener("detections", (t4, e3) => {
        for (const e4 of t4) t4 = os2(e4), this.j.detections.push(bo2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("detections", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  $a2.prototype.detectForVideo = $a2.prototype.F, $a2.prototype.detect = $a2.prototype.D, $a2.prototype.setOptions = $a2.prototype.o, $a2.createFromModelPath = async function(t3, e2) {
    return Xa2($a2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, $a2.createFromModelBuffer = function(t3, e2) {
    return Xa2($a2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, $a2.createFromOptions = function(t3, e2) {
    return Xa2($a2, t3, e2);
  };
  var qa2 = Ba2([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]);
  var Ja2 = Ba2([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]);
  var Za2 = Ba2([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]);
  var Qa2 = Ba2([474, 475], [475, 476], [476, 477], [477, 474]);
  var tc2 = Ba2([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]);
  var ec2 = Ba2([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]);
  var nc = Ba2([469, 470], [470, 471], [471, 472], [472, 469]);
  var rc2 = Ba2([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]);
  var ic = [...qa2, ...Ja2, ...Za2, ...tc2, ...ec2, ...rc2];
  var sc2 = Ba2([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
  function oc2(t3) {
    t3.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] };
  }
  var ac2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", false), this.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = false, sn(t3 = this.h = new Us2(), 0, 1, e2 = new Ls2()), this.v = new Cs2(), sn(this.h, 0, 3, this.v), this.s = new Is2(), sn(this.h, 0, 2, this.s), pn(this.s, 4, 1), gn(this.s, 2, 0.5), gn(this.v, 2, 0.5), gn(this.h, 4, 0.5);
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return "numFaces" in t3 && pn(this.s, 4, t3.numFaces ?? 1), "minFaceDetectionConfidence" in t3 && gn(this.s, 2, t3.minFaceDetectionConfidence ?? 0.5), "minTrackingConfidence" in t3 && gn(this.h, 4, t3.minTrackingConfidence ?? 0.5), "minFacePresenceConfidence" in t3 && gn(this.v, 2, t3.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in t3 && (this.outputFaceBlendshapes = !!t3.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in t3 && (this.outputFacialTransformationMatrixes = !!t3.outputFacialTransformationMatrixes), this.l(t3);
    }
    D(t3, e2) {
      return oc2(this), Wa2(this, t3, e2), this.j;
    }
    F(t3, e2, n2) {
      return oc2(this), za2(this, t3, n2, e2), this.j;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect"), $i2(t3, "face_landmarks");
      const e2 = new Di2();
      Xn2(e2, Bs2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "NORM_LANDMARKS:face_landmarks"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoVectorListener("face_landmarks", (t4, e3) => {
        for (const e4 of t4) t4 = us(e4), this.j.faceLandmarks.push(ko2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("face_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.outputFaceBlendshapes && ($i2(t3, "blendshapes"), Vi2(n2, "BLENDSHAPES:blendshapes"), this.g.attachProtoVectorListener("blendshapes", (t4, e3) => {
        if (this.outputFaceBlendshapes) for (const e4 of t4) t4 = ns2(e4), this.j.faceBlendshapes.push(Ao2(t4.g() ?? []));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("blendshapes", (t4) => {
        Wo2(this, t4);
      })), this.outputFacialTransformationMatrixes && ($i2(t3, "face_geometry"), Vi2(n2, "FACE_GEOMETRY:face_geometry"), this.g.attachProtoVectorListener("face_geometry", (t4, e3) => {
        if (this.outputFacialTransformationMatrixes) for (const e4 of t4) (t4 = en2(Os2(e4), ls2, 2)) && this.j.facialTransformationMatrixes.push({ rows: un(t4, 1) ?? 0 ?? 0, columns: un(t4, 2) ?? 0 ?? 0, data: Ve(t4, 3, $t2, je()).slice() ?? [] });
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("face_geometry", (t4) => {
        Wo2(this, t4);
      })), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  ac2.prototype.detectForVideo = ac2.prototype.F, ac2.prototype.detect = ac2.prototype.D, ac2.prototype.setOptions = ac2.prototype.o, ac2.createFromModelPath = function(t3, e2) {
    return Xa2(ac2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, ac2.createFromModelBuffer = function(t3, e2) {
    return Xa2(ac2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, ac2.createFromOptions = function(t3, e2) {
    return Xa2(ac2, t3, e2);
  }, ac2.FACE_LANDMARKS_LIPS = qa2, ac2.FACE_LANDMARKS_LEFT_EYE = Ja2, ac2.FACE_LANDMARKS_LEFT_EYEBROW = Za2, ac2.FACE_LANDMARKS_LEFT_IRIS = Qa2, ac2.FACE_LANDMARKS_RIGHT_EYE = tc2, ac2.FACE_LANDMARKS_RIGHT_EYEBROW = ec2, ac2.FACE_LANDMARKS_RIGHT_IRIS = nc, ac2.FACE_LANDMARKS_FACE_OVAL = rc2, ac2.FACE_LANDMARKS_CONTOURS = ic, ac2.FACE_LANDMARKS_TESSELATION = sc2;
  var cc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", true), sn(t3 = this.j = new Gs2(), 0, 1, e2 = new Ls2());
    }
    get baseOptions() {
      return en2(this.j, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.j, 0, 1, t3);
    }
    o(t3) {
      return super.l(t3);
    }
    Oa(t3, e2, n2) {
      const r2 = "function" != typeof e2 ? e2 : {};
      if (this.h = "function" == typeof e2 ? e2 : n2, Wa2(this, t3, r2 ?? {}), !this.h) return this.s;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect"), $i2(t3, "stylized_image");
      const e2 = new Di2();
      Xn2(e2, js2, this.j);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "STYLIZED_IMAGE:stylized_image"), n2.o(e2), Ki2(t3, n2), this.g.U("stylized_image", (t4, e3) => {
        var n3 = !this.h, r2 = t4.data, i2 = t4.width;
        const s2 = i2 * (t4 = t4.height);
        if (r2 instanceof Uint8Array) if (r2.length === 3 * s2) {
          const e4 = new Uint8ClampedArray(4 * s2);
          for (let t5 = 0; t5 < s2; ++t5) e4[4 * t5] = r2[3 * t5], e4[4 * t5 + 1] = r2[3 * t5 + 1], e4[4 * t5 + 2] = r2[3 * t5 + 2], e4[4 * t5 + 3] = 255;
          r2 = new ImageData(e4, i2, t4);
        } else {
          if (r2.length !== 4 * s2) throw Error("Unsupported channel count: " + r2.length / s2);
          r2 = new ImageData(new Uint8ClampedArray(r2.buffer, r2.byteOffset, r2.length), i2, t4);
        }
        else if (!(r2 instanceof WebGLTexture)) throw Error(`Unsupported format: ${r2.constructor.name}`);
        i2 = new Da2([r2], false, false, this.g.i.canvas, this.O, i2, t4), this.s = n3 = n3 ? i2.clone() : i2, this.h && this.h(n3), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("stylized_image", (t4) => {
        this.s = null, this.h && this.h(null), Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  cc2.prototype.stylize = cc2.prototype.Oa, cc2.prototype.setOptions = cc2.prototype.o, cc2.createFromModelPath = function(t3, e2) {
    return Xa2(cc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, cc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(cc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, cc2.createFromOptions = function(t3, e2) {
    return Xa2(cc2, t3, e2);
  };
  var hc2 = Ba2([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
  function uc2(t3) {
    t3.gestures = [], t3.landmarks = [], t3.worldLandmarks = [], t3.handedness = [];
  }
  function lc2(t3) {
    return 0 === t3.gestures.length ? { gestures: [], landmarks: [], worldLandmarks: [], handedness: [], handednesses: [] } : { gestures: t3.gestures, landmarks: t3.landmarks, worldLandmarks: t3.worldLandmarks, handedness: t3.handedness, handednesses: t3.handedness };
  }
  function dc2(t3, e2 = true) {
    const n2 = [];
    for (const i2 of t3) {
      var r2 = ns2(i2);
      t3 = [];
      for (const n3 of r2.g()) r2 = e2 && null != un(n3, 1) ? un(n3, 1) ?? 0 : -1, t3.push({ score: dn(n3, 2) ?? 0, index: r2, categoryName: ln(n3, 3) ?? "" ?? "", displayName: ln(n3, 4) ?? "" ?? "" });
      n2.push(t3);
    }
    return n2;
  }
  var fc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", false), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], sn(t3 = this.j = new Ys2(), 0, 1, e2 = new Ls2()), this.s = new Ks2(), sn(this.j, 0, 2, this.s), this.C = new zs2(), sn(this.s, 0, 3, this.C), this.v = new Ws2(), sn(this.s, 0, 2, this.v), this.h = new Hs2(), sn(this.j, 0, 3, this.h), gn(this.v, 2, 0.5), gn(this.s, 4, 0.5), gn(this.C, 2, 0.5);
    }
    get baseOptions() {
      return en2(this.j, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.j, 0, 1, t3);
    }
    o(t3) {
      if (pn(this.v, 3, t3.numHands ?? 1), "minHandDetectionConfidence" in t3 && gn(this.v, 2, t3.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in t3 && gn(this.s, 4, t3.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in t3 && gn(this.C, 2, t3.minHandPresenceConfidence ?? 0.5), t3.cannedGesturesClassifierOptions) {
        var e2 = new Vs2(), n2 = e2, r2 = To2(t3.cannedGesturesClassifierOptions, en2(this.h, Vs2, 3)?.h());
        sn(n2, 0, 2, r2), sn(this.h, 0, 3, e2);
      } else void 0 === t3.cannedGesturesClassifierOptions && en2(this.h, Vs2, 3)?.g();
      return t3.customGesturesClassifierOptions ? (sn(n2 = e2 = new Vs2(), 0, 2, r2 = To2(t3.customGesturesClassifierOptions, en2(this.h, Vs2, 4)?.h())), sn(this.h, 0, 4, e2)) : void 0 === t3.customGesturesClassifierOptions && en2(this.h, Vs2, 4)?.g(), this.l(t3);
    }
    Ja(t3, e2) {
      return uc2(this), Wa2(this, t3, e2), lc2(this);
    }
    Ka(t3, e2, n2) {
      return uc2(this), za2(this, t3, n2, e2), lc2(this);
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect"), $i2(t3, "hand_gestures"), $i2(t3, "hand_landmarks"), $i2(t3, "world_hand_landmarks"), $i2(t3, "handedness");
      const e2 = new Di2();
      Xn2(e2, Qs2, this.j);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "HAND_GESTURES:hand_gestures"), Vi2(n2, "LANDMARKS:hand_landmarks"), Vi2(n2, "WORLD_LANDMARKS:world_hand_landmarks"), Vi2(n2, "HANDEDNESS:handedness"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoVectorListener("hand_landmarks", (t4, e3) => {
        for (const e4 of t4) {
          t4 = us(e4);
          const n3 = [];
          for (const e5 of rn(t4, hs, 1)) n3.push({ x: dn(e5, 1) ?? 0, y: dn(e5, 2) ?? 0, z: dn(e5, 3) ?? 0, visibility: dn(e5, 4) ?? 0 });
          this.landmarks.push(n3);
        }
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("hand_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoVectorListener("world_hand_landmarks", (t4, e3) => {
        for (const e4 of t4) {
          t4 = cs2(e4);
          const n3 = [];
          for (const e5 of rn(t4, as, 1)) n3.push({ x: dn(e5, 1) ?? 0, y: dn(e5, 2) ?? 0, z: dn(e5, 3) ?? 0, visibility: dn(e5, 4) ?? 0 });
          this.worldLandmarks.push(n3);
        }
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("world_hand_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoVectorListener("hand_gestures", (t4, e3) => {
        this.gestures.push(...dc2(t4, false)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("hand_gestures", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoVectorListener("handedness", (t4, e3) => {
        this.handedness.push(...dc2(t4)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("handedness", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  function pc2(t3) {
    return { landmarks: t3.landmarks, worldLandmarks: t3.worldLandmarks, handednesses: t3.handedness, handedness: t3.handedness };
  }
  fc2.prototype.recognizeForVideo = fc2.prototype.Ka, fc2.prototype.recognize = fc2.prototype.Ja, fc2.prototype.setOptions = fc2.prototype.o, fc2.createFromModelPath = function(t3, e2) {
    return Xa2(fc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, fc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(fc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, fc2.createFromOptions = function(t3, e2) {
    return Xa2(fc2, t3, e2);
  }, fc2.HAND_CONNECTIONS = hc2;
  var gc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", false), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], sn(t3 = this.h = new Ks2(), 0, 1, e2 = new Ls2()), this.s = new zs2(), sn(this.h, 0, 3, this.s), this.j = new Ws2(), sn(this.h, 0, 2, this.j), pn(this.j, 3, 1), gn(this.j, 2, 0.5), gn(this.s, 2, 0.5), gn(this.h, 4, 0.5);
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return "numHands" in t3 && pn(this.j, 3, t3.numHands ?? 1), "minHandDetectionConfidence" in t3 && gn(this.j, 2, t3.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in t3 && gn(this.h, 4, t3.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in t3 && gn(this.s, 2, t3.minHandPresenceConfidence ?? 0.5), this.l(t3);
    }
    D(t3, e2) {
      return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Wa2(this, t3, e2), pc2(this);
    }
    F(t3, e2, n2) {
      return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], za2(this, t3, n2, e2), pc2(this);
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect"), $i2(t3, "hand_landmarks"), $i2(t3, "world_hand_landmarks"), $i2(t3, "handedness");
      const e2 = new Di2();
      Xn2(e2, to2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "LANDMARKS:hand_landmarks"), Vi2(n2, "WORLD_LANDMARKS:world_hand_landmarks"), Vi2(n2, "HANDEDNESS:handedness"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoVectorListener("hand_landmarks", (t4, e3) => {
        for (const e4 of t4) t4 = us(e4), this.landmarks.push(ko2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("hand_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoVectorListener("world_hand_landmarks", (t4, e3) => {
        for (const e4 of t4) t4 = cs2(e4), this.worldLandmarks.push(So2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("world_hand_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoVectorListener("handedness", (t4, e3) => {
        var n3 = this.handedness, r2 = n3.push;
        const i2 = [];
        for (const e4 of t4) {
          t4 = ns2(e4);
          const n4 = [];
          for (const e5 of t4.g()) n4.push({ score: dn(e5, 2) ?? 0, index: un(e5, 1) ?? 0 ?? -1, categoryName: ln(e5, 3) ?? "" ?? "", displayName: ln(e5, 4) ?? "" ?? "" });
          i2.push(n4);
        }
        r2.call(n3, ...i2), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("handedness", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  gc2.prototype.detectForVideo = gc2.prototype.F, gc2.prototype.detect = gc2.prototype.D, gc2.prototype.setOptions = gc2.prototype.o, gc2.createFromModelPath = function(t3, e2) {
    return Xa2(gc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, gc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(gc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, gc2.createFromOptions = function(t3, e2) {
    return Xa2(gc2, t3, e2);
  }, gc2.HAND_CONNECTIONS = hc2;
  var mc2 = Ba2([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
  function yc2(t3) {
    t3.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] };
  }
  function _c2(t3) {
    try {
      if (!t3.C) return t3.h;
      t3.C(t3.h);
    } finally {
      Yo2(t3);
    }
  }
  function vc2(t3, e2) {
    t3 = us(t3), e2.push(ko2(t3));
  }
  var Ec = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "input_frames_image", null, false), this.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = false, sn(t3 = this.j = new io2(), 0, 1, e2 = new Ls2()), this.J = new zs2(), sn(this.j, 0, 2, this.J), this.Z = new eo2(), sn(this.j, 0, 3, this.Z), this.s = new Is2(), sn(this.j, 0, 4, this.s), this.H = new Cs2(), sn(this.j, 0, 5, this.H), this.v = new no2(), sn(this.j, 0, 6, this.v), this.K = new ro2(), sn(this.j, 0, 7, this.K), gn(this.s, 2, 0.5), gn(this.s, 3, 0.3), gn(this.H, 2, 0.5), gn(this.v, 2, 0.5), gn(this.v, 3, 0.3), gn(this.K, 2, 0.5), gn(this.J, 2, 0.5);
    }
    get baseOptions() {
      return en2(this.j, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.j, 0, 1, t3);
    }
    o(t3) {
      return "minFaceDetectionConfidence" in t3 && gn(this.s, 2, t3.minFaceDetectionConfidence ?? 0.5), "minFaceSuppressionThreshold" in t3 && gn(this.s, 3, t3.minFaceSuppressionThreshold ?? 0.3), "minFacePresenceConfidence" in t3 && gn(this.H, 2, t3.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in t3 && (this.outputFaceBlendshapes = !!t3.outputFaceBlendshapes), "minPoseDetectionConfidence" in t3 && gn(this.v, 2, t3.minPoseDetectionConfidence ?? 0.5), "minPoseSuppressionThreshold" in t3 && gn(this.v, 3, t3.minPoseSuppressionThreshold ?? 0.3), "minPosePresenceConfidence" in t3 && gn(this.K, 2, t3.minPosePresenceConfidence ?? 0.5), "outputPoseSegmentationMasks" in t3 && (this.outputPoseSegmentationMasks = !!t3.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in t3 && gn(this.J, 2, t3.minHandLandmarksConfidence ?? 0.5), this.l(t3);
    }
    D(t3, e2, n2) {
      const r2 = "function" != typeof e2 ? e2 : {};
      return this.C = "function" == typeof e2 ? e2 : n2, yc2(this), Wa2(this, t3, r2), _c2(this);
    }
    F(t3, e2, n2, r2) {
      const i2 = "function" != typeof n2 ? n2 : {};
      return this.C = "function" == typeof n2 ? n2 : r2, yc2(this), za2(this, t3, i2, e2), _c2(this);
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "input_frames_image"), $i2(t3, "pose_landmarks"), $i2(t3, "pose_world_landmarks"), $i2(t3, "face_landmarks"), $i2(t3, "left_hand_landmarks"), $i2(t3, "left_hand_world_landmarks"), $i2(t3, "right_hand_landmarks"), $i2(t3, "right_hand_world_landmarks");
      const e2 = new Di2(), n2 = new bi2();
      Ke2(n2, 1, ae2("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), ""), function(t4, e3) {
        if (null != e3) if (Array.isArray(e3)) De2(t4, 2, Re2(e3));
        else {
          if (!("string" == typeof e3 || e3 instanceof N2 || O2(e3))) throw Error("invalid value in Any.value field: " + e3 + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
          Ke2(t4, 2, ft2(e3, false), U2());
        }
      }(n2, this.j.g());
      const r2 = new Xi2();
      Gi2(r2, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), hn(r2, 8, bi2, n2), ji2(r2, "IMAGE:input_frames_image"), Vi2(r2, "POSE_LANDMARKS:pose_landmarks"), Vi2(r2, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), Vi2(r2, "FACE_LANDMARKS:face_landmarks"), Vi2(r2, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), Vi2(r2, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), Vi2(r2, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), Vi2(r2, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), r2.o(e2), Ki2(t3, r2), zo2(this, t3), this.g.attachProtoListener("pose_landmarks", (t4, e3) => {
        vc2(t4, this.h.poseLandmarks), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("pose_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoListener("pose_world_landmarks", (t4, e3) => {
        var n3 = this.h.poseWorldLandmarks;
        t4 = cs2(t4), n3.push(So2(t4)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("pose_world_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.outputPoseSegmentationMasks && (Vi2(r2, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), Ko2(this, "pose_segmentation_mask"), this.g.U("pose_segmentation_mask", (t4, e3) => {
        this.h.poseSegmentationMasks = [Ka2(this, t4, true, !this.C)], Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("pose_segmentation_mask", (t4) => {
        this.h.poseSegmentationMasks = [], Wo2(this, t4);
      })), this.g.attachProtoListener("face_landmarks", (t4, e3) => {
        vc2(t4, this.h.faceLandmarks), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("face_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.outputFaceBlendshapes && ($i2(t3, "extra_blendshapes"), Vi2(r2, "FACE_BLENDSHAPES:extra_blendshapes"), this.g.attachProtoListener("extra_blendshapes", (t4, e3) => {
        var n3 = this.h.faceBlendshapes;
        this.outputFaceBlendshapes && (t4 = ns2(t4), n3.push(Ao2(t4.g() ?? []))), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("extra_blendshapes", (t4) => {
        Wo2(this, t4);
      })), this.g.attachProtoListener("left_hand_landmarks", (t4, e3) => {
        vc2(t4, this.h.leftHandLandmarks), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("left_hand_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoListener("left_hand_world_landmarks", (t4, e3) => {
        var n3 = this.h.leftHandWorldLandmarks;
        t4 = cs2(t4), n3.push(So2(t4)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("left_hand_world_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoListener("right_hand_landmarks", (t4, e3) => {
        vc2(t4, this.h.rightHandLandmarks), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("right_hand_landmarks", (t4) => {
        Wo2(this, t4);
      }), this.g.attachProtoListener("right_hand_world_landmarks", (t4, e3) => {
        var n3 = this.h.rightHandWorldLandmarks;
        t4 = cs2(t4), n3.push(So2(t4)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("right_hand_world_landmarks", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  Ec.prototype.detectForVideo = Ec.prototype.F, Ec.prototype.detect = Ec.prototype.D, Ec.prototype.setOptions = Ec.prototype.o, Ec.createFromModelPath = function(t3, e2) {
    return Xa2(Ec, t3, { baseOptions: { modelAssetPath: e2 } });
  }, Ec.createFromModelBuffer = function(t3, e2) {
    return Xa2(Ec, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, Ec.createFromOptions = function(t3, e2) {
    return Xa2(Ec, t3, e2);
  }, Ec.HAND_CONNECTIONS = hc2, Ec.POSE_CONNECTIONS = mc2, Ec.FACE_LANDMARKS_LIPS = qa2, Ec.FACE_LANDMARKS_LEFT_EYE = Ja2, Ec.FACE_LANDMARKS_LEFT_EYEBROW = Za2, Ec.FACE_LANDMARKS_LEFT_IRIS = Qa2, Ec.FACE_LANDMARKS_RIGHT_EYE = tc2, Ec.FACE_LANDMARKS_RIGHT_EYEBROW = ec2, Ec.FACE_LANDMARKS_RIGHT_IRIS = nc, Ec.FACE_LANDMARKS_FACE_OVAL = rc2, Ec.FACE_LANDMARKS_CONTOURS = ic, Ec.FACE_LANDMARKS_TESSELATION = sc2;
  var wc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "input_image", "norm_rect", true), this.j = { classifications: [] }, sn(t3 = this.h = new ao2(), 0, 1, e2 = new Ls2());
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return sn(this.h, 0, 2, To2(t3, en2(this.h, ws2, 2))), this.l(t3);
    }
    sa(t3, e2) {
      return this.j = { classifications: [] }, Wa2(this, t3, e2), this.j;
    }
    ta(t3, e2, n2) {
      return this.j = { classifications: [] }, za2(this, t3, n2, e2), this.j;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "input_image"), Yi2(t3, "norm_rect"), $i2(t3, "classifications");
      const e2 = new Di2();
      Xn2(e2, co2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), ji2(n2, "IMAGE:input_image"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "CLASSIFICATIONS:classifications"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoListener("classifications", (t4, e3) => {
        this.j = function(t5) {
          const e4 = { classifications: rn(t5, ps, 1).map((t6) => Ao2(en2(t6, ts2, 4)?.g() ?? [], un(t6, 2) ?? 0, ln(t6, 3) ?? "")) };
          return null != ie2(Ce(t5, 2)) && (e4.timestampMs = ie2(Ce(t5, 2)) ?? 0), e4;
        }(gs2(t4)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("classifications", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  wc2.prototype.classifyForVideo = wc2.prototype.ta, wc2.prototype.classify = wc2.prototype.sa, wc2.prototype.setOptions = wc2.prototype.o, wc2.createFromModelPath = function(t3, e2) {
    return Xa2(wc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, wc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(wc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, wc2.createFromOptions = function(t3, e2) {
    return Xa2(wc2, t3, e2);
  };
  var Tc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", true), this.h = new ho2(), this.embeddings = { embeddings: [] }, sn(t3 = this.h, 0, 1, e2 = new Ls2());
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      var e2 = this.h, n2 = en2(this.h, As2, 2);
      return n2 = n2 ? n2.clone() : new As2(), void 0 !== t3.l2Normalize ? fn(n2, 1, t3.l2Normalize) : "l2Normalize" in t3 && De2(n2, 1), void 0 !== t3.quantize ? fn(n2, 2, t3.quantize) : "quantize" in t3 && De2(n2, 2), sn(e2, 0, 2, n2), this.l(t3);
    }
    za(t3, e2) {
      return Wa2(this, t3, e2), this.embeddings;
    }
    Aa(t3, e2, n2) {
      return za2(this, t3, n2, e2), this.embeddings;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect"), $i2(t3, "embeddings_out");
      const e2 = new Di2();
      Xn2(e2, uo2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "EMBEDDINGS:embeddings_out"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoListener("embeddings_out", (t4, e3) => {
        t4 = Es2(t4), this.embeddings = function(t5) {
          return { embeddings: rn(t5, _s2, 1).map((t6) => {
            const e4 = { headIndex: un(t6, 3) ?? 0 ?? -1, headName: ln(t6, 4) ?? "" ?? "" };
            if (void 0 !== tn(t6, ms2, $e2(t6, 1))) t6 = Ve(t6 = en2(t6, ms2, $e2(t6, 1)), 1, $t2, je()), e4.floatEmbedding = t6.slice();
            else {
              const n3 = new Uint8Array(0);
              e4.quantizedEmbedding = en2(t6, ys2, $e2(t6, 2))?.oa()?.h() ?? n3;
            }
            return e4;
          }), timestampMs: ie2(Ce(t5, 2)) ?? 0 };
        }(t4), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("embeddings_out", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  Tc2.cosineSimilarity = function(t3, e2) {
    if (t3.floatEmbedding && e2.floatEmbedding) t3 = Lo2(t3.floatEmbedding, e2.floatEmbedding);
    else {
      if (!t3.quantizedEmbedding || !e2.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
      t3 = Lo2(xo2(t3.quantizedEmbedding), xo2(e2.quantizedEmbedding));
    }
    return t3;
  }, Tc2.prototype.embedForVideo = Tc2.prototype.Aa, Tc2.prototype.embed = Tc2.prototype.za, Tc2.prototype.setOptions = Tc2.prototype.o, Tc2.createFromModelPath = function(t3, e2) {
    return Xa2(Tc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, Tc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(Tc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, Tc2.createFromOptions = function(t3, e2) {
    return Xa2(Tc2, t3, e2);
  };
  var Ac2 = class {
    constructor(t3, e2, n2) {
      this.confidenceMasks = t3, this.categoryMask = e2, this.qualityScores = n2;
    }
    close() {
      this.confidenceMasks?.forEach((t3) => {
        t3.close();
      }), this.categoryMask?.close();
    }
  };
  function bc2(t3) {
    t3.categoryMask = void 0, t3.confidenceMasks = void 0, t3.qualityScores = void 0;
  }
  function kc2(t3) {
    try {
      const e2 = new Ac2(t3.confidenceMasks, t3.categoryMask, t3.qualityScores);
      if (!t3.j) return e2;
      t3.j(e2);
    } finally {
      Yo2(t3);
    }
  }
  Ac2.prototype.close = Ac2.prototype.close;
  var Sc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", false), this.s = [], this.outputCategoryMask = false, this.outputConfidenceMasks = true, this.h = new mo2(), this.v = new lo2(), sn(this.h, 0, 3, this.v), sn(t3 = this.h, 0, 1, e2 = new Ls2());
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return void 0 !== t3.displayNamesLocale ? De2(this.h, 2, ae2(t3.displayNamesLocale)) : "displayNamesLocale" in t3 && De2(this.h, 2), "outputCategoryMask" in t3 && (this.outputCategoryMask = t3.outputCategoryMask ?? false), "outputConfidenceMasks" in t3 && (this.outputConfidenceMasks = t3.outputConfidenceMasks ?? true), super.l(t3);
    }
    I() {
      !function(t3) {
        const e2 = rn(t3.da(), Xi2, 1).filter((t4) => (ln(t4, 1) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));
        if (t3.s = [], e2.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
        1 === e2.length && (en2(e2[0], Di2, 7)?.l()?.g() ?? /* @__PURE__ */ new Map()).forEach((e3, n2) => {
          t3.s[Number(n2)] = ln(e3, 1) ?? "";
        });
      }(this);
    }
    segment(t3, e2, n2) {
      const r2 = "function" != typeof e2 ? e2 : {};
      return this.j = "function" == typeof e2 ? e2 : n2, bc2(this), Wa2(this, t3, r2), kc2(this);
    }
    Ma(t3, e2, n2, r2) {
      const i2 = "function" != typeof n2 ? n2 : {};
      return this.j = "function" == typeof n2 ? n2 : r2, bc2(this), za2(this, t3, i2, e2), kc2(this);
    }
    Da() {
      return this.s;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect");
      const e2 = new Di2();
      Xn2(e2, yo2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), n2.o(e2), Ki2(t3, n2), zo2(this, t3), this.outputConfidenceMasks && ($i2(t3, "confidence_masks"), Vi2(n2, "CONFIDENCE_MASKS:confidence_masks"), Ko2(this, "confidence_masks"), this.g.ca("confidence_masks", (t4, e3) => {
        this.confidenceMasks = t4.map((t5) => Ka2(this, t5, true, !this.j)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("confidence_masks", (t4) => {
        this.confidenceMasks = [], Wo2(this, t4);
      })), this.outputCategoryMask && ($i2(t3, "category_mask"), Vi2(n2, "CATEGORY_MASK:category_mask"), Ko2(this, "category_mask"), this.g.U("category_mask", (t4, e3) => {
        this.categoryMask = Ka2(this, t4, false, !this.j), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("category_mask", (t4) => {
        this.categoryMask = void 0, Wo2(this, t4);
      })), $i2(t3, "quality_scores"), Vi2(n2, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", (t4, e3) => {
        this.qualityScores = t4, Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("quality_scores", (t4) => {
        this.categoryMask = void 0, Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  Sc2.prototype.getLabels = Sc2.prototype.Da, Sc2.prototype.segmentForVideo = Sc2.prototype.Ma, Sc2.prototype.segment = Sc2.prototype.segment, Sc2.prototype.setOptions = Sc2.prototype.o, Sc2.createFromModelPath = function(t3, e2) {
    return Xa2(Sc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, Sc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(Sc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, Sc2.createFromOptions = function(t3, e2) {
    return Xa2(Sc2, t3, e2);
  };
  var xc2 = class {
    constructor(t3, e2, n2) {
      this.confidenceMasks = t3, this.categoryMask = e2, this.qualityScores = n2;
    }
    close() {
      this.confidenceMasks?.forEach((t3) => {
        t3.close();
      }), this.categoryMask?.close();
    }
  };
  xc2.prototype.close = xc2.prototype.close;
  var Lc2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Rc2 = [0, oi2, -2];
  var Fc = [0, Qr2, -3, hi2, Qr2, -1];
  var Ic2 = [0, Fc];
  var Mc2 = [0, Fc, oi2, -1];
  var Pc2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Oc = [0, Qr2, -1, hi2];
  var Cc2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Uc2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  var Dc2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 15];
  var Nc2 = class extends Hn2 {
    constructor(t3) {
      super(t3);
    }
  };
  Nc2.prototype.g = Ai([0, pi2, [0, Dc2, gi2, Fc, gi2, [0, Fc, Rc2], gi2, Ic2, gi2, [0, Ic2, Rc2], gi2, Oc, gi2, [0, Qr2, -3, hi2, vi2], gi2, [0, Qr2, -3, hi2], gi2, [0, fi2, Qr2, -2, hi2, oi2, hi2, -1, 2, Qr2, Rc2], gi2, Mc2, gi2, [0, Mc2, Rc2], Qr2, Rc2, fi2, gi2, [0, Qr2, -3, hi2, Rc2, -1], gi2, [0, pi2, Oc]], fi2, [0, fi2, oi2, -1, hi2]]);
  var Bc = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect_in", false), this.outputCategoryMask = false, this.outputConfidenceMasks = true, this.h = new mo2(), this.s = new lo2(), sn(this.h, 0, 3, this.s), sn(t3 = this.h, 0, 1, e2 = new Ls2());
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return "outputCategoryMask" in t3 && (this.outputCategoryMask = t3.outputCategoryMask ?? false), "outputConfidenceMasks" in t3 && (this.outputConfidenceMasks = t3.outputConfidenceMasks ?? true), super.l(t3);
    }
    segment(t3, e2, n2, r2) {
      const i2 = "function" != typeof n2 ? n2 : {};
      this.j = "function" == typeof n2 ? n2 : r2, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n2 = this.B + 1, r2 = new Nc2();
      const s2 = new Uc2();
      var o2 = new Lc2();
      if (pn(o2, 1, 255), sn(s2, 0, 12, o2), e2.keypoint && e2.scribble) throw Error("Cannot provide both keypoint and scribble.");
      if (e2.keypoint) {
        var a2 = new Pc2();
        fn(a2, 3, true), gn(a2, 1, e2.keypoint.x), gn(a2, 2, e2.keypoint.y), on(s2, 5, Dc2, a2);
      } else {
        if (!e2.scribble) throw Error("Must provide either a keypoint or a scribble.");
        for (a2 of (o2 = new Cc2(), e2.scribble)) fn(e2 = new Pc2(), 3, true), gn(e2, 1, a2.x), gn(e2, 2, a2.y), hn(o2, 1, Pc2, e2);
        on(s2, 15, Dc2, o2);
      }
      hn(r2, 1, Uc2, s2), this.g.addProtoToStream(r2.g(), "drishti.RenderData", "roi_in", n2), Wa2(this, t3, i2);
      t: {
        try {
          const t4 = new xc2(this.confidenceMasks, this.categoryMask, this.qualityScores);
          if (!this.j) {
            var c2 = t4;
            break t;
          }
          this.j(t4);
        } finally {
          Yo2(this);
        }
        c2 = void 0;
      }
      return c2;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "roi_in"), Yi2(t3, "norm_rect_in");
      const e2 = new Di2();
      Xn2(e2, yo2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "ROI:roi_in"), ji2(n2, "NORM_RECT:norm_rect_in"), n2.o(e2), Ki2(t3, n2), zo2(this, t3), this.outputConfidenceMasks && ($i2(t3, "confidence_masks"), Vi2(n2, "CONFIDENCE_MASKS:confidence_masks"), Ko2(this, "confidence_masks"), this.g.ca("confidence_masks", (t4, e3) => {
        this.confidenceMasks = t4.map((t5) => Ka2(this, t5, true, !this.j)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("confidence_masks", (t4) => {
        this.confidenceMasks = [], Wo2(this, t4);
      })), this.outputCategoryMask && ($i2(t3, "category_mask"), Vi2(n2, "CATEGORY_MASK:category_mask"), Ko2(this, "category_mask"), this.g.U("category_mask", (t4, e3) => {
        this.categoryMask = Ka2(this, t4, false, !this.j), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("category_mask", (t4) => {
        this.categoryMask = void 0, Wo2(this, t4);
      })), $i2(t3, "quality_scores"), Vi2(n2, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", (t4, e3) => {
        this.qualityScores = t4, Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("quality_scores", (t4) => {
        this.categoryMask = void 0, Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  Bc.prototype.segment = Bc.prototype.segment, Bc.prototype.setOptions = Bc.prototype.o, Bc.createFromModelPath = function(t3, e2) {
    return Xa2(Bc, t3, { baseOptions: { modelAssetPath: e2 } });
  }, Bc.createFromModelBuffer = function(t3, e2) {
    return Xa2(Bc, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, Bc.createFromOptions = function(t3, e2) {
    return Xa2(Bc, t3, e2);
  };
  var Gc2 = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "input_frame_gpu", "norm_rect", false), this.j = { detections: [] }, sn(t3 = this.h = new _o2(), 0, 1, e2 = new Ls2());
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return void 0 !== t3.displayNamesLocale ? De2(this.h, 2, ae2(t3.displayNamesLocale)) : "displayNamesLocale" in t3 && De2(this.h, 2), void 0 !== t3.maxResults ? pn(this.h, 3, t3.maxResults) : "maxResults" in t3 && De2(this.h, 3), void 0 !== t3.scoreThreshold ? gn(this.h, 4, t3.scoreThreshold) : "scoreThreshold" in t3 && De2(this.h, 4), void 0 !== t3.categoryAllowlist ? mn(this.h, 5, t3.categoryAllowlist) : "categoryAllowlist" in t3 && De2(this.h, 5), void 0 !== t3.categoryDenylist ? mn(this.h, 6, t3.categoryDenylist) : "categoryDenylist" in t3 && De2(this.h, 6), this.l(t3);
    }
    D(t3, e2) {
      return this.j = { detections: [] }, Wa2(this, t3, e2), this.j;
    }
    F(t3, e2, n2) {
      return this.j = { detections: [] }, za2(this, t3, n2, e2), this.j;
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "input_frame_gpu"), Yi2(t3, "norm_rect"), $i2(t3, "detections");
      const e2 = new Di2();
      Xn2(e2, vo2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.ObjectDetectorGraph"), ji2(n2, "IMAGE:input_frame_gpu"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "DETECTIONS:detections"), n2.o(e2), Ki2(t3, n2), this.g.attachProtoVectorListener("detections", (t4, e3) => {
        for (const e4 of t4) t4 = os2(e4), this.j.detections.push(bo2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("detections", (t4) => {
        Wo2(this, t4);
      }), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  Gc2.prototype.detectForVideo = Gc2.prototype.F, Gc2.prototype.detect = Gc2.prototype.D, Gc2.prototype.setOptions = Gc2.prototype.o, Gc2.createFromModelPath = async function(t3, e2) {
    return Xa2(Gc2, t3, { baseOptions: { modelAssetPath: e2 } });
  }, Gc2.createFromModelBuffer = function(t3, e2) {
    return Xa2(Gc2, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, Gc2.createFromOptions = function(t3, e2) {
    return Xa2(Gc2, t3, e2);
  };
  var jc2 = class {
    constructor(t3, e2, n2) {
      this.landmarks = t3, this.worldLandmarks = e2, this.segmentationMasks = n2;
    }
    close() {
      this.segmentationMasks?.forEach((t3) => {
        t3.close();
      });
    }
  };
  function Vc(t3) {
    t3.landmarks = [], t3.worldLandmarks = [], t3.segmentationMasks = void 0;
  }
  function Xc(t3) {
    try {
      const e2 = new jc2(t3.landmarks, t3.worldLandmarks, t3.segmentationMasks);
      if (!t3.s) return e2;
      t3.s(e2);
    } finally {
      Yo2(t3);
    }
  }
  jc2.prototype.close = jc2.prototype.close;
  var Hc = class extends Ya2 {
    constructor(t3, e2) {
      super(new Va2(t3, e2), "image_in", "norm_rect", false), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = false, sn(t3 = this.h = new Eo2(), 0, 1, e2 = new Ls2()), this.v = new ro2(), sn(this.h, 0, 3, this.v), this.j = new no2(), sn(this.h, 0, 2, this.j), pn(this.j, 4, 1), gn(this.j, 2, 0.5), gn(this.v, 2, 0.5), gn(this.h, 4, 0.5);
    }
    get baseOptions() {
      return en2(this.h, Ls2, 1);
    }
    set baseOptions(t3) {
      sn(this.h, 0, 1, t3);
    }
    o(t3) {
      return "numPoses" in t3 && pn(this.j, 4, t3.numPoses ?? 1), "minPoseDetectionConfidence" in t3 && gn(this.j, 2, t3.minPoseDetectionConfidence ?? 0.5), "minTrackingConfidence" in t3 && gn(this.h, 4, t3.minTrackingConfidence ?? 0.5), "minPosePresenceConfidence" in t3 && gn(this.v, 2, t3.minPosePresenceConfidence ?? 0.5), "outputSegmentationMasks" in t3 && (this.outputSegmentationMasks = t3.outputSegmentationMasks ?? false), this.l(t3);
    }
    D(t3, e2, n2) {
      const r2 = "function" != typeof e2 ? e2 : {};
      return this.s = "function" == typeof e2 ? e2 : n2, Vc(this), Wa2(this, t3, r2), Xc(this);
    }
    F(t3, e2, n2, r2) {
      const i2 = "function" != typeof n2 ? n2 : {};
      return this.s = "function" == typeof n2 ? n2 : r2, Vc(this), za2(this, t3, i2, e2), Xc(this);
    }
    m() {
      var t3 = new qi2();
      Yi2(t3, "image_in"), Yi2(t3, "norm_rect"), $i2(t3, "normalized_landmarks"), $i2(t3, "world_landmarks"), $i2(t3, "segmentation_masks");
      const e2 = new Di2();
      Xn2(e2, wo2, this.h);
      const n2 = new Xi2();
      Gi2(n2, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), ji2(n2, "IMAGE:image_in"), ji2(n2, "NORM_RECT:norm_rect"), Vi2(n2, "NORM_LANDMARKS:normalized_landmarks"), Vi2(n2, "WORLD_LANDMARKS:world_landmarks"), n2.o(e2), Ki2(t3, n2), zo2(this, t3), this.g.attachProtoVectorListener("normalized_landmarks", (t4, e3) => {
        this.landmarks = [];
        for (const e4 of t4) t4 = us(e4), this.landmarks.push(ko2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("normalized_landmarks", (t4) => {
        this.landmarks = [], Wo2(this, t4);
      }), this.g.attachProtoVectorListener("world_landmarks", (t4, e3) => {
        this.worldLandmarks = [];
        for (const e4 of t4) t4 = cs2(e4), this.worldLandmarks.push(So2(t4));
        Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("world_landmarks", (t4) => {
        this.worldLandmarks = [], Wo2(this, t4);
      }), this.outputSegmentationMasks && (Vi2(n2, "SEGMENTATION_MASK:segmentation_masks"), Ko2(this, "segmentation_masks"), this.g.ca("segmentation_masks", (t4, e3) => {
        this.segmentationMasks = t4.map((t5) => Ka2(this, t5, true, !this.s)), Wo2(this, e3);
      }), this.g.attachEmptyPacketListener("segmentation_masks", (t4) => {
        this.segmentationMasks = [], Wo2(this, t4);
      })), t3 = t3.g(), this.setGraph(new Uint8Array(t3), true);
    }
  };
  Hc.prototype.detectForVideo = Hc.prototype.F, Hc.prototype.detect = Hc.prototype.D, Hc.prototype.setOptions = Hc.prototype.o, Hc.createFromModelPath = function(t3, e2) {
    return Xa2(Hc, t3, { baseOptions: { modelAssetPath: e2 } });
  }, Hc.createFromModelBuffer = function(t3, e2) {
    return Xa2(Hc, t3, { baseOptions: { modelAssetBuffer: e2 } });
  }, Hc.createFromOptions = function(t3, e2) {
    return Xa2(Hc, t3, e2);
  }, Hc.POSE_CONNECTIONS = mc2;

  // src/hands.js
  var script = (src) => new Promise((ok, no3) => {
    const e2 = document.createElement("script");
    e2.src = src;
    e2.onload = ok;
    e2.onerror = () => no3(new Error("could not load " + src));
    document.head.append(e2);
  });
  async function bytes(name) {
    const A3 = window.__ASSETS ||= {};
    if (!A3[name]) await script("assets/" + name + ".js");
    const b2 = atob(A3[name]), u3 = new Uint8Array(b2.length);
    for (let i2 = 0; i2 < b2.length; i2++) u3[i2] = b2.charCodeAt(i2);
    delete A3[name];
    return u3;
  }
  var Tracker = class {
    constructor(video2) {
      this.video = video2;
      this.hands = [];
      this.faces = [];
      this.ready = false;
      this.live = false;
      this.wantFaces = false;
      this.turn = 0;
      this.hold = 350;
      this.nextId = 1;
      this.motion = { L: null, R: null };
      this.crop = [0, 1].map(() => {
        const c2 = document.createElement("canvas");
        c2.width = 448;
        c2.height = 448;
        return c2;
      });
      this.small = document.createElement("canvas");
      this.small.width = 64;
      this.small.height = 36;
      this.sctx = this.small.getContext("2d", { willReadFrequently: true });
    }
    async startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error("no camera api"), { name: "NotFoundError" });
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" } });
      this.video.srcObject = this.stream;
      await this.video.play();
      this.live = true;
    }
    stop() {
      this.live = false;
      this.stream?.getTracks().forEach((t3) => t3.stop());
      this.video.srcObject = null;
      this.hands = [];
      this.faces = [];
    }
    async load(progress2 = () => {
    }) {
      progress2(0.05);
      if (!self.ModuleFactory) await script("assets/vision_loader.js");
      this.factory = self.ModuleFactory;
      progress2(0.15);
      this.wasm = await bytes("vision_wasm");
      progress2(0.5);
      this.files = { wasmLoaderPath: "", wasmBinaryPath: "vision.wasm" };
      const model = await bytes("hand_model");
      progress2(0.75);
      const make2 = (delegate) => this.arm() && gc2.createFromOptions(this.files, {
        baseOptions: { modelAssetBuffer: model.slice(), delegate },
        runningMode: "VIDEO",
        numHands: 2,
        minHandDetectionConfidence: 0.45,
        minHandPresenceConfidence: 0.45,
        minTrackingConfidence: 0.4
      });
      try {
        this.lm = [await make2("GPU"), await make2("GPU")];
        this.delegate = "GPU";
      } catch (e2) {
        this.lm = [await make2("CPU"), await make2("CPU")];
        this.delegate = "CPU";
      }
      progress2(1);
      this.ready = true;
    }
    arm() {
      const f = this.factory, wasmBinary = this.wasm;
      self.ModuleFactory = (m2) => f(Object.assign(m2, { wasmBinary }));
      return true;
    }
    // each tracker needs a fresh engine
    async loadFaces() {
      if (this.fl || !this.files) return;
      const model = await bytes("face_model");
      const make2 = (delegate) => this.arm() && ac2.createFromOptions(this.files, { baseOptions: { modelAssetBuffer: model.slice(), delegate }, runningMode: "VIDEO", numFaces: 2, minFaceDetectionConfidence: 0.4, minTrackingConfidence: 0.4 });
      try {
        this.fl = await make2("GPU");
      } catch (e2) {
        this.fl = await make2("CPU");
      }
    }
    // Called once per drawn frame; does at most one model run per call.
    tick(now2) {
      const v2 = this.video;
      if (!this.live || v2.readyState < 2) return;
      this.hands = this.hands.filter((h2) => now2 - h2.seen < this.hold);
      if (v2.currentTime === this.lastT) return;
      this.lastT = v2.currentTime;
      const gap = now2 - (this.lastRun || now2);
      this.lastRun = now2;
      this.gap = (this.gap || 40) * 0.8 + Math.min(gap, 900) * 0.2;
      this.hold = Math.min(1800, Math.max(350, this.gap * 5));
      const ts3 = this.ts = Math.max((this.ts || 0) + 1, Math.round(now2));
      if (this.wantFaces && this.fl) {
        const r3 = this.fl.detectForVideo(v2, ts3);
        this.faces = r3.faceLandmarks.map((l) => l.map((p3) => ({ x: 1 - p3.x, y: p3.y })));
        return;
      }
      if (!this.ready) return;
      const i2 = this.turn ^= 1, W4 = v2.videoWidth, H4 = v2.videoHeight, c2 = this.crop[i2], w3 = W4 * 0.56, x0 = i2 ? W4 - w3 : 0, side = Math.max(w3, H4);
      const k3 = 448 / side, g3 = c2.getContext("2d");
      g3.fillStyle = "#000";
      g3.fillRect(0, 0, 448, 448);
      g3.drawImage(v2, x0, 0, w3, H4, 0, 0, w3 * k3, H4 * k3);
      const r2 = this.lm[i2].detectForVideo(c2, ts3);
      for (const l of r2.landmarks) {
        const q3 = l.map((p3) => ({ x: 1 - (x0 + p3.x * 448 / k3) / W4, y: p3.y * 448 / k3 / H4 }));
        const mid = [9, 9, 8, 4].reduce((a2, n2) => ({ x: a2.x + q3[n2].x / 4, y: a2.y + q3[n2].y / 4 }), { x: 0, y: 0 });
        this.#merge(mid, Math.hypot(q3[0].x - q3[9].x, (q3[0].y - q3[9].y) * H4 / W4), now2);
      }
      this.#motion(v2);
    }
    #merge(p3, size, now2) {
      let best = null, bd = 0.16;
      for (const h2 of this.hands) {
        const d2 = Math.hypot(h2.x - p3.x, h2.y - p3.y);
        if (d2 < bd) {
          bd = d2;
          best = h2;
        }
      }
      if (best) {
        const a2 = Math.min(0.9, 0.35 + bd * 9);
        best.x += (p3.x - best.x) * a2;
        best.y += (p3.y - best.y) * a2;
        best.seen = now2;
        best.n++;
        best.size = size;
      } else this.hands.push({ id: "h" + this.nextId++, x: p3.x, y: p3.y, size, seen: now2, n: 1 });
    }
    // Coarse movement in each half of the picture: a helper for a toddler whose hands are not recognised.
    #motion(v2) {
      const s2 = this.sctx;
      s2.drawImage(v2, 0, 0, 64, 36);
      const d2 = s2.getImageData(0, 0, 64, 36).data, n2 = new Float32Array(64 * 36);
      for (let i2 = 0; i2 < n2.length; i2++) n2[i2] = (d2[i2 * 4] + d2[i2 * 4 + 1] + d2[i2 * 4 + 2]) / 3;
      if (this.prev) for (const key2 of ["L", "R"]) {
        let sx = 0, sy = 0, sw = 0;
        for (let y3 = 0; y3 < 36; y3++) for (let x2 = 0; x2 < 64; x2++) {
          const mx = 63 - x2;
          if (mx < 32 !== (key2 === "L")) continue;
          const df = Math.abs(n2[y3 * 64 + x2] - this.prev[y3 * 64 + x2]);
          if (df < 26) continue;
          const w3 = df * (1.6 - y3 / 36);
          sx += mx * w3;
          sy += y3 * w3;
          sw += w3;
        }
        this.motion[key2] = sw > 1500 ? { x: sx / sw / 64, y: sy / sw / 36 } : null;
      }
      this.prev = n2;
    }
  };

  // src/audio.js
  var ac3;
  var out;
  var music;
  var noiseBuf;
  var windNode;
  var sirenNode;
  var muted = false;
  function audio() {
    if (!ac3) {
      try {
        ac3 = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e2) {
        return null;
      }
      out = ac3.createDynamicsCompressor();
      out.connect(ac3.destination);
      music = ac3.createGain();
      music.gain.value = 0.5;
      music.connect(out);
      noiseBuf = ac3.createBuffer(1, ac3.sampleRate * 2, ac3.sampleRate);
      const d2 = noiseBuf.getChannelData(0);
      for (let i2 = 0; i2 < d2.length; i2++) d2[i2] = Math.random() * 2 - 1;
    }
    if (ac3.state === "suspended") ac3.resume();
    return ac3;
  }
  function tone(f, d2 = 0.2, type = "sine", v2 = 0.15, when = 0, slide, dest) {
    if (muted || !audio()) return;
    const t3 = ac3.currentTime + when, o2 = ac3.createOscillator(), g3 = ac3.createGain();
    o2.type = type;
    o2.frequency.setValueAtTime(f, t3);
    if (slide) o2.frequency.exponentialRampToValueAtTime(slide, t3 + d2);
    g3.gain.setValueAtTime(1e-4, t3);
    g3.gain.exponentialRampToValueAtTime(v2, t3 + 8e-3);
    g3.gain.exponentialRampToValueAtTime(1e-4, t3 + d2);
    o2.connect(g3).connect(dest || out);
    o2.start(t3);
    o2.stop(t3 + d2 + 0.03);
  }
  function hiss(d2, f, v2, when = 0, type = "bandpass", q3 = 1) {
    if (muted || !audio()) return;
    const t3 = ac3.currentTime + when, n2 = ac3.createBufferSource(), b2 = ac3.createBiquadFilter(), g3 = ac3.createGain();
    n2.buffer = noiseBuf;
    b2.type = type;
    b2.frequency.value = f;
    b2.Q.value = q3;
    g3.gain.setValueAtTime(v2, t3);
    g3.gain.exponentialRampToValueAtTime(1e-4, t3 + d2);
    n2.connect(b2).connect(g3).connect(out);
    n2.start(t3, Math.random());
    n2.stop(t3 + d2);
  }
  var P3 = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
  var sfx = {
    pick() {
      tone(880, 0.12, "triangle", 0.12, 0, 1250);
    },
    tick(i2 = 0) {
      tone(2100 + i2 * 60, 0.03, "triangle", 0.05);
      hiss(0.02, 5200, 0.1);
    },
    clack(i2 = 0) {
      hiss(0.035, 3400, 0.5);
      tone(P3[i2 % 8] * 2, 0.5, "sine", 0.13);
      tone(P3[i2 % 8] * 4.02, 0.25, "sine", 0.04);
    },
    gem(i2 = 0) {
      hiss(0.05, 2200, 0.4);
      [0, 2, 4].forEach((k3, n2) => tone(P3[(i2 + k3) % 8] * 2, 0.7, "sine", 0.1, n2 * 0.06));
    },
    soft() {
      tone(330, 0.2, "sine", 0.12, 0, 250);
    },
    yay() {
      [0, 2, 3, 5, 7].forEach((k3, i2) => {
        tone(P3[k3], 0.45, "triangle", 0.13, i2 * 0.09);
        tone(P3[k3] * 2, 0.5, "sine", 0.05, i2 * 0.09);
      });
    },
    shine() {
      for (let i2 = 0; i2 < 4; i2++) tone(1800 + Math.random() * 2200, 0.3, "sine", 0.035, i2 * 0.05);
    },
    rub() {
      hiss(0.09, 4200, 0.07);
    },
    poof() {
      hiss(0.5, 500, 0.5, 0, "lowpass");
      tone(180, 0.4, "sine", 0.2, 0, 420);
    },
    boing() {
      tone(190, 0.4, "triangle", 0.22, 0, 520);
    },
    crash() {
      hiss(0.3, 900, 0.5);
      for (let i2 = 0; i2 < 12; i2++) tone(1500 + Math.random() * 3e3, 0.25 + Math.random() * 0.3, "sine", 0.06, i2 * 0.035);
    },
    step() {
      tone(140, 0.09, "sine", 0.2, 0, 90);
    },
    button() {
      tone(260, 0.12, "square", 0.07);
      tone(390, 0.2, "triangle", 0.14, 0.08);
    },
    powerDown() {
      tone(520, 1, "sine", 0.14, 0, 90);
    },
    shutter() {
      hiss(0.05, 3e3, 0.6);
      hiss(0.06, 2e3, 0.5, 0.09);
    },
    count(n2) {
      tone(n2 ? 660 : 1320, n2 ? 0.15 : 0.6, "triangle", 0.16);
    },
    horn() {
      tone(440, 0.16, "square", 0.05);
      tone(554, 0.22, "square", 0.05, 0.18);
    }
  };
  function wind(on2) {
    if (!audio()) return;
    if (on2 && !windNode) {
      const n2 = ac3.createBufferSource(), b2 = ac3.createBiquadFilter(), g3 = ac3.createGain(), l = ac3.createOscillator(), lg = ac3.createGain();
      n2.buffer = noiseBuf;
      n2.loop = true;
      b2.type = "bandpass";
      b2.frequency.value = 520;
      b2.Q.value = 0.9;
      l.frequency.value = 0.35;
      lg.gain.value = 260;
      l.connect(lg).connect(b2.frequency);
      g3.gain.value = 1e-4;
      g3.gain.exponentialRampToValueAtTime(muted ? 1e-4 : 0.22, ac3.currentTime + 1);
      n2.connect(b2).connect(g3).connect(out);
      n2.start();
      l.start();
      windNode = { n: n2, l, g: g3 };
    } else if (!on2 && windNode) {
      const w3 = windNode;
      windNode = null;
      w3.g.gain.setTargetAtTime(1e-4, ac3.currentTime, 0.3);
      setTimeout(() => {
        w3.n.stop();
        w3.l.stop();
      }, 1500);
    }
  }
  function siren(on2) {
    clearInterval(sirenNode);
    sirenNode = null;
    if (!on2) return;
    let k3 = 0;
    const f = () => {
      tone(k3++ % 2 ? 494 : 659, 0.42, "sine", 0.06);
    };
    f();
    sirenNode = setInterval(f, 450);
  }
  var MEL = [0, 2, 4, 2, 5, 4, 2, -1, 1, 2, 4, 1, 0, -1, 2, -1, 4, 5, 7, 5, 4, 2, 4, -1, 2, 4, 1, 2, 0, -1, 0, -1];
  var BASS = [0, 3, 4, 0, 2, 3, 4, 0];
  var mt3;
  var mi3 = 0;
  var tempo = 300;
  function bgm(on2, sneaky = false) {
    clearInterval(mt3);
    tempo = sneaky ? 360 : 300;
    if (!on2) return;
    audio();
    mt3 = setInterval(() => {
      if (muted || document.hidden) return;
      const n2 = MEL[mi3 % 32], k3 = sneaky ? 0.595 : 1;
      if (n2 >= 0) tone(P3[n2] * k3, 0.8, "sine", 0.05, 0, 0, music), tone(P3[n2] * 2 * k3, 0.4, "triangle", 0.012, 0, 0, music);
      if (mi3 % 4 === 0) tone(P3[BASS[(mi3 / 4 | 0) % 8]] / 4 * k3, 1.1, "triangle", 0.07, 0, 0, music);
      mi3++;
    }, tempo);
  }
  function duck(d2) {
    if (music) music.gain.setTargetAtTime(d2 ? 0.16 : 0.5, ac3.currentTime, 0.15);
  }
  var tts = null;
  var ttsFails = 0;
  var cur = 0;
  var TEST = { fast: false };
  window.claude?.use?.("tts").then((t3) => {
    tts = t3;
  }).catch(() => {
  });
  function voice() {
    const v2 = (window.speechSynthesis?.getVoices() || []).filter((v3) => /^ko/i.test(v3.lang));
    const score = (x2) => (/premium|프리미엄/i.test(x2.name) ? 5 : 0) + (/enhanced|고품질/i.test(x2.name) ? 4 : 0) + (/google/i.test(x2.name) ? 3 : 0) + (/yuna|유나/i.test(x2.name) ? 2 : 0);
    return v2.sort((a2, b2) => score(b2) - score(a2))[0];
  }
  window.speechSynthesis?.getVoices();
  var sleep = (ms3) => new Promise((r2) => setTimeout(r2, ms3));
  async function speak(text, pitch = 1.15, who = "airy") {
    const id2 = ++cur, guess = TEST.fast ? 60 : 900 + text.length * 120;
    stopSpeech();
    if (muted || TEST.fast) return sleep(TEST.fast ? 60 : guess * 0.8);
    duck(true);
    try {
      if (tts && ttsFails < 2) {
        let started = false;
        const off = tts.onState((s2) => {
          if (s2.state === "speaking") started = true;
        });
        const p3 = tts.speak(text, { voice: who, language: "ko", rate: 0.95 }).then(() => 1, (e2) => {
          if (e2?.code !== "interrupted" && id2 === cur) ttsFails++;
          return 0;
        });
        const ok = await Promise.race([p3, sleep(3500).then(() => started ? p3 : -1), sleep(guess + 6e3).then(() => 1)]);
        if (typeof off === "function") off();
        if (ok === 1 || id2 !== cur) return;
        if (ok === -1) {
          ttsFails++;
          tts.stop();
        }
      }
      const v2 = voice();
      if (!v2) return await sleep(guess * 0.8);
      await Promise.race([sleep(guess + 2500), new Promise((r2) => {
        const u3 = new SpeechSynthesisUtterance(text);
        u3.voice = v2;
        u3.lang = "ko-KR";
        u3.rate = 0.95;
        u3.pitch = pitch;
        u3.onend = u3.onerror = r2;
        speechSynthesis.speak(u3);
      })]);
    } finally {
      if (id2 === cur) duck(false);
    }
  }
  function stopSpeech() {
    try {
      window.speechSynthesis?.cancel();
    } catch (e2) {
    }
    if (tts && ttsFails < 2) try {
      tts.stop();
    } catch (e2) {
    }
  }
  function setMuted(m2) {
    muted = m2;
    if (m2) {
      stopSpeech();
      wind(false);
      siren(false);
    }
  }

  // src/main.js
  var $2 = (s2) => document.querySelector(s2);
  var NAME = ["\uC18C\uC774", "\uC900\uC774"];
  var HUE = ["#ff5d86", "#38b6ff"];
  var rnd = (a2, b2) => a2 + Math.random() * (b2 - a2);
  var clamp = (v2, a2, b2) => Math.min(b2, Math.max(a2, v2));
  var canvas = $2("#c");
  var video = $2("#v");
  var R3 = new ec({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: false });
  R3.toneMapping = et;
  R3.toneMappingExposure = 1.08;
  R3.setClearColor(0, 0);
  var scene = new rc();
  var cam = new Js(28, 1, 0.1, 100);
  var H3 = 10;
  cam.position.z = H3 / 2 / Math.tan(14 * Math.PI / 180);
  scene.environment = makeEnv(R3);
  var key = new mp("#fff3e0", 1.6);
  key.position.set(3, 8, 9);
  scene.add(key, new ep("#ffffff", "#a86b4a", 0.6));
  var sparks = new Sparks(scene);
  var W3 = 16;
  var S3 = 1;
  function resize() {
    const w3 = innerWidth, h2 = innerHeight;
    R3.setPixelRatio(Math.min(devicePixelRatio, 2));
    R3.setSize(w3, h2, false);
    cam.aspect = w3 / h2;
    cam.updateProjectionMatrix();
    W3 = H3 * w3 / h2;
    S3 = clamp(W3 / 18, 0.5, 1);
    layout?.();
  }
  var layout = null;
  addEventListener("resize", resize);
  var nToWorld = (x2, y3) => [(x2 - 0.5) * W3, (0.5 - y3) * H3];
  function vidToWorld(nx, ny) {
    const va3 = (video.videoWidth || 16) / (video.videoHeight || 9), sa3 = W3 / H3;
    const sx = va3 > sa3 ? va3 / sa3 : 1, sy = va3 > sa3 ? 1 : sa3 / va3;
    return [(nx - 0.5) * W3 * sx, (0.5 - ny) * H3 * sy];
  }
  var sideX = (who) => (who === seat ? -1 : 1) * W3 / 4;
  var seat = 0;
  var whoAt = (x2) => x2 < 0 ? seat : 1 - seat;
  var now = 0;
  var speed = 1;
  var tweens = /* @__PURE__ */ new Set();
  var ticks = /* @__PURE__ */ new Set();
  var ease = (k3) => k3 < 0.5 ? 4 * k3 * k3 * k3 : 1 - (-2 * k3 + 2) ** 3 / 2;
  var back = (k3) => 1 + 2.7 * (k3 - 1) ** 3 + 1.7 * (k3 - 1) ** 2;
  var tw = (d2, f, e2 = ease) => new Promise((r2) => tweens.add({ t: 0, d: d2, f, e: e2, r: r2 }));
  var wait = (d2) => tw(d2, () => {
  });
  var until = (f) => new Promise((r2) => {
    const k3 = () => {
      if (f()) {
        ticks.delete(k3);
        r2();
      }
    };
    ticks.add(k3);
  });
  var onTick = (f) => {
    ticks.add(f);
    return () => ticks.delete(f);
  };
  var move = (o2, to3, d2 = 0.6, e2 = ease) => {
    const a2 = o2.position.clone(), b2 = new Ci(to3[0], to3[1], to3[2] ?? a2.z);
    return tw(d2, (k3) => o2.position.lerpVectors(a2, b2, k3), e2);
  };
  var scaleTo = (o2, s2, d2 = 0.4, e2 = back) => {
    const a2 = o2.scale.x;
    return tw(d2, (k3) => o2.scale.setScalar(Math.max(1e-3, a2 + (s2 - a2) * k3)), e2);
  };
  var show = async (o2, s2 = 1, d2 = 0.5) => {
    o2.scale.setScalar(1e-3);
    scene.add(o2);
    await scaleTo(o2, s2, d2);
  };
  var hide = async (o2, d2 = 0.35) => {
    await scaleTo(o2, 1e-3, d2, ease);
    o2.removeFromParent();
  };
  var CAST = { n: ["", 1.1, "airy"], g: ["\uB3C4\uAE68\uBE44", 0.7, "rounded"], p: ["\uACBD\uCC30\uAD00", 1, "buttery"] };
  async function say(who, text) {
    const [n2, pitch, v2] = CAST[who];
    $2("#who").textContent = n2;
    $2("#who").hidden = !n2;
    $2("#line").textContent = text;
    $2("#cap").classList.add("on");
    await speak(text, pitch, v2);
  }
  var stars = [0, 0];
  var goal = [0, 0];
  function progress(w3, n2, of) {
    stars[w3] = n2;
    goal[w3] = of;
    const e2 = $2("#p" + w3 + " .dots");
    e2.replaceChildren(...[...Array(of)].map((_2, i2) => {
      const d2 = document.createElement("i");
      if (i2 < n2) d2.className = "on";
      return d2;
    }));
  }
  function chips() {
    for (const w3 of [0, 1]) $2("#p" + w3).style.order = w3 === seat ? 0 : 1;
  }
  var tracker = new Tracker(video);
  var ptr = /* @__PURE__ */ new Map();
  var mouse = { on: false, x: 0, y: 0, click: 0 };
  var lastProgress = 0;
  var bots = [];
  var glow = (c2) => {
    const g3 = new jl(), ring = new Bs(new sd(0.42, 0.05, 12, 48), new es({ color: c2, transparent: true, opacity: 0.95 })), fill = new Bs(new du(0.4, 40), new es({ color: c2, transparent: true, opacity: 0.4, depthWrite: false }));
    g3.add(ring, fill);
    g3.userData = { ring, fill };
    g3.position.z = 2.4;
    return g3;
  };
  function feed(id2, x2, y3, src) {
    let p3 = ptr.get(id2);
    if (!p3) {
      p3 = { id: id2, src, x: x2, y: y3, hover: 0, on: null, item: null, cool: 0, v: 0, viz: glow("#fff") };
      scene.add(p3.viz);
      ptr.set(id2, p3);
    }
    p3.px = p3.x;
    p3.py = p3.y;
    p3.x = x2;
    p3.y = y3;
    p3.who = whoAt(x2);
    p3.live = now;
    p3.v = p3.v * 0.8 + Math.hypot(x2 - p3.px, y3 - p3.py) * 0.2;
    return p3;
  }
  addEventListener("pointermove", (e2) => {
    mouse.on = true;
    mouse.t = performance.now();
    [mouse.x, mouse.y] = nToWorld(e2.clientX / innerWidth, e2.clientY / innerHeight);
  });
  addEventListener("pointerdown", (e2) => {
    if (e2.target.closest("button,a,label")) return;
    mouse.on = true;
    mouse.t = performance.now();
    [mouse.x, mouse.y] = nToWorld(e2.clientX / innerWidth, e2.clientY / innerHeight);
    mouse.click = now + 0.25;
  });
  addEventListener("keydown", (e2) => {
    if (e2.repeat || e2.metaKey || e2.ctrlKey || e2.target.closest?.("button,input")) return;
    if (/^(Escape|F\d+|Tab|Shift|Alt)$/.test(e2.key)) return;
    e2.preventDefault();
    assist?.(1);
  });
  var aim = null;
  var assist = null;
  var handSeen = [-9, -9];
  function pointers() {
    for (const h2 of tracker.hands) if (h2.n > 1) {
      const [x2, y3] = vidToWorld(h2.x, h2.y);
      const p3 = feed(h2.id, x2, y3, "hand");
      handSeen[p3.who] = now;
    }
    if (mouse.on && performance.now() - mouse.t < 6e3) {
      const p3 = feed("mouse", mouse.x, mouse.y, "mouse");
      p3.click = mouse.click > now;
    }
    const m2 = tracker.live && tracker.motion[seat === 1 ? "L" : "R"];
    if (m2 && now - handSeen[1] > 2.5) {
      const [x2, y3] = vidToWorld(m2.x, m2.y), o2 = ptr.get("wave");
      feed("wave", o2 ? o2.x + (x2 - o2.x) * 0.12 : x2, o2 ? o2.y + (y3 - o2.y) * 0.12 : y3, "wave");
    }
    for (const b2 of bots) feed(b2.id, b2.x, b2.y, "bot");
    for (const [id2, p3] of ptr) {
      if (now - p3.live > 0.45) {
        if (p3.item) letGo(p3);
        p3.viz.removeFromParent();
        ptr.delete(id2);
        continue;
      }
      const u3 = p3.viz.userData, c2 = HUE[p3.who];
      p3.viz.position.x = p3.x;
      p3.viz.position.y = p3.y;
      u3.ring.material.color.set(c2);
      u3.fill.material.color.set(c2);
      u3.fill.scale.setScalar(p3.item ? 1e-3 : clamp(p3.hover, 1e-3, 1));
      p3.viz.scale.setScalar(p3.item ? 1.5 : 1.15 + Math.sin(now * 5) * 0.05);
      p3.viz.visible = playing;
    }
  }
  var near = (x2, y3, r2) => [...ptr.values()].find((p3) => Math.hypot(p3.x - x2, p3.y - y3) < r2);
  var items = [];
  var slots = [];
  var playing = false;
  var wp = new Ci();
  function addItem(kind, color, r2, who, home, scale = 1) {
    const o2 = jewel(kind, color, r2), it2 = { o: o2, kind, color, r: r2, who, home, scale, st: "home", reach: (who ? 1.5 : 0.95) * Math.max(0.8, S3), ph: rnd(0, 6) };
    o2.position.set(home[0], home[1] + 1, 0.8);
    o2.scale.setScalar(1e-3);
    scene.add(o2);
    scaleTo(o2, scale, 0.5);
    move(o2, [home[0], home[1], 0.8], 0.5, back);
    items.push(it2);
    return it2;
  }
  function letGo(p3) {
    const it2 = p3.item;
    p3.item = null;
    p3.cool = now + 0.35;
    p3.hover = 0;
    if (it2 && it2.st === "held") {
      it2.st = "back";
      move(it2.o, [it2.home[0], it2.home[1], 0.8], 0.55).then(() => {
        if (it2.st === "back") it2.st = "home";
      });
    }
  }
  function take(p3, it2) {
    it2.st = "held";
    it2.by = p3;
    it2.rest = now;
    it2.ax = p3.x;
    it2.ay = p3.y;
    p3.item = it2;
    p3.hover = 0;
    it2.o.scale.setScalar(it2.scale * 1.2);
    sfx.pick();
    sparks.emit(it2.o.position.x, it2.o.position.y, 6, COL[it2.color], 2.5, 0.5, 1.5);
  }
  var slotPos = (s2) => {
    s2.at.getWorldPosition(wp);
    return wp;
  };
  function jewels(dt3) {
    for (const it2 of items) {
      if (it2.st === "home" || it2.st === "held") {
        if (it2.kind === "bead") {
          it2.o.userData.spin.rotation.x += dt3 * 0.6;
          it2.o.rotation.y = 0.55 + Math.sin(now + it2.ph) * 0.25;
        } else it2.o.rotation.y = Math.sin(now * 1.3 + it2.ph) * 0.55;
      }
      if (it2.st === "home") it2.o.position.y = it2.home[1] + Math.sin(now * 2 + it2.ph) * 0.06 + (now - lastProgress > 9 && want(it2) ? Math.abs(Math.sin(now * 5)) * 0.35 : 0);
      if (it2.st === "held") {
        const p3 = it2.by, k3 = 1 - Math.exp(-dt3 * 16);
        if (Math.hypot(p3.x - it2.ax, p3.y - it2.ay) > 0.9) {
          it2.rest = now;
          it2.ax = p3.x;
          it2.ay = p3.y;
        }
        if (now - it2.rest > 5) {
          letGo(p3);
          p3.idle = [p3.x, p3.y];
          continue;
        }
        it2.o.position.x += (p3.x - it2.o.position.x) * k3;
        it2.o.position.y += (p3.y - it2.o.position.y) * k3;
        it2.o.position.z = 1.6;
        for (const s2 of slots) {
          if (s2.full) continue;
          const q3 = slotPos(s2), d2 = Math.hypot(q3.x - it2.o.position.x, q3.y - it2.o.position.y), lim = s2.who ? 1.9 * S3 : 1.05 * S3;
          if (d2 > lim) {
            if (s2.warned === it2) s2.warned = null;
            continue;
          }
          if (s2.ok(it2)) {
            p3.item = null;
            p3.cool = now + 0.3;
            fit(it2, s2);
            break;
          } else if (s2.warned !== it2 && !slots.some((z3) => z3 !== s2 && !z3.full && z3.ok(it2) && (slotPos(z3), Math.hypot(wp.x - it2.o.position.x, wp.y - it2.o.position.y) < lim))) {
            s2.warned = it2;
            sfx.soft();
            s2.hint?.(it2);
          }
        }
      }
    }
    if (!playing) return;
    for (const p3 of ptr.values()) {
      if (p3.item || p3.cool > now) continue;
      if (p3.idle) {
        if (Math.hypot(p3.x - p3.idle[0], p3.y - p3.idle[1]) < 0.9 && !p3.click) continue;
        p3.idle = null;
      }
      let best = null, bd = 9;
      for (const it2 of items) {
        if (it2.st !== "home") continue;
        const d2 = Math.hypot(it2.o.position.x - p3.x, it2.o.position.y - p3.y);
        if (d2 < it2.reach && d2 < bd) {
          bd = d2;
          best = it2;
        }
      }
      if (best !== p3.on) {
        p3.on = best;
        p3.hover = 0;
      }
      if (best) {
        p3.hover += dt3 / (p3.click ? 0.01 : best.who ? 0.22 : 0.38);
        if (p3.hover >= 1) take(p3, best);
      }
    }
  }
  var want = (it2) => slots.some((s2) => !s2.full && s2.ok(it2));
  async function fit(it2, s2) {
    it2.st = "fit";
    s2.full = it2;
    lastProgress = now;
    const n2 = slots.filter((z4) => z4.who === s2.who && z4.full).length;
    const o2 = it2.o, k3 = s2.size;
    if (s2.neck && it2.kind === "bead") {
      const nk = s2.neck;
      nk.g.attach(o2);
      const from = s2.t < 0.5 ? 0 : 1, a3 = o2.position.clone(), z4 = nk.at(from), rz = o2.rotation.z;
      o2.rotation.set(0, 0, 0);
      await tw(0.22, (e2) => {
        o2.position.lerpVectors(a3, z4, e2);
        o2.scale.setScalar(k3 * (1.15 - 0.15 * e2));
      });
      let last = 0;
      await tw(0.45, (e2) => {
        const t3 = from + (s2.t - from) * e2;
        o2.position.copy(nk.at(t3));
        o2.rotation.z = nk.tan(t3);
        if (e2 - last > 0.2) {
          last = e2;
          sfx.tick(e2 * 5);
        }
      });
      nk.load += 0.5;
      nk.bump();
    }
    s2.at.attach(o2);
    const a2 = o2.position.clone(), q3 = o2.quaternion.clone(), id2 = new Ri(), sc3 = o2.scale.x, z3 = s2.z ?? 0;
    await tw(0.16, (e2) => {
      o2.position.set(a2.x * (1 - e2), a2.y * (1 - e2), a2.z + (z3 - a2.z) * e2);
      o2.quaternion.slerpQuaternions(q3, id2, e2);
      o2.scale.setScalar(sc3 + (k3 - sc3) * e2);
    });
    s2.ghost && (s2.ghost.visible = false);
    (it2.kind === "bead" ? sfx.clack : sfx.gem)(n2);
    slotPos(s2);
    sparks.emit(wp.x, wp.y, 16, COL[it2.color], 5, 0.8, 1.5);
    s2.pop?.();
    it2.st = "done";
    s2.done = true;
    progress(s2.who, slots.filter((z4) => z4.who === s2.who && z4.done).length, slots.filter((z4) => z4.who === s2.who).length);
    if (s2.who && Math.random() < 0.5) sfx.yay();
  }
  function autoFit(who) {
    const s2 = slots.find((s3) => s3.who === who && !s3.full), it2 = s2 && (items.find((i2) => i2.st === "home" && s2.ok(i2)) || items.find((i2) => i2.st === "held" && s2.ok(i2)));
    if (!it2) return;
    if (it2.by?.item === it2) it2.by.item = null;
    fit(it2, s2);
  }
  var filled = () => slots.every((s2) => s2.done);
  async function assemble() {
    playing = true;
    lastProgress = now;
    assist = autoFit;
    const off = onTick(() => {
      if (now - lastProgress > 24) {
        lastProgress = now;
        autoFit(slots.some((s2) => s2.who && !s2.full) ? 1 : 0);
      }
    });
    await until(filled);
    off();
    assist = null;
    playing = false;
  }
  var ghostMat = (c2) => new es({ color: c2, transparent: true, opacity: 0.5, depthWrite: false });
  function qMark() {
    const c2 = document.createElement("canvas");
    c2.width = c2.height = 128;
    const x2 = c2.getContext("2d");
    x2.fillStyle = "rgba(255,255,255,.9)";
    x2.beginPath();
    x2.arc(64, 64, 58, 0, 7);
    x2.fill();
    x2.fillStyle = "#c03a63";
    x2.font = '900 92px -apple-system,"Apple SD Gothic Neo",sans-serif';
    x2.textAlign = "center";
    x2.fillText("?", 64, 97);
    const t3 = new Vh(c2);
    t3.colorSpace = Je;
    return new Sc(new lc({ map: t3 }));
  }
  function makeNecklace(who, beads, r2, pendant) {
    const nk = necklace(), n2 = beads.length, mid = pendant ? 1 : 0;
    nk.slots = [];
    beads.forEach((c2, i2) => {
      const gapAt = (n2 - 1) / 2, sp2 = pendant ? 0.125 : 0.2, t3 = 0.5 + (i2 - gapAt) * sp2;
      const q3 = c2?.[0] === "?", col = q3 ? c2.slice(1) : c2, holder = new jl();
      let g3;
      if (q3) {
        g3 = qMark();
        g3.scale.setScalar(r2 * 1.9);
      } else {
        g3 = jewel("bead", col || "pearl", r2);
        g3.traverse((m2) => {
          if (m2.isMesh) m2.material = ghostMat(col ? COL[col] : "#ffffff");
        });
      }
      holder.add(g3);
      nk.g.add(holder);
      nk.slots.push({ t: t3, ghost: holder });
      slots.push({ who, at: holder, ghost: g3, neck: nk, t: t3, size: 1, ok: (it2) => it2.kind === "bead" && (!col || it2.color === col), full: null, hint: () => say("n", q3 ? "\uBD84\uD64D, \uD558\uB298, \uBD84\uD64D\u2026 \uB2E4\uC74C\uC740 \uBB34\uC2A8 \uC0C9\uC77C\uAE4C?" : `\uC5EC\uAE30\uB294 ${KO[col]} \uC790\uB9AC\uC57C!`) });
    });
    if (pendant) {
      const holder = new jl(), g3 = new Bs(new du(0.5, 4), ghostMat("#fff"));
      const gh2 = jewel(pendant[0], pendant[1], 0.55);
      gh2.traverse((m2) => {
        if (m2.isMesh) m2.material = ghostMat(COL[pendant[1]]);
      });
      holder.add(gh2);
      nk.g.add(holder);
      nk.slots.push({ t: 0.5, ghost: holder, pendant: true, r: 0.78 });
      slots.push({ who, at: holder, ghost: gh2, size: 1, ok: (it2) => it2.kind === pendant[0], full: null, pop: () => nk.bump(3), hint: () => say("n", "\uC5EC\uAE30\uB294 \uD558\uD2B8 \uBCF4\uC11D \uC790\uB9AC\uC57C!") });
    }
    const off = onTick((dt3) => nk.update(dt3));
    nk.off = off;
    return nk;
  }
  function makeCrown(who, kinds) {
    const cr3 = crown();
    kinds.forEach((k3, i2) => {
      const s2 = cr3.slots[i2];
      let g3 = null;
      if (k3) {
        g3 = jewel(k3[0], k3[1], 0.42);
        g3.traverse((m2) => {
          if (m2.isMesh) m2.material = ghostMat(COL[k3[1]]);
        });
        g3.position.z = 0.06;
        s2.o.add(g3);
      }
      slots.push({ who, at: s2.o, ghost: g3, size: k3 ? 0.9 : 0.78, z: 0.14, ok: (it2) => it2.kind !== "bead" && (!k3 || it2.kind === k3[0]), full: null, pop: () => {
        tw(0.4, (e2) => cr3.g.rotation.z = Math.sin(e2 * 9) * 0.06 * (1 - e2));
      }, hint: () => say("n", "\uBAA8\uC591\uC774 \uB611\uAC19\uC740 \uC790\uB9AC\uB97C \uCC3E\uC544\uBCFC\uAE4C?") });
    });
    return cr3;
  }
  var shuffled = (a2) => a2.map((v2) => [Math.random(), v2]).sort((x2, y3) => x2[0] - y3[0]).map((v2) => v2[1]);
  var spread = (who, n2, w3) => [...Array(n2)].map((_2, i2) => [sideX(who) + (n2 > 1 ? (i2 / (n2 - 1) - 0.5) * w3 : 0) * S3, -2.35]);
  async function pads(latch, label) {
    const P4 = [0, 1].map((w3) => {
      const p3 = pad(HUE[w3]);
      p3.g.position.set(sideX(w3), -1, 0.5);
      show(p3.g, 1.25 * S3);
      return { w: w3, ...p3, k: 0, lit: -99, on: false };
    });
    let done = false;
    playing = true;
    lastProgress = now;
    aim = (w3) => [P4[w3].g.position.x, P4[w3].g.position.y];
    const press = (w3) => {
      const p3 = P4[w3];
      if (p3.k < 1) sfx.button();
      p3.k = 1;
      p3.lit = now;
      p3.on = true;
      lastProgress = now;
      sparks.emit(p3.g.position.x, p3.g.position.y, 14, HUE[w3], 5, 0.7);
    };
    assist = press;
    progress(0, 0, 1);
    progress(1, 0, 1);
    const off = onTick((dt3) => {
      for (const p3 of P4) {
        const t3 = near(p3.g.position.x, p3.g.position.y, 2.1 * S3);
        p3.h.rotation.z = Math.sin(now * 4 + p3.w) * 0.15;
        if (t3 && !p3.on) {
          p3.k += dt3 / (t3.click ? 0.01 : 0.6);
          if (p3.k >= 1) press(p3.w);
        } else if (t3) p3.lit = now;
        else if (!p3.on) p3.k = Math.max(0, p3.k - dt3);
        if (p3.on && now - p3.lit > latch) {
          p3.on = false;
          p3.k = 0;
        }
        p3.top.position.z = 0.16 - clamp(p3.k, 0, 1) * 0.14;
        p3.h.position.z = 0.4 - clamp(p3.k, 0, 1) * 0.14;
        p3.top.material.emissiveIntensity = 0.1 + clamp(p3.k, 0, 1) * 1.1;
        p3.g.scale.setScalar(Math.max(1e-3, p3.g.scale.x + ((p3.on ? 1.38 : 1.25) * S3 - p3.g.scale.x) * 0.2));
        progress(p3.w, p3.on ? 1 : 0, 1);
      }
      if (now - lastProgress > 20) {
        const q3 = P4.find((p3) => !p3.on);
        if (q3) press(q3.w);
      }
      done = P4[0].on && P4[1].on;
    });
    await until(() => done);
    off();
    assist = aim = null;
    playing = false;
    sfx.yay();
    await wait(0.35);
    P4.forEach((p3) => hide(p3.g));
  }
  var run = 0;
  var keep = {};
  var ch2 = (i2) => {
    document.querySelectorAll("#steps i").forEach((e2, k3) => e2.className = k3 < i2 ? "done" : k3 === i2 ? "now" : "");
    window.__game.chapter = i2;
  };
  function wipe() {
    items = [];
    slots = [];
    for (const o2 of [...scene.children]) if (o2.isGroup || o2.isMesh && !o2.isSprite) o2.removeFromParent();
    ptr.clear();
  }
  async function hello() {
    ch2(0);
    bgm(true);
    await say("n", "\uC5B4\uC11C \uC640! \uC5EC\uAE30\uB294 \uBC18\uC9DD\uBC18\uC9DD \uBCF4\uC11D \uACF5\uBC29\uC774\uC57C.");
    const t3 = say("n", "\uC18C\uC774\uB791 \uC900\uC774, \uB3D9\uADF8\uB77C\uBBF8\uC5D0 \uC190\uC744 \uC62C\uB824 \uBD10!");
    await pads(999);
    await t3;
    await say("n", "\uC6B0\uC640, \uC798\uD588\uC5B4! \uC774\uC81C \uC190\uC73C\uB85C \uBCF4\uC11D\uC744 \uC7A1\uC744 \uC218 \uC788\uC5B4.");
  }
  function trays() {
    const t3 = [0, 1].map((w3) => {
      const t4 = tray(w3 ? "#2f7fa8" : "#b53a62");
      t4.position.set(sideX(w3), -2.95, 0);
      show(t4, S3 * 1.25);
      return t4;
    });
    return t3;
  }
  async function make() {
    ch2(1);
    const tr3 = trays(), nk = makeNecklace(0, ["pink", "sky", "pink", "?sky", "?pink"], 0.42, null);
    nk.g.position.set(sideX(0), 2.4, 0);
    show(nk.g, 1.2 * S3);
    const cr3 = makeCrown(1, [null, null, null]);
    cr3.g.position.set(sideX(1), 0.95, 0);
    show(cr3.g, 1.25 * S3);
    keep.nk = nk;
    keep.cr = cr3;
    keep.tr = tr3;
    progress(0, 0, 5);
    progress(1, 0, 3);
    await say("n", "\uC18C\uC774\uB294 \uBAA9\uAC78\uC774, \uC900\uC774\uB294 \uC655\uAD00\uC744 \uB9CC\uB4E4 \uAC70\uC57C.");
    const h0 = spread(0, 5, 4.9), c0 = shuffled(["pink", "pink", "pink", "sky", "sky"]);
    c0.forEach((c2, i2) => addItem("bead", c2, 0.42, 0, h0[i2], 1.15 * S3));
    const h1 = spread(1, 3, 4);
    ["red", "lemon", "mint"].forEach((c2, i2) => addItem("round", c2, 0.62, 1, h1[i2], 1.25 * S3));
    sfx.shine();
    say("n", "\uBCF4\uC11D\uC5D0 \uC190\uC744 \uB300\uBA74 \uBD99\uC5B4! \uC904\uAE4C\uC9C0 \uB370\uB824\uAC00\uBA74, \uCC30\uCE75!");
    await assemble();
    await say("n", "\uB458 \uB2E4 \uC644\uC131! \uC190\uC73C\uB85C \uC4F1\uC4F1 \uBB38\uC9C8\uB7EC\uC11C \uBC18\uC9DD\uBC18\uC9DD \uB2E6\uC544 \uC918.");
    await polish([nk.g, cr3.g]);
    await say("n", "\uBC18\uC9DD\uBC18\uC9DD! \uC138\uC0C1\uC5D0 \uD558\uB098\uBFD0\uC778 \uBCF4\uC11D\uC774\uC57C!");
  }
  async function polish(gs3) {
    const k3 = [0, 0];
    playing = true;
    aim = (w3) => [gs3[w3].position.x + Math.sin(now * 5) * 1.5, gs3[w3].position.y];
    progress(0, 0, 5);
    progress(1, 0, 5);
    let lastS = 0;
    assist = (w3) => {
      k3[w3] += 0.2;
      sfx.shine();
    };
    const t02 = now;
    const off = onTick((dt3) => {
      gs3.forEach((g3, w3) => {
        for (const p3 of ptr.values()) if (Math.hypot(p3.x - g3.position.x, p3.y - g3.position.y) < 3.1 * S3 && p3.v > 0.015) {
          k3[w3] += dt3 * clamp(p3.v * 5, 0.12, 0.4);
          if (now - lastS > 0.09) {
            lastS = now;
            sfx.rub();
            sparks.emit(p3.x + rnd(-0.6, 0.6), p3.y + rnd(-0.6, 0.6), 2, "#fff6d8", 2, 0.7, 1.5);
          }
        }
        if (now - t02 > 18) k3[w3] += dt3 * 0.25;
        const n2 = Math.min(5, Math.floor(k3[w3] * 5 + 1e-3));
        if (n2 > stars[w3]) {
          progress(w3, n2, 5);
          sfx.shine();
        }
        if (n2 >= 5) g3.rotation.y = Math.sin(now * 2) * 0.25;
      });
    });
    await until(() => k3[0] >= 1 && k3[1] >= 1);
    off();
    assist = aim = null;
    playing = false;
    sfx.yay();
    gs3.forEach((g3) => {
      sparks.emit(g3.position.x, g3.position.y, 30, "#fff0b8", 7, 1);
      tw(0.5, (e2) => g3.rotation.y *= 1 - e2);
    });
  }
  async function blow() {
    ch2(2);
    const ac4 = aircon();
    ac4.g.position.set(0, H3 / 2 + 1.5, -0.6);
    scene.add(ac4.g);
    ac4.g.scale.setScalar(S3);
    await move(ac4.g, [0, 3.7], 0.8, back);
    await say("n", "\uC5B4? \uC5D0\uC5B4\uCEE8\uC774 \uCF1C\uC84C\uB124.");
    tw(0.8, (k3) => ac4.flap.rotation.x = k3 * 1.1);
    ac4.show("18\xB0");
    await wait(0.5);
    ac4.show("3\xB0");
    wind(true);
    let gust = 1;
    const lines = [...Array(26)].map(() => {
      const m2 = new Bs(new ha(rnd(1.2, 3), 0.045), new es({ color: "#dff8ff", transparent: true, opacity: 0.5 }));
      m2.position.set(rnd(-W3 / 2, W3 / 2), rnd(-4, 4), 1);
      m2.userData.v = rnd(9, 17);
      const g3 = new jl();
      g3.add(m2);
      scene.add(g3);
      return m2;
    });
    const off = onTick((dt3) => {
      lines.forEach((m2) => {
        m2.position.x += m2.userData.v * dt3 * gust;
        m2.position.y += Math.sin(now * 2 + m2.userData.v) * dt3;
        m2.material.opacity = 0.5 * gust;
        if (m2.position.x > W3 / 2 + 2) m2.position.x = -W3 / 2 - 2;
      });
      ac4.g.rotation.z = Math.sin(now * 30) * 0.012 * gust;
      keep.nk.g.rotation.z = Math.sin(now * 6) * 0.14 * gust;
    });
    await say("n", "\uC73C\uC544, \uBC14\uB78C\uC774 \uB108\uBB34 \uC138! \uBCF4\uC11D\uC774 \uB0A0\uC544\uAC04\uB2E4!");
    const fly = items.filter((i2) => i2.st === "done");
    for (const c2 of ["grape", "blue", "lemon"]) {
      const o2 = jewel(c2 === "blue" ? "star" : "round", c2, 0.5);
      o2.position.set(rnd(-3, 3), 3, 1);
      scene.add(o2);
      fly.push({ o: o2, color: c2 });
    }
    fly.forEach((f, i2) => {
      scene.attach(f.o);
      f.st = "fly";
      f.a = now;
      f.s = f.o.position.clone();
      f.ph = i2 * 1.7;
      f.half = i2 % 2 ? 1 : -1;
      f.sz = (whoAt(f.half) ? 1.5 : 1.1) * S3;
      f.o.rotation.set(0, 0, 0);
    });
    sfx.poof();
    keep.nk.load = 0;
    const bins = [0, 1].map((w3) => 0), total = [0, 1].map((w3) => fly.filter((f) => whoAt(f.half) === w3).length), got = [0, 0];
    progress(0, 0, total[0]);
    progress(1, 0, total[1]);
    playing = true;
    lastProgress = now;
    const grab = (f) => {
      if (f.st !== "fly") return;
      f.st = "got";
      lastProgress = now;
      const w3 = whoAt(f.half), n2 = bins[w3]++;
      sfx.clack(n2 + 2);
      sparks.emit(f.o.position.x, f.o.position.y, 14, COL[f.color], 5, 0.8, 1.5);
      scaleTo(f.o, S3 * 0.9, 0.3);
      move(f.o, [sideX(w3) + (n2 - (total[w3] - 1) / 2) * 0.95 * S3, -2.45, 0.9], 0.55).then(() => {
        got[w3]++;
        progress(w3, got[w3], total[w3]);
        sfx.tick(n2);
      });
    };
    assist = (w3) => {
      const f = fly.find((f2) => f2.st === "fly" && whoAt(f2.half) === w3) || fly.find((f2) => f2.st === "fly");
      f && grab(f);
    };
    aim = (w3) => {
      const f = fly.find((f2) => f2.st === "fly" && whoAt(f2.half) === w3);
      return f && [f.o.position.x, f.o.position.y];
    };
    const off2 = onTick((dt3) => {
      for (const f of fly) {
        if (f.st !== "fly") continue;
        const t3 = now - f.a, k3 = Math.min(1, t3 / 1.2), slow2 = whoAt(f.half) ? 0.55 : 0.8;
        const x2 = f.half * (W3 / 4 + Math.sin(t3 * slow2 + f.ph) * W3 / 5.2), y3 = 0.6 + Math.sin(t3 * slow2 * 1.6 + f.ph * 2) * 2.4;
        f.o.position.set(f.s.x + (x2 - f.s.x) * k3, f.s.y + (y3 - f.s.y) * k3, 1);
        f.o.rotation.y = Math.sin(t3 * 2) * 0.8;
        f.o.rotation.z += dt3 * 1.2;
        f.o.scale.setScalar(f.o.scale.x + (f.sz - f.o.scale.x) * 0.08);
        const p3 = near(f.o.position.x, f.o.position.y, (whoAt(f.half) ? 1.35 : 0.95) * S3);
        if (p3 && t3 > 1) grab(f);
      }
      if (now - lastProgress > 12) assist?.(1);
    });
    say("n", "\uB0A0\uC544\uB2E4\uB2C8\uB294 \uBCF4\uC11D\uC744 \uC190\uC73C\uB85C \uC7A1\uC544 \uC918!");
    await until(() => fly.every((f) => f.st === "got") && got[0] + got[1] === fly.length);
    off2();
    assist = aim = null;
    playing = false;
    keep.fly = fly;
    await say("n", "\uB2E4 \uC7A1\uC558\uB2E4! \uC774\uC81C \uB458\uC774 \uAC19\uC774 \uBC84\uD2BC\uC744 \uAFB9 \uB20C\uB7EC\uC11C \uC5D0\uC5B4\uCEE8\uC744 \uB044\uC790!");
    await pads(6);
    wind(false);
    sfx.powerDown();
    ac4.show("OFF");
    ac4.led.material.emissive.set("#333");
    ac4.led.material.color.set("#444");
    tw(0.9, (k3) => ac4.flap.rotation.x = 1.1 * (1 - k3));
    await tw(1, (k3) => gust = 1 - k3);
    await say("n", "\uD734, \uC870\uC6A9\uD574\uC84C\uB2E4. \uB458\uC774 \uD798\uC744 \uD569\uCE58\uB2C8\uAE4C \uAE08\uBC29\uC774\uB124!");
    off();
    lines.forEach((m2) => m2.parent.removeFromParent());
    move(ac4.g, [0, H3 / 2 + 2], 0.8).then(() => ac4.g.removeFromParent());
    tw(0.4, () => keep.nk.g.rotation.z *= 0.8);
  }
  function alive(o2, amp = 0.03) {
    return onTick(() => {
      const k3 = Math.sin(now * 3) * amp;
      o2.b.scale.set(1 - k3, 1 + k3, 1 - k3);
      o2.ey?.blink(Math.sin(now * 1.7) > 0.985 ? 0.1 : 1);
    });
  }
  async function goblin2() {
    ch2(3);
    bgm(true, true);
    const g3 = keep.gob = goblin();
    keep.gobOff = alive(g3);
    g3.g.position.set(0, -2.6, -1);
    sparks.emit(0, 0, 40, "#b9a6ff", 8, 1.6);
    sfx.poof();
    await show(g3.g, 1.25 * S3);
    sfx.boing();
    const sway = onTick(() => {
      g3.R.rotation.z = 0.5 + Math.sin(now * 3) * 0.25;
      g3.L.rotation.z = -0.5 - Math.sin(now * 3) * 0.25;
    });
    await say("g", "\uB69D\uB531! \uB098\uB294 \uC7A5\uB09C\uAFB8\uB7EC\uAE30 \uB3C4\uAE68\uBE44\uB2E4! \uC6B0\uC640, \uBC18\uC9DD\uC774\uB294 \uAC70 \uB098\uB3C4 \uC368 \uBCFC\uB798!");
    const cr3 = keep.cr.g, nk = keep.nk.g;
    move(cr3, [0, 2.1 * S3, 0.3], 0.8);
    scaleTo(cr3, 0.62 * S3, 0.8, ease);
    move(nk, [0, -0.15, 1.2], 0.8);
    await scaleTo(nk, 0.62 * S3, 0.8, ease);
    const spin = onTick((dt3) => {
      g3.g.rotation.y = Math.sin(now * 5) * 0.4;
      cr3.rotation.y = nk.rotation.y = g3.g.rotation.y;
      cr3.position.y += Math.cos(now * 10) * 0.02;
    });
    await say("g", "\uB098 \uC608\uC058\uC9C0? \uBE59\uAE00\uBE59\uAE00, \uC5B4, \uC5B4, \uC5B4\uC9C0\uB7EC\uC6CC!");
    spin();
    g3.g.rotation.y = cr3.rotation.y = nk.rotation.y = 0;
    await tw(0.35, (k3) => {
      g3.g.rotation.z = k3 * 1.2;
      g3.g.position.y = -2.6 - k3 * 0.6;
    });
    sfx.crash();
    shake = 0.5;
    const bits = [];
    for (const src of [cr3, nk]) {
      const p3 = src.position;
      for (let i2 = 0; i2 < 11; i2++) {
        const c2 = ["pink", "sky", "lemon", "mint", "red", "grape"][i2 % 6], o2 = i2 % 3 ? jewel("round", c2, rnd(0.16, 0.34)) : new jl().add(new Bs(new sd(0.5, 0.07, 8, 18, 1.4), gold()));
        o2.position.copy(p3);
        scene.add(o2);
        bits.push({ o: o2, vx: rnd(-7, 7), vy: rnd(3, 9), r: rnd(-7, 7) });
      }
      src.removeFromParent();
    }
    keep.fly.forEach((f) => {
      bits.push({ o: f.o, vx: rnd(-4, 4), vy: rnd(4, 8), r: rnd(-5, 5) });
    });
    keep.nk.off();
    keep.tr.forEach((t3) => hide(t3));
    const off = onTick((dt3) => bits.forEach((b2) => {
      b2.vy -= 16 * dt3;
      b2.o.position.x += b2.vx * dt3;
      b2.o.position.y += b2.vy * dt3;
      b2.o.rotation.z += b2.r * dt3;
      if (b2.o.position.y < -3.1) {
        b2.o.position.y = -3.1;
        b2.vy *= -0.35;
        b2.vx *= 0.6;
        b2.r *= 0.5;
      }
    }));
    keep.bits = bits;
    keep.bitsOff = off;
    await wait(1.2);
    g3.sad(true);
    await tw(0.5, (k3) => {
      g3.g.rotation.z = 1.2 * (1 - k3);
      g3.g.position.y = -3.2 + 0.6 * k3;
    });
    await say("g", "\uC557! \uBD80\uC11C\uC84C\uB2E4! \uD63C\uB0A0 \uAC83 \uAC19\uC544. \uC228\uC5B4\uC57C\uC9C0!");
    sway();
    sfx.step();
    await tw(0.9, (k3) => {
      g3.g.position.x = k3 * (W3 / 2 + 3);
      g3.g.position.y = -2.6 + Math.abs(Math.sin(k3 * 14)) * 0.6;
    });
    g3.g.removeFromParent();
    await say("n", "\uC18D\uC0C1\uD558\uC9C0? \uAD1C\uCC2E\uC544. \uB3C4\uC640\uC904 \uC0AC\uB78C\uC744 \uBD88\uB7EC \uBCFC\uAE4C? \uACBD\uCC30\uAD00\uB2D8, \uB3C4\uC640\uC8FC\uC138\uC694!");
  }
  async function police2() {
    ch2(4);
    bgm(true);
    siren(true);
    const car = police(), of = officer(), g3 = keep.gob;
    car.g.position.set(-W3 / 2 - 4, -3.45, 1.2);
    car.g.scale.setScalar(1.05 * S3);
    scene.add(car.g);
    of.g.position.set(-1.1, 1.55, 0);
    of.g.scale.setScalar(0.85);
    car.b.add(of.g);
    const ofA = alive(of, 0.02), lights = onTick((dt3) => {
      car.lights.forEach((l, i2) => l.material.emissiveIntensity = Math.sin(now * 9 + i2 * Math.PI) > 0 ? 3 : 0.3);
    });
    let px = car.g.position.x;
    const roll = onTick(() => {
      const d2 = car.g.position.x - px;
      px = car.g.position.x;
      car.wheels.forEach((w3) => w3.rotation.z -= d2 / 0.6);
      car.b.position.y = Math.sin(now * 14) * Math.min(0.05, Math.abs(d2));
    });
    await move(car.g, [0, -3.45], 1.8);
    siren(false);
    sfx.horn();
    tw(0.5, (k3) => of.R.rotation.z = 0.35 + k3 * 2.2);
    await say("p", "\uCD9C\uB3D9! \uB3C4\uAE68\uBE44\uAC00 \uC5B4\uB514 \uC228\uC5C8\uB294\uC9C0 \uAC19\uC774 \uCC3E\uC544 \uC8FC\uC138\uC694!");
    siren(true);
    await move(car.g, [W3 / 2 + 4, -3.45], 1.4);
    siren(false);
    keep.bitsOff();
    keep.bits.forEach((b2) => hide(b2.o));
    const hs2 = [0, 1, 2].map((i2) => {
      const h2 = hideout(i2);
      h2.g.position.set((i2 - 1) * W3 * 0.31, -3, 0);
      show(h2.g, 1.35 * S3);
      return { ...h2, i: i2 };
    });
    await wait(0.5);
    g3.sad(false);
    g3.ey.look(0, 0);
    g3.g.rotation.z = 0;
    const order = shuffled([0, 1, 2]), other = ["frog", "chick"];
    progress(0, 0, 2);
    progress(1, 0, 2);
    let crt = [];
    for (let round = 0; round < 2; round++) {
      const at2 = hs2[order[round]], hx = at2.g.position.x, lo3 = -3.1;
      g3.g.scale.setScalar(0.72 * S3);
      g3.g.position.set(hx, lo3, -1.4);
      scene.add(g3.g);
      let open = null, hot = 0, hh2 = null;
      const seen = /* @__PURE__ */ new Set();
      playing = true;
      lastProgress = now;
      say("n", round ? "\uB610 \uC228\uC5C8\uB2E4! \uC774\uBC88\uC5D4 \uC5B4\uB514 \uC788\uC744\uAE4C?" : "\uAF2D\uAF2D \uC228\uC5B4\uB77C, \uBA38\uB9AC\uCE74\uB77D \uBCF4\uC778\uB2E4! \uC190\uC73C\uB85C \uCF55 \uCC3E\uC544\uBD10.");
      const t02 = now;
      const peek = onTick((dt3) => {
        g3.g.position.y = lo3 + Math.max(0, Math.sin((now - t02) * 1.4)) * 1.75 * S3;
        at2.g.rotation.z = Math.sin(now * 16) * 0.025;
        let h2 = null;
        for (const p3 of ptr.values()) {
          h2 = hs2.find((h3) => !seen.has(h3.i) && Math.hypot(h3.g.position.x - p3.x, h3.g.position.y + 1.4 * S3 - p3.y) < 2.1 * S3);
          if (h2) {
            if (p3.click) hot = 1;
            break;
          }
        }
        if (h2 !== hh2) {
          hh2 = h2;
          hot = 0;
        }
        if (h2) {
          hot += dt3 / 0.45;
          if (hot >= 1) open = h2;
        }
        if (now - lastProgress > 22) open = at2;
      });
      assist = () => {
        open = at2;
      };
      aim = (w3) => {
        if (w3) return null;
        const h2 = hs2.find((h3) => !seen.has(h3.i));
        return [h2.g.position.x, h2.g.position.y + 1.4 * S3];
      };
      for (; ; ) {
        await until(() => open);
        const h2 = open;
        open = null;
        hot = 0;
        seen.add(h2.i);
        lastProgress = now;
        sfx.boing();
        tw(0.35, (k3) => {
          h2.lid.position.y = h2.ly + k3 * 1.3;
          h2.lid.rotation.z = k3 * 0.6;
        }, back);
        if (h2 === at2) break;
        const c2 = critter(other[crt.length % 2]);
        crt.push(c2);
        c2.position.set(h2.g.position.x, -2.6, -0.6);
        show(c2, 1.1 * S3);
        move(c2, [h2.g.position.x, -3 + 2.5 * 1.35 * S3], 0.5, back);
        sfx.pick();
        await say("n", crt.length % 2 ? "\uAC1C\uAD74! \uAC1C\uAD6C\uB9AC\uC600\uB124! \uB2E4\uC2DC \uCC3E\uC544\uBCF4\uC790." : "\uC090\uC57D! \uBCD1\uC544\uB9AC\uC600\uB124! \uB2E4\uC2DC \uCC3E\uC544\uBCF4\uC790.");
        move(c2, [h2.g.position.x, -3], 0.5).then(() => hide(c2));
        tw(0.4, (k3) => {
          h2.lid.position.y = h2.ly + 1.3 * (1 - k3);
          h2.lid.rotation.z = 0.6 * (1 - k3);
        });
      }
      peek();
      assist = aim = null;
      playing = false;
      g3.g.position.z = 1.2;
      sfx.yay();
      sparks.emit(hx, -0.5, 24, "#ffe08a", 7, 1);
      move(g3.g, [hx, -1.6 * S3, 1.2], 0.4, back);
      progress(0, round + 1, 2);
      progress(1, round + 1, 2);
      await say("g", round ? "\uC5D0\uAD6C\uAD6C, \uB610 \uB4E4\uCF30\uB2E4!" : "\uC73C\uC545, \uB4E4\uCF30\uB2E4! \uB3C4\uB9DD\uAC00\uC790!");
      const dir = hx > 0 ? -1 : 1;
      await tw(1, (k3) => {
        g3.g.position.x = hx + (dir * (W3 / 2 + 3) - hx) * k3;
        g3.g.position.y = -2.6 + Math.abs(Math.sin(k3 * 15)) * 0.8;
      });
      tw(0.3, (k3) => {
        at2.lid.position.y = at2.ly + 1.3 * (1 - k3);
        at2.lid.rotation.z = 0.6 * (1 - k3);
      });
    }
    hs2.forEach((h2) => hide(h2.g));
    g3.g.scale.setScalar(1 * S3);
    g3.g.position.z = -1;
    let running = true;
    const rn2 = onTick(() => {
      if (running) {
        g3.g.position.x = Math.sin(now * 1.5) * W3 * 0.17;
        g3.g.position.y = -0.6 + Math.abs(Math.sin(now * 8)) * 0.7;
        g3.g.rotation.y = Math.cos(now * 1.5) * 0.7;
      }
    });
    const t3 = say("p", "\uB458\uC774 \uAC19\uC774 \uC190\uBC14\uB2E5\uC744 \uB0B4\uBC00\uACE0 \uC678\uCCD0\uC694. \uBA48\uCDB0!");
    await pads(6);
    running = false;
    rn2();
    await t3;
    g3.g.rotation.y = 0;
    sfx.boing();
    move(g3.g, [0, -2.4], 0.4);
    g3.sad(true);
    car.g.position.x = -W3 / 2 - 4;
    siren(true);
    await move(car.g, [-W3 * 0.24, -3.45, 1.2], 1.1);
    siren(false);
    const bub = new jl().add(new Bs(new id(2.5, 48, 32), new md({ color: "#ffffff", transparent: true, opacity: 0.2, roughness: 0, iridescence: 1, iridescenceIOR: 1.7, envMapIntensity: 1.6, depthWrite: false })));
    bub.position.set(0, -0.7, -0.4);
    sfx.gem(4);
    await show(bub, S3);
    await say("p", "\uC7A1\uC558\uB2E4! \uC18C\uC774, \uC900\uC774, \uB3C4\uC640\uC918\uC11C \uACE0\uB9C8\uC6CC\uC694!");
    await say("g", "\uC798\uBABB\uD588\uC5B4\uC694. \uBD80\uC234\uC11C \uBBF8\uC548\uD574. \uB0B4\uAC00 \uACE0\uCE58\uB294 \uAC70 \uB3C4\uC640\uC904\uAC8C!");
    sfx.pick();
    sparks.emit(0, -0.6, 40, "#dff6ff", 8, 1);
    bub.removeFromParent();
    g3.sad(false);
    Object.assign(keep, { car, of, carOff: () => {
      ofA();
      lights();
      roll();
    } });
  }
  async function repair() {
    ch2(5);
    const g3 = keep.gob ||= goblin();
    scene.add(g3.g);
    if (keep.car) move(keep.car.g, [-W3 / 2 - 5, -4.3], 1.2).then(() => {
      keep.car.g.removeFromParent();
    });
    move(g3.g, [0, -4.9, -1.4], 0.6);
    scaleTo(g3.g, 0.8 * S3, 0.6, ease);
    items = [];
    slots = [];
    const tr3 = trays(), cr3 = makeCrown(0, [["heart", "pink"], ["star", "lemon"], ["drop", "grape"]]), nk = makeNecklace(1, [null, null, null], 0.62, null);
    cr3.g.position.set(sideX(0), 0.95, 0);
    nk.g.position.set(sideX(1), 2.4, 0);
    show(cr3.g, 1.25 * S3);
    show(nk.g, 1.2 * S3);
    progress(0, 0, 3);
    progress(1, 0, 3);
    await say("n", "\uC774\uBC88\uC5D0\uB294 \uBC14\uAFD4\uC11C \uD574 \uBCF4\uC790! \uC18C\uC774\uB294 \uC655\uAD00, \uC900\uC774\uB294 \uBAA9\uAC78\uC774!");
    const h0 = spread(0, 3, 4), h1 = spread(1, 3, 4);
    shuffled([["heart", "pink"], ["star", "lemon"], ["drop", "grape"]]).forEach(([k3, c2], i2) => addItem(k3, c2, 0.5, 0, h0[i2], 1.15 * S3));
    ["red", "pearl", "sky"].forEach((c2, i2) => addItem("bead", c2, 0.62, 1, h1[i2], 1.15 * S3));
    sfx.boing();
    say("g", "\uC5EC\uAE30 \uBCF4\uC11D\uC774\uC57C! \uBAA8\uC591\uC774 \uB611\uAC19\uC740 \uC790\uB9AC\uC5D0 \uB123\uC5B4 \uC918!");
    const wv = onTick(() => {
      g3.R.rotation.z = 0.6 + Math.sin(now * 5) * 0.2;
    });
    await assemble();
    await say("g", "\uC6B0\uC640, \uC544\uAE4C\uBCF4\uB2E4 \uB354 \uC608\uBED0\uC84C\uB2E4! \uB098\uB3C4 \uB2E4\uC74C\uC5D4 \uC870\uC2EC\uD560\uAC8C.");
    wv();
    tr3.forEach((t3) => hide(t3));
    Object.assign(keep, { cr: cr3, nk });
  }
  async function mirror() {
    ch2(6);
    if (!keep.cr) {
      keep.gob = goblin();
      keep.cr = makeCrown(0, [["heart", "pink"], ["star", "lemon"], ["drop", "grape"]]);
      keep.nk = makeNecklace(1, [null, null, null], 0.62, null);
      scene.add(keep.cr.g, keep.nk.g);
      [["heart", "pink", 0.5], ["star", "lemon", 0.5], ["drop", "grape", 0.5], ["bead", "red", 0.62], ["bead", "pearl", 0.62], ["bead", "sky", 0.62]].forEach(([k3, c2, r2], i2) => addItem(k3, c2, r2, i2 < 3 ? 0 : 1, [0, 0]));
      for (let i2 = 0; i2 < 6; i2++) autoFit(i2 < 3 ? 0 : 1);
      await wait(1.5);
    }
    const { cr: cr3, nk, gob } = keep;
    move(gob.g, [0, -8], 0.5);
    const live = tracker.live;
    if (live) {
      $2("#load").hidden = false;
      $2("#load").textContent = "\uB9C8\uBC95 \uAC70\uC6B8 \uC900\uBE44 \uC911\u2026";
      await tracker.loadFaces().catch(() => {
      });
      $2("#load").hidden = true;
    }
    const ar3 = live && !!tracker.fl;
    let off, swap = false, lost = now, had = false;
    if (ar3) {
      tracker.wantFaces = true;
      say("n", "\uC774\uC81C \uB9C8\uBC95 \uAC70\uC6B8\uC774\uC57C! \uC5BC\uAD74\uC744 \uBCF4\uC5EC \uC8FC\uBA74 \uBCF4\uC11D\uC774 \uBAB8\uC5D0 \uCC29 \uBD99\uC5B4!");
      const sm2 = [null, null];
      off = onTick(() => {
        const f = tracker.faces.map((l) => {
          const q3 = (i2) => vidToWorld(l[i2].x, l[i2].y), a2 = q3(10), c2 = q3(152), l1 = q3(234), r1 = q3(454);
          return { x: (l1[0] + r1[0]) / 2, a: a2, c: c2, w: Math.hypot(r1[0] - l1[0], r1[1] - l1[1]), rz: Math.atan2(a2[0] - c2[0], a2[1] - c2[1]) * -1 };
        }).sort((a2, b2) => a2.x - b2.x);
        if (f.length) {
          lost = now;
          had = true;
        }
        const put = (k3, o2, x2, y3, s2, rz) => {
          const v2 = sm2[k3] ||= [x2, y3, s2, rz];
          [x2, y3, s2, rz].forEach((n2, i2) => v2[i2] += (n2 - v2[i2]) * 0.4);
          o2.visible = true;
          o2.position.set(v2[0], v2[1], k3 ? 0 : 0.5);
          o2.scale.setScalar(v2[2]);
          o2.rotation.set(0, 0, v2[3]);
        };
        const one = f.length === 1, A3 = f[swap && !one ? 1 : 0], B3 = one ? f[0] : f[swap ? 0 : 1];
        const up = (q3, d2) => [(q3.a[0] - q3.c[0]) * d2, (q3.a[1] - q3.c[1]) * d2];
        if (A3) {
          const u3 = up(A3, 0.12);
          put(0, cr3.g, A3.a[0] + u3[0], A3.a[1] + u3[1], A3.w * 1.12 / 3.24, A3.rz);
        } else if (now - lost > 1) cr3.g.visible = false;
        if (B3) {
          const u3 = up(B3, 0.22);
          put(1, nk.g, B3.c[0] - u3[0], B3.c[1] - u3[1], B3.w * 1.45 / 4.7, B3.rz);
        } else if (now - lost > 1) nk.g.visible = false;
        if (Math.random() < 0.12 && A3) sparks.emit(A3.a[0] + rnd(-1, 1), A3.a[1] + rnd(0, 1), 1, "#fff2c0", 1, 0.8, 2);
      });
      const limit = now + 9;
      await until(() => had || now > limit);
      await wait(3);
      await say("n", "\uC6B0\uC640, \uC815\uB9D0 \uC798 \uC5B4\uC6B8\uB9B0\uB2E4! \uC774\uBC88\uC5D4 \uC11C\uB85C \uBC14\uAFD4 \uBCFC\uAE4C?");
      swap = true;
      sm2.fill(null);
      sfx.yay();
      await wait(4);
    } else {
      const bs3 = [["#8a2f4d", -0.5], ["#1f5f7a", 0.5]].map(([c2, k3]) => {
        const b2 = bust(c2);
        b2.position.set(k3 * W3 / 2, -4.6, -0.8);
        show(b2, 1.5 * S3);
        return b2;
      });
      nk.g.visible = cr3.g.visible = true;
      move(cr3.g, [-W3 / 4, -4.6 + 5.75 * S3, -0.6], 0.8);
      scaleTo(cr3.g, 0.85 * S3, 0.8, ease);
      move(nk.g, [W3 / 4, -0.9 * S3, 1.6], 0.8);
      scaleTo(nk.g, 0.8 * S3, 0.8, ease);
      off = onTick(() => {
        if (Math.random() < 0.1) sparks.emit((Math.random() < 0.5 ? -1 : 1) * W3 / 4 + rnd(-2, 2), rnd(-1, 3), 1, "#fff2c0", 1, 0.9, 2);
      });
      await say("n", "\uC9DC\uC794! \uB458\uC774 \uD568\uAED8 \uB9CC\uB4E0 \uBCF4\uC11D\uC774 \uC644\uC131\uB410\uC5B4!");
    }
    await say("n", "\uAE30\uB150\uC0AC\uC9C4 \uCC0D\uC790! \uD558\uB098, \uB458, \uC14B \uD558\uBA74 \uC6C3\uC5B4!");
    for (const n2 of [3, 2, 1]) {
      $2("#count").textContent = n2;
      $2("#count").hidden = false;
      sfx.count(n2);
      await wait(0.85);
    }
    $2("#count").hidden = true;
    sfx.shutter();
    $2("#flash").classList.add("on");
    const url = snap();
    setTimeout(() => $2("#flash").classList.remove("on"), 350);
    $2("#shot").src = url;
    $2("#end").hidden = false;
    window.__game.photo = url.length;
    sfx.yay();
    ch2(7);
    off();
    tracker.stop();
    await say("n", "\uC624\uB298 \uB180\uC774\uB294 \uC5EC\uAE30\uAE4C\uC9C0! \uC18C\uC774\uC57C, \uC900\uC774\uC57C, \uC5B4\uB5A4 \uBCF4\uC11D\uC774 \uC81C\uC77C \uC608\uBEE4\uC5B4?");
  }
  function snap() {
    R3.render(scene, cam);
    const c2 = document.createElement("canvas"), w3 = c2.width = 1600, h2 = c2.height = Math.round(1600 * innerHeight / innerWidth), x2 = c2.getContext("2d");
    const g3 = x2.createLinearGradient(0, 0, 0, h2);
    g3.addColorStop(0, "#12484c");
    g3.addColorStop(1, "#0b2b30");
    x2.fillStyle = g3;
    x2.fillRect(0, 0, w3, h2);
    if (tracker.live) {
      const vw = video.videoWidth, vh2 = video.videoHeight, k3 = Math.max(w3 / vw, h2 / vh2);
      x2.save();
      x2.translate(w3 / 2, h2 / 2);
      x2.scale(-k3, k3);
      x2.drawImage(video, -vw / 2, -vh2 / 2);
      x2.restore();
    }
    x2.drawImage(canvas, 0, 0, w3, h2);
    x2.strokeStyle = "#ffc44a";
    x2.lineWidth = 26;
    x2.strokeRect(13, 13, w3 - 26, h2 - 26);
    x2.font = '46px Jua,"Apple SD Gothic Neo",sans-serif';
    x2.textAlign = "center";
    x2.lineWidth = 10;
    x2.strokeStyle = "#7a2340";
    x2.fillStyle = "#fff";
    x2.strokeText("\uC18C\uC774\uB791 \uC900\uC774\uC758 \uBCF4\uC11D \uACF5\uBC29", w3 / 2, h2 - 48);
    x2.fillText("\uC18C\uC774\uB791 \uC900\uC774\uC758 \uBCF4\uC11D \uACF5\uBC29", w3 / 2, h2 - 48);
    return c2.toDataURL("image/jpeg", 0.9);
  }
  async function story(from = 0) {
    const id2 = ++run;
    heroOff?.();
    heroOff = null;
    wipe();
    document.body.classList.add("play");
    chips();
    const parts = [hello, make, blow, goblin2, police2, repair, mirror];
    for (let i2 = from; i2 < parts.length; i2++) {
      if (id2 !== run) return;
      await parts[i2]();
    }
  }
  var shake = 0;
  var t0 = performance.now();
  var slow = 0;
  var pr3 = 2;
  function frame(t3) {
    requestAnimationFrame(frame);
    const real = Math.min(0.1, (t3 - t0) / 1e3);
    t0 = t3;
    const dt3 = Math.min(0.05, real) * speed;
    now += dt3;
    if (tracker.live) try {
      tracker.tick(t3);
    } catch (e2) {
      console.warn("tracking", e2);
    }
    pointers();
    jewels(dt3);
    for (const f of [...ticks]) f(dt3);
    for (const w3 of [...tweens]) {
      w3.t += dt3;
      const k3 = Math.min(1, w3.t / w3.d);
      w3.f(w3.e(k3));
      if (k3 >= 1) {
        tweens.delete(w3);
        w3.r();
      }
    }
    sparks.update(dt3);
    shake = Math.max(0, shake - dt3);
    cam.position.x = Math.sin(now * 60) * shake * 0.3;
    R3.render(scene, cam);
    if (real > 0.045) {
      if (++slow > 90 && pr3 > 1) {
        pr3 = 1;
        R3.setPixelRatio(1);
        R3.setSize(innerWidth, innerHeight, false);
      }
    } else slow = Math.max(0, slow - 2);
  }
  var msg = (t3) => {
    $2("#msg").textContent = t3;
    $2("#msg").hidden = !t3;
  };
  var busy = false;
  async function begin(camera) {
    if (busy) return;
    busy = true;
    audio();
    stopSpeech();
    msg("");
    $2("#load").hidden = false;
    if (camera) {
      try {
        $2("#load").textContent = "\uCE74\uBA54\uB77C \uCF1C\uB294 \uC911\u2026";
        await tracker.startCamera();
        document.body.classList.add("cam");
      } catch (e2) {
        busy = false;
        $2("#load").hidden = true;
        msg(e2.name === "NotFoundError" ? "\uC774 \uCEF4\uD4E8\uD130\uC5D0\uC11C \uCE74\uBA54\uB77C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB9C8\uC6B0\uC2A4\uB85C \uB180 \uC218 \uC788\uC5B4\uC694." : e2.name === "NotAllowedError" ? "\uCE74\uBA54\uB77C\uAC00 \uC544\uC9C1 \uAEBC\uC838 \uC788\uC5B4\uC694. \uBC29\uAE08 \uD5C8\uC6A9\uD588\uB2E4\uBA74 \uD55C \uBC88 \uB354 \uB20C\uB7EC \uC8FC\uC138\uC694. \uADF8\uB798\uB3C4 \uC548 \uB418\uBA74 \uC8FC\uC18C\uCC3D \uC606 \uCE74\uBA54\uB77C \uD45C\uC2DC\uC5D0\uC11C \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694." : "\uB2E4\uB978 \uC571\uC774 \uCE74\uBA54\uB77C\uB97C \uC4F0\uACE0 \uC788\uC744 \uC218 \uC788\uC5B4\uC694. \uADF8 \uC571\uC744 \uB2EB\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
        return;
      }
      if (!tracker.ready) try {
        await tracker.load((k3) => $2("#load").textContent = `\uC190 \uC54C\uC544\uBCF4\uB294 \uB9C8\uBC95 \uC900\uBE44 \uC911\u2026 ${Math.round(k3 * 100)}%`);
      } catch (e2) {
        console.warn(e2);
        window.__game.trackError = String(e2);
        tracker.ready = false;
        msg("\uC190 \uC778\uC2DD\uC744 \uCF1C\uC9C0 \uBABB\uD574\uC11C \uD070 \uC6C0\uC9C1\uC784\uACFC \uB9C8\uC6B0\uC2A4\uB85C \uB180\uAC8C\uC694.");
      }
    }
    $2("#load").hidden = true;
    $2("#start").hidden = true;
    $2("#end").hidden = true;
    busy = false;
    story(+window.__game.from || 0);
  }
  $2("#goCam").onclick = () => begin(true);
  $2("#goMouse").onclick = () => begin(false);
  $2("#seat").onclick = () => {
    seat = 1 - seat;
    $2("#s0").textContent = NAME[seat];
    $2("#s1").textContent = NAME[1 - seat];
    $2("#s0").dataset.w = seat;
    $2("#s1").dataset.w = 1 - seat;
    chips();
  };
  $2("#mute").onclick = (e2) => {
    const m2 = e2.currentTarget.getAttribute("aria-pressed") !== "true";
    e2.currentTarget.setAttribute("aria-pressed", m2);
    e2.currentTarget.textContent = m2 ? "\uC18C\uB9AC \uCF1C\uAE30" : "\uC18C\uB9AC \uB044\uAE30";
    setMuted(m2);
  };
  $2("#full").onclick = () => {
    (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {
    });
  };
  $2("#again").onclick = () => location.reload();
  var dl2 = null;
  window.claude?.use?.("downloads").then((d2) => {
    dl2 = d2;
    if (!d2) $2("#save").hidden = true;
  }).catch(() => {
  });
  $2("#save").onclick = async () => {
    const src = $2("#shot").src, name = "jewelry-workshop.jpg";
    if (window.claude) {
      try {
        await dl2?.save({ filename: name, data: await await new Promise((r2) => {
          const i2 = new Image();
          i2.onload = () => {
            const c2 = document.createElement("canvas");
            c2.width = i2.width;
            c2.height = i2.height;
            c2.getContext("2d").drawImage(i2, 0, 0);
            c2.toBlob(r2, "image/jpeg", 0.9);
          };
          i2.src = src;
        }) });
      } catch (e2) {
        $2("#save").textContent = "\uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694";
      }
    } else {
      const a2 = document.createElement("a");
      a2.href = src;
      a2.download = name;
      a2.click();
    }
  };
  window.__game = { chapter: -1, from: 0, TEST, tracker, ptr, get items() {
    return items;
  }, get slots() {
    return slots;
  }, get playing() {
    return playing;
  }, get size() {
    return { W: W3, H: H3, S: S3 };
  }, set speed(v2) {
    speed = v2;
  }, set bots(b2) {
    bots = b2;
  }, assist: (w3) => assist?.(w3), aim: (w3) => aim?.(w3), sideX, slotPos: (s2) => slotPos(s2).clone(), scene, get now() {
    return now;
  } };
  function hero() {
    const g3 = goblin(), cr3 = crown(), nk = necklace(), all = new jl();
    const k3 = [["round", "red"], ["round", "sky"], ["round", "mint"]];
    k3.forEach(([a3, c2], i2) => {
      const j3 = jewel(a3, c2, 0.46);
      j3.position.z = 0.14;
      cr3.slots[i2].o.add(j3);
    });
    ["pink", "lemon", "sky", "lemon", "pink"].forEach((c2, i2) => {
      const h2 = new jl();
      h2.add(jewel("bead", c2, 0.4));
      nk.g.add(h2);
      nk.slots.push({ t: 0.5 + (i2 - 2) * 0.2, ghost: h2 });
    });
    nk.load = 4;
    cr3.g.position.set(0, 3.15, 0);
    cr3.g.scale.setScalar(0.62);
    nk.g.position.set(0, 1.15, 1.35);
    nk.g.scale.setScalar(0.56);
    all.add(g3.g, cr3.g, nk.g);
    scene.add(all);
    const fl2 = ["heart", "star", "drop", "round", "round", "heart"].map((kd, i2) => {
      const j3 = jewel(kd, ["pink", "lemon", "grape", "mint", "sky", "red"][i2], 0.5);
      scene.add(j3);
      return j3;
    });
    const a2 = alive(g3);
    const place = () => {
      const narrow = innerWidth < 820, x2 = narrow ? 0 : W3 * 0.255, s2 = narrow ? 0.5 : 1.28 * S3;
      all.position.set(x2, narrow ? 2.2 : -2.9, 0);
      all.scale.setScalar(s2);
      return [x2, s2];
    };
    const off = onTick((dt3) => {
      const [x2, s2] = place();
      nk.update(dt3);
      all.rotation.y = Math.sin(now * 0.9) * 0.25;
      g3.R.rotation.z = 0.9 + Math.sin(now * 3) * 0.3;
      g3.L.rotation.z = -0.5 - Math.sin(now * 2) * 0.15;
      fl2.forEach((j3, i2) => {
        const t3 = now * 0.35 + i2 * Math.PI / 3;
        j3.position.set(x2 + Math.cos(t3) * 3.1 * s2, -0.1 * s2 + Math.sin(t3) * 3 * s2 + (innerWidth < 820 ? 2.8 : 0), Math.sin(t3) * 0.6 - 0.5);
        j3.rotation.y = Math.sin(now * 1.4 + i2) * 0.7;
        j3.scale.setScalar(s2 * 0.95);
      });
      if (Math.random() < 0.05) sparks.emit(x2 + rnd(-3, 3), rnd(-3, 4), 1, "#fff2c0", 1, 0.8);
    });
    return () => {
      off();
      a2();
    };
  }
  resize();
  var heroOff = hero();
  requestAnimationFrame(frame);
  chips();
})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
