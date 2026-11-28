var Wp = Object.defineProperty;
var zp = (e, t, n) => t in e ? Wp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var be = (e, t, n) => zp(e, typeof t != "symbol" ? t + "" : t, n);
/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Kl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ve = {}, Or = [], kn = () => {
}, Rc = () => !1, so = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), oo = (e) => e.startsWith("onUpdate:"), ct = Object.assign, Xl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Kp = Object.prototype.hasOwnProperty, Be = (e, t) => Kp.call(e, t), Oe = Array.isArray, ar = (e) => ts(e) === "[object Map]", Ir = (e) => ts(e) === "[object Set]", Hi = (e) => ts(e) === "[object Date]", De = (e) => typeof e == "function", Ge = (e) => typeof e == "string", tn = (e) => typeof e == "symbol", He = (e) => e !== null && typeof e == "object", Cc = (e) => (He(e) || De(e)) && De(e.then) && De(e.catch), Nc = Object.prototype.toString, ts = (e) => Nc.call(e), Xp = (e) => ts(e).slice(8, -1), $c = (e) => ts(e) === "[object Object]", lo = (e) => Ge(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Da = /* @__PURE__ */ Kl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), io = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Jp = /-\w/g, Ft = /* @__PURE__ */ io((e) => e.replace(Jp, (t) => t.slice(1).toUpperCase())), Gp = /\B([A-Z])/g, Wn = /* @__PURE__ */ io(
  (e) => e.replace(Gp, "-$1").toLowerCase()
), uo = /* @__PURE__ */ io((e) => e.charAt(0).toUpperCase() + e.slice(1)), Fo = /* @__PURE__ */ io((e) => e ? `on${uo(e)}` : ""), Ot = (e, t) => !Object.is(e, t), Os = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ic = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, ns = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Qp = (e) => {
  const t = Ge(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ui;
const co = () => Ui || (Ui = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Pt(e) {
  if (Oe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], a = Ge(r) ? nm(r) : Pt(r);
      if (a)
        for (const s in a)
          t[s] = a[s];
    }
    return t;
  } else if (Ge(e) || He(e))
    return e;
}
const Zp = /;(?![^(]*\))/g, em = /:([^]+)/, tm = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function nm(e) {
  const t = {};
  return e.replace(tm, (n) => n.startsWith("/*") ? "" : n).split(Zp).forEach((n) => {
    if (n) {
      const r = n.split(em);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function Re(e) {
  let t = "";
  if (Ge(e))
    t = e;
  else if (Oe(e))
    for (let n = 0; n < e.length; n++) {
      const r = Re(e[n]);
      r && (t += r + " ");
    }
  else if (He(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function St(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Ge(t) && (e.class = Re(t)), n && (e.style = Pt(n)), e;
}
const rm = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", am = /* @__PURE__ */ Kl(rm);
function Fc(e) {
  return !!e || e === "";
}
function sm(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let a = 0; r && a < e.length; a++)
    r = ir(e[a], t[a], n);
  return r;
}
function Yi(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), a = new Uint8Array(r.length);
  for (const s of e) {
    let o = -1;
    for (let l = 0; l < r.length; l++)
      if (!a[l] && ir(s, r[l], n)) {
        o = l;
        break;
      }
    if (o < 0) return !1;
    a[o] = 1;
  }
  return !0;
}
function om(e, t, n) {
  let r = ar(e), a = ar(t);
  if (r || a || (r = Ir(e), a = Ir(t), r || a))
    return r && a ? Yi(e, t, n) : !1;
  const s = Object.keys(e).length, o = Object.keys(t).length;
  if (s !== o)
    return !1;
  for (const l in e) {
    const i = e.hasOwnProperty(l), c = t.hasOwnProperty(l);
    if (i && !c || !i && c || !ir(e[l], t[l], n))
      return !1;
  }
  return String(e) === String(t);
}
function qi(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [a, s] = n;
  if (a.has(e) || s.has(t))
    return a.get(e) === t && s.get(t) === e;
  a.set(e, t), s.set(t, e);
  const o = r(e, t, n);
  return a.delete(e), s.delete(t), o;
}
function ir(e, t, n) {
  if (e === t) return !0;
  let r = Hi(e), a = Hi(t);
  return r || a ? r && a ? e.getTime() === t.getTime() : !1 : (r = tn(e), a = tn(t), r || a ? e === t : (r = Oe(e), a = Oe(t), r || a ? r && a ? qi(e, t, n, sm) : !1 : (r = He(e), a = He(t), r || a ? !r || !a ? !1 : qi(e, t, n, om) : String(e) === String(t))));
}
function lm(e, t) {
  return e.findIndex((n) => ir(n, t));
}
const Lc = (e) => !!(e && e.__v_isRef === !0), Fe = (e) => Ge(e) ? e : e == null ? "" : Oe(e) || He(e) && (e.toString === Nc || !De(e.toString)) ? Lc(e) ? Fe(e.value) : JSON.stringify(e, Vc, 2) : String(e), Vc = (e, t) => Lc(t) ? Vc(e, t.value) : ar(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, a], s) => (n[Lo(r, s) + " =>"] = a, n),
    {}
  )
} : Ir(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Lo(n))
} : tn(t) ? Lo(t) : He(t) && !Oe(t) && !$c(t) ? String(t) : t, Lo = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    tn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let yt;
class Bc {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && yt && (yt.active ? (this.parent = yt, this.index = (yt.scopes || (yt.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const a = this.scopes.slice();
        for (t = 0, n = a.length; t < n; t++)
          a[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = yt;
      try {
        return yt = this, t();
      } finally {
        yt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = yt, yt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (yt === this)
        yt = this.prevScope;
      else {
        let t = yt;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const a = this.scopes.slice();
        for (n = 0, r = a.length; n < r; n++)
          a[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const a = this.parent.scopes.pop();
        a && a !== this && (this.parent.scopes[this.index] = a, a.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function jc(e) {
  return new Bc(e);
}
function Jl() {
  return yt;
}
function Hc(e, t = !1) {
  yt && (yt.active ? yt.cleanups.push(e) : e());
}
let Je;
const Vo = /* @__PURE__ */ new WeakSet();
class Uc {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, yt && (yt.active ? yt.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Vo.has(this) && (Vo.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || qc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Wi(this), Wc(this);
    const t = Je, n = Zt;
    Je = this, Zt = !0;
    try {
      return this.fn();
    } finally {
      zc(this), Je = t, Zt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Zl(t);
      this.deps = this.depsTail = void 0, Wi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Vo.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    xl(this) && this.run();
  }
  get dirty() {
    return xl(this);
  }
}
let Yc = 0, Ra, Ca;
function qc(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ca, Ca = e;
    return;
  }
  e.next = Ra, Ra = e;
}
function Gl() {
  Yc++;
}
function Ql() {
  if (--Yc > 0)
    return;
  if (Ca) {
    let t = Ca;
    for (Ca = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Ra; ) {
    let t = Ra;
    for (Ra = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Wc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function zc(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const a = r.prevDep;
    r.version === -1 ? (r === n && (n = a), Zl(r), im(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = a;
  }
  e.deps = t, e.depsTail = n;
}
function xl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Kc(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Kc(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ha) || (e.globalVersion = Ha, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !xl(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Je, r = Zt;
  Je = e, Zt = !0;
  try {
    Wc(e);
    const a = e.fn(e._value);
    (t.version === 0 || Ot(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Je = n, Zt = r, zc(e), e.flags &= -3;
  }
}
function Zl(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: a } = e;
  if (r && (r.nextSub = a, e.prevSub = void 0), a && (a.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      Zl(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function im(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Zt = !0;
const ei = [];
function mn() {
  ei.push(Zt), Zt = !1;
}
function um() {
  ei.push(Zt), Zt = !0;
}
function An() {
  const e = ei.pop();
  Zt = e === void 0 ? !0 : e;
}
function Wi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Je;
    Je = void 0;
    try {
      t();
    } finally {
      Je = n;
    }
  }
}
let Ha = 0;
class cm {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class fo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Je || !Zt || Je === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Je)
      n = this.activeLink = new cm(Je, this), Je.deps ? (n.prevDep = Je.depsTail, Je.depsTail.nextDep = n, Je.depsTail = n) : Je.deps = Je.depsTail = n, Xc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = Je.depsTail, n.nextDep = void 0, Je.depsTail.nextDep = n, Je.depsTail = n, Je.deps === n && (Je.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, Ha++, this.notify(t);
  }
  notify(t) {
    Gl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ql();
    }
  }
}
function Xc(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        Xc(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ns = /* @__PURE__ */ new WeakMap(), Er = /* @__PURE__ */ Symbol(
  ""
), Tl = /* @__PURE__ */ Symbol(
  ""
), Ua = /* @__PURE__ */ Symbol(
  ""
);
function $t(e, t, n) {
  if (Zt && Je) {
    let r = Ns.get(e);
    r || Ns.set(e, r = /* @__PURE__ */ new Map());
    let a = r.get(n);
    a || (r.set(n, a = new fo()), a.map = r, a.key = n), a.track();
  }
}
function In(e, t, n, r, a, s) {
  const o = Ns.get(e);
  if (!o) {
    Ha++;
    return;
  }
  const l = (i) => {
    i && i.trigger();
  };
  if (Gl(), t === "clear")
    o.forEach(l);
  else {
    const i = Oe(e), c = i && lo(n);
    if (i && n === "length") {
      const u = Number(r);
      o.forEach((d, p) => {
        (p === "length" || p === Ua || !tn(p) && p >= u) && l(d);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), c && l(o.get(Ua)), t) {
        case "add":
          i ? c && l(o.get("length")) : (l(o.get(Er)), ar(e) && l(o.get(Tl)));
          break;
        case "delete":
          i || (l(o.get(Er)), ar(e) && l(o.get(Tl)));
          break;
        case "set":
          ar(e) && l(o.get(Er));
          break;
      }
  }
  Ql();
}
function dm(e, t) {
  const n = Ns.get(e);
  return n && n.get(t);
}
function qr(e) {
  const t = /* @__PURE__ */ Le(e);
  return t === e || ($t(t, "iterate", Ua), /* @__PURE__ */ en(e)) ? t : /* @__PURE__ */ Mn(e) ? /* @__PURE__ */ On(e) ? t.map((n) => ur(sn(n))) : t.map(ur) : t.map(sn);
}
function po(e) {
  return $t(e = /* @__PURE__ */ Le(e), "iterate", Ua), e;
}
function bn(e, t) {
  return /* @__PURE__ */ Mn(e) ? ur(/* @__PURE__ */ On(e) ? sn(t) : t) : sn(t);
}
const fm = {
  __proto__: null,
  [Symbol.iterator]() {
    return Bo(this, Symbol.iterator, (e) => bn(this, e));
  },
  concat(...e) {
    return qr(this).concat(
      ...e.map((t) => Oe(t) ? qr(t) : t)
    );
  },
  entries() {
    return Bo(this, "entries", (e) => (e[1] = bn(this, e[1]), e));
  },
  every(e, t) {
    return En(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return En(
      this,
      "filter",
      e,
      t,
      (n) => n.map((r) => bn(this, r)),
      arguments
    );
  },
  find(e, t) {
    return En(
      this,
      "find",
      e,
      t,
      (n) => bn(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return En(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return En(
      this,
      "findLast",
      e,
      t,
      (n) => bn(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return En(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return En(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return jo(this, "includes", e);
  },
  indexOf(...e) {
    return jo(this, "indexOf", e);
  },
  join(e) {
    return qr(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return jo(this, "lastIndexOf", e);
  },
  map(e, t) {
    return En(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ya(this, "pop");
  },
  push(...e) {
    return ya(this, "push", e);
  },
  reduce(e, ...t) {
    return Ki(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ki(this, "reduceRight", e, t);
  },
  shift() {
    return ya(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return En(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ya(this, "splice", e);
  },
  toReversed() {
    return qr(this).toReversed();
  },
  toSorted(e) {
    return qr(this).toSorted(e);
  },
  toSpliced(...e) {
    return qr(this).toSpliced(...e);
  },
  unshift(...e) {
    return ya(this, "unshift", e);
  },
  values() {
    return Bo(this, "values", (e) => bn(this, e));
  }
};
function Bo(e, t, n) {
  const r = po(e), a = r[t], s = a.call(r);
  if (r !== e && !/* @__PURE__ */ en(e)) {
    if (s[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(s));
      return o.next = () => zi(s.next(), n), a !== Jc[t] && Object.defineProperties(o, {
        return: {
          get() {
            const l = s.return;
            return typeof l == "function" ? l.bind(s) : l;
          }
        },
        throw: {
          get() {
            const l = s.throw;
            return typeof l == "function" ? l.bind(s) : l;
          }
        }
      }), o;
    }
    s._next = s.next, s.next = () => zi(s._next(), n);
  }
  return s;
}
function zi(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Jc = Array.prototype;
function En(e, t, n, r, a, s) {
  const o = po(e), l = o !== e && !/* @__PURE__ */ en(e), i = o[t];
  if (i !== Jc[t]) {
    const d = i.apply(e, s);
    return l ? sn(d) : d;
  }
  let c = n;
  o !== e && (l ? c = function(d, p) {
    return n.call(this, bn(e, d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const u = i.call(o, c, r);
  return l && a ? a(u) : u;
}
function Ki(e, t, n, r) {
  const a = po(e), s = a !== e && !/* @__PURE__ */ en(e);
  let o = n, l = !1;
  a !== e && (s ? (l = r.length === 0, o = function(c, u, d) {
    return l && (l = !1, c = bn(e, c)), n.call(this, c, bn(e, u), d, e);
  }) : n.length > 3 && (o = function(c, u, d) {
    return n.call(this, c, u, d, e);
  }));
  const i = a[t](o, ...r);
  return l ? bn(e, i) : i;
}
function jo(e, t, n) {
  const r = /* @__PURE__ */ Le(e);
  $t(r, "iterate", Ua);
  const a = r[t](...n);
  return (a === -1 || a === !1) && /* @__PURE__ */ mo(n[0]) ? (n[0] = /* @__PURE__ */ Le(n[0]), r[t](...n)) : a;
}
function ya(e, t, n = []) {
  mn(), Gl();
  const r = (/* @__PURE__ */ Le(e))[t].apply(e, n);
  return Ql(), An(), r;
}
const pm = /* @__PURE__ */ Kl("__proto__,__v_isRef,__isVue"), Gc = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(tn)
);
function mm(e) {
  tn(e) || (e = String(e));
  const t = /* @__PURE__ */ Le(this);
  return $t(t, "has", e), t.hasOwnProperty(e);
}
class Qc {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const a = this._isReadonly, s = this._isShallow;
    if (n === "__v_isReactive")
      return !a;
    if (n === "__v_isReadonly")
      return a;
    if (n === "__v_isShallow")
      return s;
    if (n === "__v_raw")
      return r === (a ? s ? Sm : nd : s ? td : ed).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const o = Oe(t);
    if (!a) {
      let i;
      if (o && (i = fm[n]))
        return i;
      if (n === "hasOwnProperty")
        return mm;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ nt(t) ? t : r
    );
    if ((tn(n) ? Gc.has(n) : pm(n)) || (a || $t(t, "get", n), s))
      return l;
    if (/* @__PURE__ */ nt(l)) {
      const i = o && lo(n) ? l : l.value;
      return a && He(i) ? /* @__PURE__ */ kl(i) : i;
    }
    return He(l) ? a ? /* @__PURE__ */ kl(l) : /* @__PURE__ */ zn(l) : l;
  }
}
class Zc extends Qc {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, a) {
    let s = t[n];
    const o = Oe(t) && lo(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Mn(s);
      if (!/* @__PURE__ */ en(r) && !/* @__PURE__ */ Mn(r) && (s = /* @__PURE__ */ Le(s), r = /* @__PURE__ */ Le(r)), !o && /* @__PURE__ */ nt(s) && !/* @__PURE__ */ nt(r))
        return c || (s.value = r), !0;
    }
    const l = o ? Number(n) < t.length : Be(t, n), i = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ nt(t) ? t : a
    );
    return t === /* @__PURE__ */ Le(a) && i && (l ? Ot(r, s) && In(t, "set", n, r) : In(t, "add", n, r)), i;
  }
  deleteProperty(t, n) {
    const r = Be(t, n);
    t[n];
    const a = Reflect.deleteProperty(t, n);
    return a && r && In(t, "delete", n, void 0), a;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!tn(n) || !Gc.has(n)) && $t(t, "has", n), r;
  }
  ownKeys(t) {
    return $t(
      t,
      "iterate",
      Oe(t) ? "length" : Er
    ), Reflect.ownKeys(t);
  }
}
class hm extends Qc {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const ym = /* @__PURE__ */ new Zc(), vm = /* @__PURE__ */ new hm(), gm = /* @__PURE__ */ new Zc(!0);
const Sl = (e) => e, hs = (e) => Reflect.getPrototypeOf(e);
function bm(e, t, n) {
  return function(...r) {
    const a = this.__v_raw, s = /* @__PURE__ */ Le(a), o = ar(s), l = e === "entries" || e === Symbol.iterator && o, i = e === "keys" && o, c = a[e](...r), u = n ? Sl : t ? ur : sn;
    return !t && $t(
      s,
      "iterate",
      i ? Tl : Er
    ), ct(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: d, done: p } = c.next();
          return p ? { value: d, done: p } : {
            value: l ? [u(d[0]), u(d[1])] : u(d),
            done: p
          };
        }
      }
    );
  };
}
function ys(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function wm(e, t) {
  const n = {
    get(a) {
      const s = this.__v_raw, o = /* @__PURE__ */ Le(s), l = /* @__PURE__ */ Le(a);
      e || (Ot(a, l) && $t(o, "get", a), $t(o, "get", l));
      const { has: i } = hs(o), c = t ? Sl : e ? ur : sn;
      if (i.call(o, a))
        return c(s.get(a));
      if (i.call(o, l))
        return c(s.get(l));
      s !== o && s.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && $t(/* @__PURE__ */ Le(a), "iterate", Er), a.size;
    },
    has(a) {
      const s = this.__v_raw, o = /* @__PURE__ */ Le(s), l = /* @__PURE__ */ Le(a);
      return e || (Ot(a, l) && $t(o, "has", a), $t(o, "has", l)), a === l ? s.has(a) : s.has(a) || s.has(l);
    },
    forEach(a, s) {
      const o = this, l = o.__v_raw, i = /* @__PURE__ */ Le(l), c = t ? Sl : e ? ur : sn;
      return !e && $t(i, "iterate", Er), l.forEach((u, d) => a.call(s, c(u), c(d), o));
    }
  };
  return ct(
    n,
    e ? {
      add: ys("add"),
      set: ys("set"),
      delete: ys("delete"),
      clear: ys("clear")
    } : {
      add(a) {
        const s = /* @__PURE__ */ Le(this), o = hs(s), l = /* @__PURE__ */ Le(a), i = !t && !/* @__PURE__ */ en(a) && !/* @__PURE__ */ Mn(a) ? l : a;
        return o.has.call(s, i) || Ot(a, i) && o.has.call(s, a) || Ot(l, i) && o.has.call(s, l) || (s.add(i), In(s, "add", i, i)), this;
      },
      set(a, s) {
        !t && !/* @__PURE__ */ en(s) && !/* @__PURE__ */ Mn(s) && (s = /* @__PURE__ */ Le(s));
        const o = /* @__PURE__ */ Le(this), { has: l, get: i } = hs(o);
        let c = l.call(o, a);
        c || (a = /* @__PURE__ */ Le(a), c = l.call(o, a));
        const u = i.call(o, a);
        return o.set(a, s), c ? Ot(s, u) && In(o, "set", a, s) : In(o, "add", a, s), this;
      },
      delete(a) {
        const s = /* @__PURE__ */ Le(this), { has: o, get: l } = hs(s);
        let i = o.call(s, a);
        i || (a = /* @__PURE__ */ Le(a), i = o.call(s, a)), l && l.call(s, a);
        const c = s.delete(a);
        return i && In(s, "delete", a, void 0), c;
      },
      clear() {
        const a = /* @__PURE__ */ Le(this), s = a.size !== 0, o = a.clear();
        return s && In(
          a,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((a) => {
    n[a] = bm(a, e, t);
  }), n;
}
function ti(e, t) {
  const n = wm(e, t);
  return (r, a, s) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_isShallow" ? t : a === "__v_raw" ? r : Reflect.get(
    Be(n, a) && a in r ? n : r,
    a,
    s
  );
}
const _m = {
  get: /* @__PURE__ */ ti(!1, !1)
}, xm = {
  get: /* @__PURE__ */ ti(!1, !0)
}, Tm = {
  get: /* @__PURE__ */ ti(!0, !1)
};
const ed = /* @__PURE__ */ new WeakMap(), td = /* @__PURE__ */ new WeakMap(), nd = /* @__PURE__ */ new WeakMap(), Sm = /* @__PURE__ */ new WeakMap();
function km(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function zn(e) {
  return /* @__PURE__ */ Mn(e) ? e : ni(
    e,
    !1,
    ym,
    _m,
    ed
  );
}
// @__NO_SIDE_EFFECTS__
function Om(e) {
  return ni(
    e,
    !1,
    gm,
    xm,
    td
  );
}
// @__NO_SIDE_EFFECTS__
function kl(e) {
  return ni(
    e,
    !0,
    vm,
    Tm,
    nd
  );
}
function ni(e, t, n, r, a) {
  if (!He(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const s = a.get(e);
  if (s)
    return s;
  const o = km(Xp(e));
  if (o === 0)
    return e;
  const l = new Proxy(
    e,
    o === 2 ? r : n
  );
  return a.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function On(e) {
  return /* @__PURE__ */ Mn(e) ? /* @__PURE__ */ On(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Mn(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function en(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function mo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Le(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Le(t) : e;
}
function ri(e) {
  return !Be(e, "__v_skip") && Object.isExtensible(e) && Ic(e, "__v_skip", !0), e;
}
const sn = (e) => He(e) ? /* @__PURE__ */ zn(e) : e, ur = (e) => He(e) ? /* @__PURE__ */ kl(e) : e;
// @__NO_SIDE_EFFECTS__
function nt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function se(e) {
  return Pm(e, !1);
}
function Pm(e, t) {
  return /* @__PURE__ */ nt(e) ? e : new Am(e, t);
}
class Am {
  constructor(t, n) {
    this.dep = new fo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Le(t), this._value = n ? t : sn(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ en(t) || /* @__PURE__ */ Mn(t);
    t = r ? t : /* @__PURE__ */ Le(t), Ot(t, n) && (this._rawValue = t, this._value = r ? t : sn(t), this.dep.trigger());
  }
}
function Xi(e) {
  e.dep && e.dep.trigger();
}
function E(e) {
  return /* @__PURE__ */ nt(e) ? e.value : e;
}
const Mm = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const a = e[t];
    return /* @__PURE__ */ nt(a) && !/* @__PURE__ */ nt(n) ? (a.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function rd(e) {
  return /* @__PURE__ */ On(e) ? e : new Proxy(e, Mm);
}
class Em {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new fo(), { get: r, set: a } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = r, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Dm(e) {
  return new Em(e);
}
// @__NO_SIDE_EFFECTS__
function Rm(e) {
  const t = Oe(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = ad(e, n);
  return t;
}
class Cm {
  constructor(t, n, r) {
    this._object = t, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0, this._key = tn(n) ? n : String(n), this._raw = /* @__PURE__ */ Le(t);
    let a = !0, s = t;
    if (!Oe(t) || tn(this._key) || !lo(this._key))
      do
        a = !/* @__PURE__ */ mo(s) || /* @__PURE__ */ en(s);
      while (a && (s = s.__v_raw));
    this._shallow = a;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = E(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ nt(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ nt(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return dm(this._raw, this._key);
  }
}
class Nm {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function Ya(e, t, n) {
  return /* @__PURE__ */ nt(e) ? e : De(e) ? new Nm(e) : He(e) && arguments.length > 1 ? ad(e, t, n) : /* @__PURE__ */ se(e);
}
function ad(e, t, n) {
  return new Cm(e, t, n);
}
class $m {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new fo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ha - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Je !== this)
      return qc(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Kc(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Im(e, t, n = !1) {
  let r, a;
  return De(e) ? r = e : (r = e.get, a = e.set), new $m(r, a, n);
}
const vs = {}, $s = /* @__PURE__ */ new WeakMap();
let wr;
function Fm(e, t = !1, n = wr) {
  if (n) {
    let r = $s.get(n);
    r || $s.set(n, r = []), r.push(e);
  }
}
function Lm(e, t, n = Ve) {
  const { immediate: r, deep: a, once: s, scheduler: o, augmentJob: l, call: i } = n, c = (b) => a ? b : /* @__PURE__ */ en(b) || a === !1 || a === 0 ? Fn(b, 1) : Fn(b);
  let u, d, p, y, w = !1, h = !1;
  if (/* @__PURE__ */ nt(e) ? (d = () => e.value, w = /* @__PURE__ */ en(e)) : /* @__PURE__ */ On(e) ? (d = () => c(e), w = !0) : Oe(e) ? (h = !0, w = e.some((b) => /* @__PURE__ */ On(b) || /* @__PURE__ */ en(b)), d = () => e.map((b) => {
    if (/* @__PURE__ */ nt(b))
      return b.value;
    if (/* @__PURE__ */ On(b))
      return c(b);
    if (De(b))
      return i ? i(b, 2) : b();
  })) : De(e) ? t ? d = i ? () => i(e, 2) : e : d = () => {
    if (p) {
      mn();
      try {
        p();
      } finally {
        An();
      }
    }
    const b = wr;
    wr = u;
    try {
      return i ? i(e, 3, [y]) : e(y);
    } finally {
      wr = b;
    }
  } : d = kn, t && a) {
    const b = d, W = a === !0 ? 1 / 0 : a;
    d = () => Fn(b(), W);
  }
  const k = Jl(), D = () => {
    u.stop(), k && k.active && Xl(k.effects, u);
  };
  if (s && t) {
    const b = t;
    t = (...W) => {
      try {
        return b(...W);
      } finally {
        D();
      }
    };
  }
  let T = h ? new Array(e.length).fill(vs) : vs;
  const m = (b) => {
    if (!(!(u.flags & 1) || !u.dirty && !b))
      if (t) {
        const W = u.run();
        if (b || a || w || (h ? W.some((U, A) => Ot(U, T[A])) : Ot(W, T))) {
          const U = wr;
          mn();
          try {
            p && p(), wr = u;
            const A = [
              W,
              // pass undefined as the old value when it's changed for the first time
              T === vs ? void 0 : h && T[0] === vs ? [] : T,
              y
            ];
            T = W, i ? i(t, 3, A) : (
              // @ts-expect-error
              t(...A)
            );
          } finally {
            wr = U, An();
          }
        }
      } else
        u.run();
  };
  return l && l(m), u = new Uc(d), u.scheduler = o ? () => o(m, !1) : m, y = (b) => Fm(b, !1, u), p = u.onStop = () => {
    const b = $s.get(u);
    if (b) {
      if (i)
        i(b, 4);
      else
        for (const W of b) W();
      $s.delete(u);
    }
  }, t ? r ? m(!0) : T = u.run() : o ? o(m.bind(null, !0), !0) : u.run(), D.pause = u.pause.bind(u), D.resume = u.resume.bind(u), D.stop = D, D;
}
function Fn(e, t = 1 / 0, n) {
  if (t <= 0 || !He(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ nt(e))
    Fn(e.value, t, n);
  else if (Oe(e))
    for (let r = 0; r < e.length; r++)
      Fn(e[r], t, n);
  else if (Ir(e) || ar(e))
    e.forEach((r) => {
      Fn(r, t, n);
    });
  else if ($c(e)) {
    for (const r in e)
      Fn(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Fn(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function rs(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (a) {
    ho(a, t, n);
  }
}
function on(e, t, n, r) {
  if (De(e)) {
    const a = rs(e, t, n, r);
    return a && Cc(a) && a.catch((s) => {
      ho(s, t, n, void 0, !0);
    }), a;
  }
  if (Oe(e)) {
    const a = [];
    for (let s = 0; s < e.length; s++)
      a.push(on(e[s], t, n, r));
    return a;
  }
}
function ho(e, t, n, r = !0, a = !1) {
  const s = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || Ve;
  if (t) {
    let i = t.parent;
    const c = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const d = i.ec;
      if (d && !i.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!a || i.scope.active)) {
        for (let p = 0; p < d.length; p++)
          if (d[p](e, c, u) === !1)
            return;
      }
      i = i.parent;
    }
    if (o) {
      mn(), rs(o, null, 10, [
        e,
        c,
        u
      ]), An();
      return;
    }
  }
  Vm(e, n, s, r, l);
}
function Vm(e, t, n, r = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Ht = [];
let cn = -1;
const wn = [];
let nr = null, Jr = 0;
const sd = /* @__PURE__ */ Promise.resolve();
let Is = null;
function Et(e) {
  const t = Is || sd;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Bm(e) {
  let t = cn + 1, n = Ht.length;
  for (; t < n; ) {
    const r = t + n >>> 1, a = Ht[r], s = qa(a);
    s < e || s === e && a.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function yo(e) {
  if (!(e.flags & 1)) {
    const t = qa(e), n = Ht[Ht.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= qa(n) ? Ht.push(e) : Ht.splice(Bm(t), 0, e), e.flags |= 1, od();
  }
}
function od() {
  Is || (Is = sd.then(ud));
}
function jm(e) {
  if (!Oe(e))
    nr && e.id === -1 ? nr.splice(Jr + 1, 0, e) : e.flags & 1 || (wn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      wn.push(e[t]);
  od();
}
function ld(e, t, n, r = cn + 1) {
  for (; r < Ht.length; r++) {
    const a = Ht[r];
    if (a && a.flags & 2) {
      if (e && a.id !== e.uid || t !== void 0 && !(a.id >= t))
        continue;
      Ht.splice(r, 1), r = e ? r - 1 : cn, a.flags & 4 && (a.flags &= -2), a(), a.flags & 4 || (a.flags &= -2);
    }
  }
}
function id(e, t, n = 0) {
  if (wn.length) {
    let r = wn, a = 0;
    if (t) {
      r = [];
      for (let o = 0; o < wn.length; o++) {
        const l = wn[o];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? wn[a++] = l : r.push(l);
      }
    }
    const s = [...new Set(r)].sort((o, l) => qa(o) - qa(l));
    if (wn.length = a, nr) {
      for (let o = 0; o < s.length; o++)
        nr.push(s[o]);
      return;
    }
    for (nr = s, Jr = 0; Jr < nr.length; Jr++) {
      const o = nr[Jr];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    nr = null, Jr = 0;
  }
}
let Ho = !1;
function Hm(e, t) {
  if (Ho) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(wn);
  e(), Ho = !0;
  try {
    ld(void 0, t), id(void 0, n, t);
  } finally {
    Ho = !1;
  }
}
const qa = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ud(e) {
  try {
    for (cn = 0; cn < Ht.length; cn++) {
      const t = Ht[cn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), rs(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; cn < Ht.length; cn++) {
      const t = Ht[cn];
      t && (t.flags &= -2);
    }
    cn = -1, Ht.length = 0, id(), Is = null, (Ht.length || wn.length) && ud();
  }
}
let At = null, cd = null;
function Fs(e) {
  const t = At;
  return At = e, cd = e && e.type.__scopeId || null, t;
}
function Ne(e, t = At, n) {
  if (!t || e._n)
    return e;
  const r = (...a) => {
    r._d && Ys(-1);
    const s = Fs(t), o = Bn.length;
    let l;
    try {
      l = e(...a);
    } finally {
      for (let i = Bn.length; i > o; i--) ii();
      Fs(s), r._d && Ys(1);
    }
    return l;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Vn(e, t) {
  if (At === null)
    return e;
  const n = To(At), r = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [s, o, l, i = Ve] = t[a];
    s && (De(s) && (s = {
      mounted: s,
      updated: s
    }), s.deep && Fn(o), r.push({
      dir: s,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: i
    }));
  }
  return e;
}
function yr(e, t, n, r) {
  let a = e;
  if (r === "beforeMount")
    e._mount = e;
  else if (r === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (r === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (a = l, l._mount = void 0);
  }
  const s = a.dirs, o = t && t.dirs;
  for (let l = 0; l < s.length; l++) {
    let i = s[l];
    o ? i.oldValue = o[l].value : r === "mounted" && i.oldValue !== void 0 && (i = ct({}, i, { oldValue: void 0 }));
    let c = i.dir[r];
    c && (mn(), on(c, n, 8, [
      e.el,
      i,
      a,
      t
    ]), An());
  }
}
function Um(e, t) {
  if (It) {
    let n = It.provides;
    const r = It.parent && It.parent.provides;
    r === n && (n = It.provides = Object.create(r)), n[e] = t;
  }
}
function Na(e, t, n = !1) {
  const r = ss();
  if (r || Rr) {
    let a = Rr ? Rr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return n && De(t) ? t.call(r && r.proxy) : t;
  }
}
function Ym() {
  return !!(ss() || Rr);
}
const qm = /* @__PURE__ */ Symbol.for("v-scx"), Wm = () => Na(qm);
function zm(e, t) {
  return ai(
    e,
    null,
    { flush: "sync" }
  );
}
function ze(e, t, n) {
  return ai(e, t, n);
}
function ai(e, t, n = Ve) {
  const { immediate: r, deep: a, flush: s, once: o } = n, l = ct({}, n), i = t && r || !t && s !== "post";
  let c;
  if (Ja) {
    if (s === "sync") {
      const y = Wm();
      c = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!i) {
      const y = () => {
      };
      return y.stop = kn, y.resume = kn, y.pause = kn, y;
    }
  }
  const u = It;
  l.call = (y, w, h) => on(y, u, w, h);
  let d = !1;
  s === "post" ? l.scheduler = (y) => {
    y.i = u, Ct(y, u && u.suspense);
  } : s !== "sync" && (d = !0, l.scheduler = (y, w) => {
    w ? y() : yo(y);
  }), l.augmentJob = (y) => {
    t && (y.flags |= 4), d && (y.flags |= 2, u && (y.id = u.uid, y.i = u));
  };
  const p = Lm(e, t, l);
  return Ja && (c ? c.push(p) : i && p()), p;
}
function Km(e, t, n) {
  const r = this.proxy, a = Ge(e) ? e.includes(".") ? dd(r, e) : () => r[e] : e.bind(r, r);
  let s;
  De(t) ? s = t : (s = t.handler, n = t);
  const o = os(this), l = ai(a, s.bind(r), n);
  return o(), l;
}
function dd(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let a = 0; a < n.length && r; a++)
      r = r[n[a]];
    return r;
  };
}
const Zn = /* @__PURE__ */ new WeakMap(), fd = /* @__PURE__ */ Symbol("_vte"), vo = (e) => e.__isTeleport, Tr = (e) => e && (e.disabled || e.disabled === ""), Xm = (e) => e && (e.defer || e.defer === ""), Ji = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Gi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Ol = (e, t) => {
  const n = e && e.to;
  return Ge(n) ? t ? t(n) : null : n;
}, Jm = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, a, s, o, l, i, c) {
    const {
      mc: u,
      pc: d,
      pbc: p,
      o: { insert: y, querySelector: w, createText: h, createComment: k, parentNode: D }
    } = c, T = Tr(t.props);
    let { dynamicChildren: m } = t;
    const b = (A, R, L) => {
      A.shapeFlag & 16 && u(
        A.children,
        R,
        L,
        a,
        s,
        o,
        l,
        i
      );
    }, W = (A = t) => {
      const R = Tr(A.props), L = A.target = Ol(A.props, w), H = Pl(L, A, h, y);
      L && (o !== "svg" && Ji(L) ? o = "svg" : o !== "mathml" && Gi(L) && (o = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(L), R || (b(A, L, H), Aa(A, !1)));
    }, U = (A) => {
      const R = () => {
        if (Zn.get(A) === R) {
          if (Zn.delete(A), Tr(A.props)) {
            const L = D(A.el) || n;
            b(A, L, A.anchor), Aa(A, !0);
          }
          W(A);
        }
      };
      Zn.set(A, R), Ct(R, s);
    };
    if (e == null) {
      const A = t.el = h(""), R = t.anchor = h("");
      if (y(A, n, r), y(R, n, r), Xm(t.props) || s && s.pendingBranch) {
        U(t);
        return;
      }
      T && (b(t, n, R), Aa(t, !0)), W();
    } else {
      t.el = e.el;
      const A = t.anchor = e.anchor, R = Zn.get(e);
      if (R) {
        R.flags |= 8, Zn.delete(e), U(t);
        return;
      }
      t.targetStart = e.targetStart;
      const L = t.target = e.target, H = t.targetAnchor = e.targetAnchor, $ = Tr(e.props), M = $ ? n : L, X = $ ? A : H;
      if (o === "svg" || Ji(L) ? o = "svg" : (o === "mathml" || Gi(L)) && (o = "mathml"), m ? (p(
        e.dynamicChildren,
        m,
        M,
        a,
        s,
        o,
        l
      ), li(e, t, !0)) : i || d(
        e,
        t,
        M,
        X,
        a,
        s,
        o,
        l,
        !1
      ), T)
        $ ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : gs(
          t,
          n,
          A,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const F = Ol(t.props, w);
        F && (t.target = F, gs(
          t,
          F,
          null,
          c,
          0
        ));
      } else $ && gs(
        t,
        L,
        H,
        c,
        1
      );
      Aa(t, T);
    }
  },
  remove(e, t, n, { um: r, o: { remove: a } }, s) {
    const {
      shapeFlag: o,
      children: l,
      anchor: i,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: p
    } = e, y = Tr(p), w = s || !y, h = Zn.get(e);
    if (h && (h.flags |= 8, Zn.delete(e)), d && (a(c), a(u)), s && a(i), !h && (y || d) && o & 16)
      for (let k = 0; k < l.length; k++) {
        const D = l[k];
        r(
          D,
          t,
          n,
          w,
          !!D.dynamicChildren
        );
      }
  },
  move: gs,
  hydrate: Gm
};
function gs(e, t, n, { o: { insert: r }, m: a }, s = 2) {
  s === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: o, anchor: l, shapeFlag: i, children: c, props: u } = e, d = s === 2;
  if (d && r(o, t, n), !Zn.has(e) && (!d || Tr(u)) && i & 16)
    for (let p = 0; p < c.length; p++)
      a(
        c[p],
        t,
        n,
        2
      );
  d && r(l, t, n);
}
function Gm(e, t, n, r, a, s, {
  o: { nextSibling: o, parentNode: l, querySelector: i, insert: c, createText: u }
}, d) {
  function p(k, D) {
    let T = D;
    for (; T; ) {
      if (T && T.nodeType === 8) {
        if (T.data === "teleport start anchor")
          t.targetStart = T;
        else if (T.data === "teleport anchor") {
          t.targetAnchor = T, k._lpa = t.targetAnchor && o(t.targetAnchor);
          break;
        }
      }
      T = o(T);
    }
  }
  function y(k, D) {
    D.anchor = d(
      o(k),
      D,
      l(k),
      n,
      r,
      a,
      s
    );
  }
  const w = t.target = Ol(
    t.props,
    i
  ), h = Tr(t.props);
  if (w) {
    const k = w._lpa || w.firstChild;
    t.shapeFlag & 16 && (h ? (y(e, t), p(w, k), t.targetAnchor || Pl(
      w,
      t,
      u,
      c,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      l(e) === w ? e : null
    )) : (t.anchor = o(e), p(w, k), t.targetAnchor || Pl(w, t, u, c), d(
      k && o(k),
      t,
      w,
      n,
      r,
      a,
      s
    ))), Aa(t, h);
  } else h && t.shapeFlag & 16 && (y(e, t), t.targetStart = e, t.targetAnchor = o(e));
  return t.anchor && o(t.anchor);
}
const pd = Jm;
function Aa(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, a;
    for (t ? (r = e.el, a = e.anchor) : (r = e.targetStart, a = e.targetAnchor); r && r !== a; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function Pl(e, t, n, r, a = null) {
  const s = t.targetStart = n(""), o = t.targetAnchor = n("");
  return s[fd] = o, e && (r(s, e, a), r(o, e, a)), o;
}
const an = /* @__PURE__ */ Symbol("_leaveCb"), va = /* @__PURE__ */ Symbol("_enterCb");
function Qm() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return _t(() => {
    e.isMounted = !0;
  }), bo(() => {
    e.isUnmounting = !0;
  }), e;
}
const rn = [Function, Array], md = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: rn,
  onEnter: rn,
  onAfterEnter: rn,
  onEnterCancelled: rn,
  // leave
  onBeforeLeave: rn,
  onLeave: rn,
  onAfterLeave: rn,
  onLeaveCancelled: rn,
  // appear
  onBeforeAppear: rn,
  onAppear: rn,
  onAfterAppear: rn,
  onAppearCancelled: rn
}, Zm = {
  name: "BaseTransition",
  props: md,
  setup(e, { slots: t }) {
    const n = ss(), r = Qm();
    return () => {
      const a = t.default && vd(t.default(), !0), s = a && a.length ? hd(a) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? ae() : void 0
      );
      if (!s)
        return;
      const o = /* @__PURE__ */ Le(e), { mode: l } = o;
      if (r.isLeaving)
        return Uo(s);
      const i = Ls(s);
      if (!i)
        return Uo(s);
      const c = Al(
        i,
        o,
        r,
        n
      );
      i.type !== Mt && Dr(i, c);
      let u = n.subTree && Ls(n.subTree);
      if (u && u.type !== Mt && !Sr(u, i) && Wa(n.subTree)) {
        let d = Al(
          u,
          o,
          r,
          n
        );
        if (Dr(u, d), l === "out-in" && i.type !== Mt)
          return r.isLeaving = !0, d.afterLeave = () => {
            if (r.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const p = () => {
                  n.job.flags & 8 || n.update();
                };
                p.i = n, yo(p);
              } else
                n.update();
            delete d.afterLeave, u = void 0;
          }, Uo(s);
        l === "in-out" && i.type !== Mt ? d.delayLeave = (p, y, w) => {
          const h = yd(
            r,
            u
          );
          h[String(u.key)] = u, p[an] = () => {
            y(), p[an] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            w(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return s;
    };
  }
};
function hd(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Mt) {
        t = n;
        break;
      }
  }
  return t;
}
const eh = Zm;
function yd(e, t) {
  const { leavingVNodes: n } = e;
  let r = n.get(t.type);
  return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function Al(e, t, n, r) {
  const {
    appear: a,
    mode: s,
    persisted: o = !1,
    onBeforeEnter: l,
    onEnter: i,
    onAfterEnter: c,
    onEnterCancelled: u,
    onBeforeLeave: d,
    onLeave: p,
    onAfterLeave: y,
    onLeaveCancelled: w,
    onBeforeAppear: h,
    onAppear: k,
    onAfterAppear: D,
    onAppearCancelled: T
  } = t, m = String(e.key), b = yd(n, e), W = (R, L) => {
    R && on(
      R,
      r,
      9,
      L
    );
  }, U = (R, L) => {
    const H = L[1];
    W(R, L), Oe(R) ? R.every(($) => $.length <= 1) && H() : R.length <= 1 && H();
  }, A = {
    mode: s,
    persisted: o,
    beforeEnter(R) {
      let L = l;
      if (!n.isMounted)
        if (a)
          L = h || l;
        else
          return;
      R[an] && R[an](
        !0
        /* cancelled */
      );
      const H = b[m];
      if (H && Sr(e, H)) {
        let $ = H.el[an];
        if (!$) {
          const M = Wa(H);
          $ = M && M.el[an];
        }
        $ && $();
      }
      W(L, [R]);
    },
    enter(R) {
      if (b[m] === e) return;
      let L = i, H = c, $ = u;
      if (!n.isMounted)
        if (a)
          L = k || i, H = D || c, $ = T || u;
        else
          return;
      let M = !1;
      R[va] = (F) => {
        M || (M = !0, F ? W($, [R]) : W(H, [R]), A.delayedLeave && A.delayedLeave(), R[va] = void 0);
      };
      const X = R[va].bind(null, !1);
      L ? U(L, [R, X]) : X();
    },
    leave(R, L) {
      const H = String(e.key);
      if (R[va] && R[va](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return L();
      W(d, [R]);
      let $ = !1;
      R[an] = (X) => {
        $ || ($ = !0, L(), X ? W(w, [R]) : W(y, [R]), R[an] = void 0, b[H] === e && delete b[H]);
      };
      const M = R[an].bind(null, !1);
      b[H] = e, p ? U(p, [R, M]) : M();
    },
    clone(R) {
      const L = Al(R, t, n, r);
      return L.afterLeave = () => {
        A.afterLeave && A.afterLeave();
      }, L.delayLeave = (H, $, M) => {
        A.delayLeave ? A.delayLeave(H, $, M) : M();
      }, L.delayedLeave = () => {
        A.delayedLeave && A.delayedLeave();
      }, L;
    }
  };
  return A;
}
function Uo(e) {
  if (go(e))
    return e = cr(e), e.children = null, e;
}
function Ls(e) {
  if (!go(e))
    return vo(e.type) && e.children ? hd(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && De(n.default))
      return n.default();
  }
}
function Dr(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Dr(
      vo(n.type) && Ls(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && Dr(r, t.clone(r));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === Te && Oe(e.children)) {
    const n = Ed(e.children, !1);
    n && Dr(n, t);
  }
}
function vd(e, t = !1, n) {
  let r = [], a = 0;
  for (let s = 0; s < e.length; s++) {
    let o = e[s];
    const l = n == null ? o.key : String(n) + String(o.key != null ? o.key : s);
    o.type === Te ? (o.patchFlag & 128 && a++, r = r.concat(
      vd(o.children, t, l)
    )) : (t || o.type !== Mt) && r.push(l != null ? cr(o, { key: l }) : o);
  }
  if (a > 1)
    for (let s = 0; s < r.length; s++)
      r[s].patchFlag = -2;
  return r;
}
function Wa(e) {
  if (e.component)
    return Wa(e.component.subTree);
  if (e.type === Te) {
    const t = Oe(e.children) && Ed(e.children, !1);
    return t ? Wa(t) : void 0;
  }
  if (e.type !== Mt)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Dt(e, t) {
  return De(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ct({ name: e.name }, t, { setup: e })
  ) : e;
}
function gd(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Qi(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Vs = /* @__PURE__ */ new WeakMap();
function $a(e, t, n, r, a = !1) {
  if (Oe(e)) {
    e.forEach(
      (h, k) => $a(
        h,
        t && (Oe(t) ? t[k] : t),
        n,
        r,
        a
      )
    );
    return;
  }
  if (Zr(r) && !a) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && $a(e, t, n, r.component.subTree);
    return;
  }
  const s = r.shapeFlag & 4 ? To(r.component) : r.el, o = a ? null : s, { i: l, r: i } = e, c = t && t.r, u = l.refs === Ve ? l.refs = {} : l.refs, d = l.setupState, p = /* @__PURE__ */ Le(d), y = d === Ve ? Rc : (h) => Qi(u, h) ? !1 : Be(p, h), w = (h, k) => !(k && Qi(u, k));
  if (c != null && c !== i) {
    if (Zi(t), Ge(c))
      u[c] = null, y(c) && (d[c] = null);
    else if (/* @__PURE__ */ nt(c)) {
      const h = t;
      w(c, h.k) && (c.value = null), h.k && (u[h.k] = null);
    }
  }
  if (De(i))
    rs(i, l, 12, [o, u]);
  else {
    const h = Ge(i), k = /* @__PURE__ */ nt(i);
    if (h || k) {
      const D = () => {
        if (e.f) {
          const T = h ? y(i) ? d[i] : u[i] : w() || !e.k ? i.value : u[e.k];
          if (a)
            Oe(T) && Xl(T, s);
          else if (Oe(T))
            T.includes(s) || T.push(s);
          else if (h)
            u[i] = [s], y(i) && (d[i] = u[i]);
          else {
            const m = [s];
            w(i, e.k) && (i.value = m), e.k && (u[e.k] = m);
          }
        } else h ? (u[i] = o, y(i) && (d[i] = o)) : k && (w(i, e.k) && (i.value = o), e.k && (u[e.k] = o));
      };
      if (o) {
        const T = () => {
          D(), Vs.delete(e);
        };
        T.id = -1, Vs.set(e, T), Ct(T, n);
      } else
        Zi(e), D();
    }
  }
}
function Zi(e) {
  const t = Vs.get(e);
  t && (t.flags |= 8, Vs.delete(e));
}
co().requestIdleCallback;
co().cancelIdleCallback;
const Zr = (e) => !!e.type.__asyncLoader, go = (e) => e.type.__isKeepAlive;
function th(e, t) {
  bd(e, "a", t);
}
function nh(e, t) {
  bd(e, "da", t);
}
function bd(e, t, n = It) {
  const r = e.__wdc || (e.__wdc = () => {
    let a = n;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (za(t, r, n), n) {
    let a = n.parent;
    for (; a && a.parent; )
      go(a.parent.vnode) && rh(r, t, n, a), a = a.parent;
  }
}
function rh(e, t, n, r) {
  const a = za(
    t,
    e,
    r,
    !0
    /* prepend */
  ), s = za(
    "um",
    () => Xl(r[t], a),
    n
  );
  s.flags = 16;
}
function za(e, t, n = It, r = !1) {
  if (n) {
    const a = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...o) => {
      mn();
      const l = os(n), i = on(t, n, e, o);
      return l(), An(), i;
    });
    return r ? a.unshift(s) : a.push(s), s;
  }
}
const Kn = (e) => (t, n = It) => {
  (!Ja || e === "sp") && za(e, (...r) => t(...r), n);
}, ah = Kn("bm"), _t = Kn("m"), wd = Kn(
  "bu"
), sh = Kn("u"), bo = Kn(
  "bum"
), as = Kn("um"), oh = Kn(
  "sp"
), lh = Kn("rtg"), ih = Kn("rtc");
function uh(e, t = It) {
  za("ec", e, t);
}
const _d = "components";
function ch(e, t) {
  return Td(_d, e, !0, t) || e;
}
const xd = /* @__PURE__ */ Symbol.for("v-ndc");
function wo(e) {
  return Ge(e) ? Td(_d, e, !1) || e : e || xd;
}
function Td(e, t, n = !0, r = !1) {
  const a = At || It;
  if (a) {
    const s = a.type;
    {
      const l = qh(
        s,
        !1
      );
      if (l && (l === t || l === Ft(t) || l === uo(Ft(t))))
        return s;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      eu(a[e] || s[e], t) || // global registration
      eu(a.appContext[e], t)
    );
    return !o && r ? s : o;
  }
}
function eu(e, t) {
  return e && (e[t] || e[Ft(t)] || e[uo(Ft(t))]);
}
function Ye(e, t, n, r) {
  let a;
  const s = n, o = Oe(e);
  if (o || Ge(e)) {
    const l = o && /* @__PURE__ */ On(e);
    let i = !1, c = !1;
    l && (i = !/* @__PURE__ */ en(e), c = /* @__PURE__ */ Mn(e), e = po(e)), a = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      a[u] = t(
        i ? c ? ur(sn(e[u])) : sn(e[u]) : e[u],
        u,
        void 0,
        s
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      a = [];
    else {
      a = new Array(e);
      for (let l = 0; l < e; l++)
        a[l] = t(l + 1, l, void 0, s);
    }
  else if (He(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (l, i) => t(l, i, void 0, s)
      );
    else {
      const l = Object.keys(e);
      a = new Array(l.length);
      for (let i = 0, c = l.length; i < c; i++) {
        const u = l[i];
        a[i] = t(e[u], u, i, s);
      }
    }
  else
    a = [];
  return a;
}
function Lt(e, t) {
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    if (Oe(r))
      for (let a = 0; a < r.length; a++)
        e[r[a].name] = r[a].fn;
    else r && (e[r.name] = r.key ? (...a) => {
      const s = r.fn(...a);
      return s && (s.key = r.key), s;
    } : r.fn);
  }
  return e;
}
function we(e, t, n, r, a, s) {
  if (n == null && (n = {}), At.ce || At.parent && Zr(At.parent) && At.parent.ce) {
    const c = n, u = Object.keys(c).length > 0;
    return t !== "default" && (c.name = t), Y(), Ee(
      Te,
      null,
      [Ke("slot", c, r)],
      u ? -2 : 64
    );
  }
  let o = e[t];
  o && o._c && (o._d = !1);
  const l = Bn.length;
  Y();
  let i;
  try {
    const c = o && Sd(o(n)), u = n.key || s || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    c && c.key;
    i = Ee(
      Te,
      {
        key: (u && !tn(u) ? u : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!c && r ? "_fb" : "")
      },
      c || (r ? r() : []),
      c && e._ === 1 ? 64 : -2
    );
  } catch (c) {
    for (let u = Bn.length; u > l; u--) ii();
    throw c;
  } finally {
    o && o._c && (o._d = !0);
  }
  return i.scopeId && (i.slotScopeIds = [i.scopeId + "-s"]), i;
}
function Sd(e) {
  return e.some((t) => ea(t) ? !(t.type === Mt || t.type === Te && !Sd(t.children)) : !0) ? e : null;
}
const Ml = (e) => e ? qd(e) ? To(e) : Ml(e.parent) : null, Ia = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ct(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ml(e.parent),
    $root: (e) => Ml(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Od(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      yo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Et.bind(e.proxy)),
    $watch: (e) => Km.bind(e)
  })
), Yo = (e, t) => e !== Ve && !e.__isScriptSetup && Be(e, t), dh = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: a, props: s, accessCache: o, type: l, appContext: i } = e;
    if (t[0] !== "$") {
      const p = o[t];
      if (p !== void 0)
        switch (p) {
          case 1:
            return r[t];
          case 2:
            return a[t];
          case 4:
            return n[t];
          case 3:
            return s[t];
        }
      else {
        if (Yo(r, t))
          return o[t] = 1, r[t];
        if (a !== Ve && Be(a, t))
          return o[t] = 2, a[t];
        if (Be(s, t))
          return o[t] = 3, s[t];
        if (n !== Ve && Be(n, t))
          return o[t] = 4, n[t];
        El && (o[t] = 0);
      }
    }
    const c = Ia[t];
    let u, d;
    if (c)
      return t === "$attrs" && $t(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (u = l.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== Ve && Be(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      d = i.config.globalProperties, Be(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: a, ctx: s } = e;
    return Yo(a, t) ? (a[t] = n, !0) : r !== Ve && Be(r, t) ? (r[t] = n, !0) : Be(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: a, props: s, type: o }
  }, l) {
    let i;
    return !!(n[l] || e !== Ve && l[0] !== "$" && Be(e, l) || Yo(t, l) || Be(s, l) || Be(r, l) || Be(Ia, l) || Be(a.config.globalProperties, l) || (i = o.__cssModules) && i[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Be(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function jr() {
  return fh().slots;
}
function fh(e) {
  const t = ss();
  return t.setupContext || (t.setupContext = Kd(t));
}
function Bs(e) {
  return Oe(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function js(e, t) {
  return !e || !t ? e || t : Oe(e) && Oe(t) ? e.concat(t) : ct({}, Bs(e), Bs(t));
}
let El = !0;
function ph(e) {
  const t = Od(e), n = e.proxy, r = e.ctx;
  El = !1, t.beforeCreate && tu(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: s,
    methods: o,
    watch: l,
    provide: i,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: p,
    beforeUpdate: y,
    updated: w,
    activated: h,
    deactivated: k,
    beforeDestroy: D,
    beforeUnmount: T,
    destroyed: m,
    unmounted: b,
    render: W,
    renderTracked: U,
    renderTriggered: A,
    errorCaptured: R,
    serverPrefetch: L,
    // public API
    expose: H,
    inheritAttrs: $,
    // assets
    components: M,
    directives: X,
    filters: F
  } = t;
  if (c && mh(c, r, null), o)
    for (const v in o) {
      const J = o[v];
      De(J) && (r[v] = J.bind(n));
    }
  if (a) {
    const v = a.call(n, n);
    He(v) && (e.data = /* @__PURE__ */ zn(v));
  }
  if (El = !0, s)
    for (const v in s) {
      const J = s[v], le = De(J) ? J.bind(n, n) : De(J.get) ? J.get.bind(n, n) : kn, me = !De(J) && De(J.set) ? J.set.bind(n) : kn, _e = oe({
        get: le,
        set: me
      });
      Object.defineProperty(r, v, {
        enumerable: !0,
        configurable: !0,
        get: () => _e.value,
        set: (B) => _e.value = B
      });
    }
  if (l)
    for (const v in l)
      kd(l[v], r, n, v);
  if (i) {
    const v = De(i) ? i.call(n) : i;
    Reflect.ownKeys(v).forEach((J) => {
      Um(J, v[J]);
    });
  }
  u && tu(u, e, "c");
  function V(v, J) {
    Oe(J) ? J.forEach((le) => v(le.bind(n))) : J && v(J.bind(n));
  }
  if (V(ah, d), V(_t, p), V(wd, y), V(sh, w), V(th, h), V(nh, k), V(uh, R), V(ih, U), V(lh, A), V(bo, T), V(as, b), V(oh, L), Oe(H))
    if (H.length) {
      const v = e.exposed || (e.exposed = {});
      H.forEach((J) => {
        Object.defineProperty(v, J, {
          get: () => n[J],
          set: (le) => n[J] = le,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  W && e.render === kn && (e.render = W), $ != null && (e.inheritAttrs = $), M && (e.components = M), X && (e.directives = X), L && gd(e);
}
function mh(e, t, n = kn) {
  Oe(e) && (e = Dl(e));
  for (const r in e) {
    const a = e[r];
    let s;
    He(a) ? "default" in a ? s = Na(
      a.from || r,
      a.default,
      !0
    ) : s = Na(a.from || r) : s = Na(a), /* @__PURE__ */ nt(s) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (o) => s.value = o
    }) : t[r] = s;
  }
}
function tu(e, t, n) {
  on(
    Oe(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function kd(e, t, n, r) {
  let a = r.includes(".") ? dd(n, r) : () => n[r];
  if (Ge(e)) {
    const s = t[e];
    De(s) && ze(a, s);
  } else if (De(e))
    ze(a, e.bind(n));
  else if (He(e))
    if (Oe(e))
      e.forEach((s) => kd(s, t, n, r));
    else {
      const s = De(e.handler) ? e.handler.bind(n) : t[e.handler];
      De(s) && ze(a, s, e);
    }
}
function Od(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: a,
    optionsCache: s,
    config: { optionMergeStrategies: o }
  } = e.appContext, l = s.get(t);
  let i;
  return l ? i = l : !a.length && !n && !r ? i = t : (i = {}, a.length && a.forEach(
    (c) => Hs(i, c, o, !0)
  ), Hs(i, t, o)), He(t) && s.set(t, i), i;
}
function Hs(e, t, n, r = !1) {
  const { mixins: a, extends: s } = t;
  s && Hs(e, s, n, !0), a && a.forEach(
    (o) => Hs(e, o, n, !0)
  );
  for (const o in t)
    if (!(r && o === "expose")) {
      const l = hh[o] || n && n[o];
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const hh = {
  data: nu,
  props: ru,
  emits: ru,
  // objects
  methods: Ma,
  computed: Ma,
  // lifecycle
  beforeCreate: Bt,
  created: Bt,
  beforeMount: Bt,
  mounted: Bt,
  beforeUpdate: Bt,
  updated: Bt,
  beforeDestroy: Bt,
  beforeUnmount: Bt,
  destroyed: Bt,
  unmounted: Bt,
  activated: Bt,
  deactivated: Bt,
  errorCaptured: Bt,
  serverPrefetch: Bt,
  // assets
  components: Ma,
  directives: Ma,
  // watch
  watch: vh,
  // provide / inject
  provide: nu,
  inject: yh
};
function nu(e, t) {
  return t ? e ? function() {
    return ct(
      De(e) ? e.call(this, this) : e,
      De(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function yh(e, t) {
  return Ma(Dl(e), Dl(t));
}
function Dl(e) {
  if (Oe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Bt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ma(e, t) {
  return e ? ct(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ru(e, t) {
  return e ? Oe(e) && Oe(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ct(
    /* @__PURE__ */ Object.create(null),
    Bs(e),
    Bs(t ?? {})
  ) : t;
}
function vh(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ct(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = Bt(e[r], t[r]);
  return n;
}
function Pd() {
  return {
    app: null,
    config: {
      isNativeTag: Rc,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let gh = 0;
function bh(e, t) {
  return function(r, a = null) {
    De(r) || (r = ct({}, r)), a != null && !He(a) && (a = null);
    const s = Pd(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let i = !1;
    const c = s.app = {
      _uid: gh++,
      _component: r,
      _props: a,
      _container: null,
      _context: s,
      _instance: null,
      version: zh,
      get config() {
        return s.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return o.has(u) || (u && De(u.install) ? (o.add(u), u.install(c, ...d)) : De(u) && (o.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return s.mixins.includes(u) || s.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (s.components[u] = d, c) : s.components[u];
      },
      directive(u, d) {
        return d ? (s.directives[u] = d, c) : s.directives[u];
      },
      mount(u, d, p) {
        if (!i) {
          const y = c._ceVNode || Ke(r, a);
          return y.appContext = s, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(y, u, p), i = !0, c._container = u, u.__vue_app__ = c, To(y.component);
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        i && (on(
          l,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return s.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = Rr;
        Rr = c;
        try {
          return u();
        } finally {
          Rr = d;
        }
      }
    };
    return c;
  };
}
let Rr = null;
function Us(e, t, n = Ve) {
  const r = ss(), a = Ft(t), s = Wn(t), o = Ad(e, a), l = Dm((i, c) => {
    let u, d = Ve, p;
    return zm(() => {
      const y = e[a];
      Ot(u, y) && (u = y, c());
    }), {
      get() {
        return i(), n.get ? n.get(u) : u;
      },
      set(y) {
        const w = n.set ? n.set(y) : y;
        if (!Ot(w, u) && !(d !== Ve && Ot(y, d)))
          return;
        const h = r.vnode.props, k = !!(h && // check if parent has passed v-model
        (t in h || a in h || s in h) && (`onUpdate:${t}` in h || `onUpdate:${a}` in h || `onUpdate:${s}` in h));
        k || (u = y, c()), r.emit(`update:${t}`, w), Ot(y, d) && (Ot(y, w) && !Ot(w, p) || // #13524: browsers differ in when they flush microtasks between
        // event listeners. If a v-model listener emits an intermediate value
        // and a following listener restores the model to its previous prop
        // value before parent updates are flushed, the parent render can be
        // deduped as having no prop change. Force a local update so DOM state
        // such as an input's value is synchronized back to the current model.
        k && d !== Ve && !Ot(w, u)) && c(), d = y, p = w;
      }
    };
  });
  return l[Symbol.iterator] = () => {
    let i = 0;
    return {
      next() {
        return i < 2 ? { value: i++ ? o || Ve : l, done: !1 } : { done: !0 };
      }
    };
  }, l;
}
const Ad = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ft(t)}Modifiers`] || e[`${Wn(t)}Modifiers`];
function wh(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || Ve;
  let a = n;
  const s = t.startsWith("update:"), o = s && Ad(r, t.slice(7));
  o && (o.trim && (a = n.map((u) => Ge(u) ? u.trim() : u)), o.number && (a = a.map(ns)));
  let l, i = r[l = Fo(t)] || // also try camelCase event handler (#2249)
  r[l = Fo(Ft(t))];
  !i && s && (i = r[l = Fo(Wn(t))]), i && on(
    i,
    e,
    6,
    a
  );
  const c = r[l + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, on(
      c,
      e,
      6,
      a
    );
  }
}
const _h = /* @__PURE__ */ new WeakMap();
function Md(e, t, n = !1) {
  const r = n ? _h : t.emitsCache, a = r.get(e);
  if (a !== void 0)
    return a;
  const s = e.emits;
  let o = {}, l = !1;
  if (!De(e)) {
    const i = (c) => {
      const u = Md(c, t, !0);
      u && (l = !0, ct(o, u));
    };
    !n && t.mixins.length && t.mixins.forEach(i), e.extends && i(e.extends), e.mixins && e.mixins.forEach(i);
  }
  return !s && !l ? (He(e) && r.set(e, null), null) : (Oe(s) ? s.forEach((i) => o[i] = null) : ct(o, s), He(e) && r.set(e, o), o);
}
function _o(e, t) {
  return !e || !so(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Be(e, t[0].toLowerCase() + t.slice(1)) || Be(e, Wn(t)) || Be(e, t));
}
function au(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: a,
    propsOptions: [s],
    slots: o,
    attrs: l,
    emit: i,
    render: c,
    renderCache: u,
    props: d,
    data: p,
    setupState: y,
    ctx: w,
    inheritAttrs: h
  } = e, k = Fs(e);
  let D, T;
  try {
    if (n.shapeFlag & 4) {
      const b = a || r, W = b;
      D = _n(
        c.call(
          W,
          b,
          u,
          d,
          y,
          p,
          w
        )
      ), T = l;
    } else {
      const b = t;
      D = _n(
        b.length > 1 ? b(
          d,
          { attrs: l, slots: o, emit: i }
        ) : b(
          d,
          null
        )
      ), T = t.props ? l : xh(l);
    }
  } catch (b) {
    Bn.length = 0, ho(b, e, 1), D = Ke(Mt);
  }
  let m = D;
  if (T && h !== !1) {
    const b = Object.keys(T), { shapeFlag: W } = m;
    b.length && W & 7 && (s && b.some(oo) && (T = Th(
      T,
      s
    )), m = cr(m, T, !1, !0));
  }
  if (n.dirs && (m = cr(m, null, !1, !0), m.dirs = m.dirs ? m.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const b = vo(m.type) && Ls(m) || m;
    Dr(b, n.transition);
  }
  return D = m, Fs(k), D;
}
function Ed(e, t = !0) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const a = e[r];
    if (ea(a)) {
      if (a.type !== Mt || a.children === "v-if") {
        if (n)
          return;
        n = a;
      }
    } else
      return;
  }
  return n;
}
const xh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || so(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Th = (e, t) => {
  const n = {};
  for (const r in e)
    (!oo(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Sh(e, t, n) {
  const { props: r, children: a, component: s } = e, { props: o, children: l, patchFlag: i } = t, c = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && i >= 0) {
    if (i & 1024)
      return !0;
    if (i & 16)
      return r ? su(r, o, c) : !!o;
    if (i & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        if (Dd(o, r, p) && !_o(c, p))
          return !0;
      }
    }
  } else
    return (a || l) && (!l || !l.$stable) ? !0 : r === o ? !1 : r ? o ? su(r, o, c) : !0 : !!o;
  return !1;
}
function su(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < r.length; a++) {
    const s = r[a];
    if (!Be(e, s) || Dd(t, e, s) && !_o(n, s))
      return !0;
  }
  return !1;
}
function Dd(e, t, n) {
  const r = e[n], a = t[n];
  return n === "style" && He(r) && He(a) ? !ir(r, a) : r !== a;
}
function kh({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const a = t.subTree;
    if (a.suspense && a.suspense.activeBranch === e && (a.suspense.vnode.el = a.el = r, e = a), a === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const Rd = {}, Cd = () => Object.create(Rd), Nd = (e) => Object.getPrototypeOf(e) === Rd;
function Oh(e, t, n, r = !1) {
  const a = {}, s = Cd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), $d(e, t, a, s);
  for (const o in e.propsOptions[0])
    o in a || (a[o] = void 0);
  n ? e.props = r ? a : /* @__PURE__ */ Om(a) : e.type.props ? e.props = a : e.props = s, e.attrs = s;
}
function Ph(e, t, n, r) {
  const {
    props: a,
    attrs: s,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ Le(a), [i] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let p = u[d];
        if (_o(e.emitsOptions, p))
          continue;
        const y = t[p];
        if (i)
          if (Be(s, p))
            y !== s[p] && (s[p] = y, c = !0);
          else {
            const w = Ft(p);
            a[w] = Rl(
              i,
              l,
              w,
              y,
              e,
              !1
            );
          }
        else
          y !== s[p] && (s[p] = y, c = !0);
      }
    }
  } else {
    $d(e, t, a, s) && (c = !0);
    let u;
    for (const d in l)
      (!t || // for camelCase
      !Be(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Wn(d)) === d || !Be(t, u))) && (i ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (a[d] = Rl(
        i,
        l,
        d,
        void 0,
        e,
        !0
      )) : delete a[d]);
    if (s !== l)
      for (const d in s)
        (!t || !Be(t, d)) && (delete s[d], c = !0);
  }
  c && In(e.attrs, "set", "");
}
function $d(e, t, n, r) {
  const [a, s] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let i in t) {
      if (Da(i))
        continue;
      const c = t[i];
      let u;
      a && Be(a, u = Ft(i)) ? !s || !s.includes(u) ? n[u] = c : (l || (l = {}))[u] = c : _o(e.emitsOptions, i) || (!(i in r) || c !== r[i]) && (r[i] = c, o = !0);
    }
  if (s) {
    const i = /* @__PURE__ */ Le(n), c = l || Ve;
    for (let u = 0; u < s.length; u++) {
      const d = s[u];
      n[d] = Rl(
        a,
        i,
        d,
        c[d],
        e,
        !Be(c, d)
      );
    }
  }
  return o;
}
function Rl(e, t, n, r, a, s) {
  const o = e[n];
  if (o != null) {
    const l = Be(o, "default");
    if (l && r === void 0) {
      const i = o.default;
      if (o.type !== Function && !o.skipFactory && De(i)) {
        const { propsDefaults: c } = a;
        if (n in c)
          r = c[n];
        else {
          const u = os(a);
          r = c[n] = i.call(
            null,
            t
          ), u();
        }
      } else
        r = i;
      a.ce && a.ce._setProp(n, r);
    }
    o[
      0
      /* shouldCast */
    ] && (s && !l ? r = !1 : o[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === Wn(n)) && (r = !0));
  }
  return r;
}
const Ah = /* @__PURE__ */ new WeakMap();
function Id(e, t, n = !1) {
  const r = n ? Ah : t.propsCache, a = r.get(e);
  if (a)
    return a;
  const s = e.props, o = {}, l = [];
  let i = !1;
  if (!De(e)) {
    const u = (d) => {
      i = !0;
      const [p, y] = Id(d, t, !0);
      ct(o, p), y && l.push(...y);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!s && !i)
    return He(e) && r.set(e, Or), Or;
  if (Oe(s))
    for (let u = 0; u < s.length; u++) {
      const d = Ft(s[u]);
      ou(d) && (o[d] = Ve);
    }
  else if (s)
    for (const u in s) {
      const d = Ft(u);
      if (ou(d)) {
        const p = s[u], y = o[d] = Oe(p) || De(p) ? { type: p } : ct({}, p), w = y.type;
        let h = !1, k = !0;
        if (Oe(w))
          for (let D = 0; D < w.length; ++D) {
            const T = w[D], m = De(T) && T.name;
            if (m === "Boolean") {
              h = !0;
              break;
            } else m === "String" && (k = !1);
          }
        else
          h = De(w) && w.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = h, y[
          1
          /* shouldCastTrue */
        ] = k, (h || Be(y, "default")) && l.push(d);
      }
    }
  const c = [o, l];
  return He(e) && r.set(e, c), c;
}
function ou(e) {
  return e[0] !== "$" && !Da(e);
}
const si = (e) => e === "_" || e === "_ctx" || e === "$stable", oi = (e) => Oe(e) ? e.map(_n) : [_n(e)], Mh = (e, t, n) => {
  if (t._n)
    return t;
  const r = Ne((...a) => oi(t(...a)), n);
  return r._c = !1, r;
}, Fd = (e, t, n) => {
  const r = e._ctx;
  for (const a in e) {
    if (si(a)) continue;
    const s = e[a];
    if (De(s))
      t[a] = Mh(a, s, r);
    else if (s != null) {
      const o = oi(s);
      t[a] = () => o;
    }
  }
}, Ld = (e, t) => {
  const n = oi(t);
  e.slots.default = () => n;
}, Vd = (e, t, n) => {
  for (const r in t)
    (n || !si(r)) && (e[r] = t[r]);
}, Eh = (e, t, n) => {
  const r = e.slots = Cd();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Vd(r, t, n), n && Ic(r, "_", a, !0)) : Fd(t, r);
  } else t && Ld(e, t);
}, Dh = (e, t, n) => {
  const { vnode: r, slots: a } = e;
  let s = !0, o = Ve;
  if (r.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? s = !1 : Vd(a, t, n) : (s = !t.$stable, Fd(t, a)), o = t;
  } else t && (Ld(e, t), o = { default: 1 });
  if (s)
    for (const l in a)
      !si(l) && o[l] == null && delete a[l];
}, Ct = Fh;
function Rh(e) {
  return Ch(e);
}
function Ch(e, t) {
  const n = co();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: a,
    patchProp: s,
    createElement: o,
    createText: l,
    createComment: i,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: p,
    setScopeId: y = kn,
    insertStaticContent: w
  } = e, h = (g, f, S, j = null, N = null, C = null, re = void 0, P = null, q = !!f.dynamicChildren) => {
    if (g === f)
      return;
    g && !Sr(g, f) && (j = I(g), B(g, N, C, !0), g = null), f.patchFlag === -2 && (q = !1, f.dynamicChildren = null), f.dynamicChildren && g && g.dynamicChildren && g.dynamicChildren.hasOnce && (f.dynamicChildren === Or && (f.dynamicChildren = []), f.dynamicChildren.hasOnce = !0);
    const { type: z, ref: ue, shapeFlag: de } = f;
    switch (z) {
      case xo:
        k(g, f, S, j);
        break;
      case Mt:
        D(g, f, S, j);
        break;
      case Wo:
        g == null && T(f, S, j, re);
        break;
      case Te:
        M(
          g,
          f,
          S,
          j,
          N,
          C,
          re,
          P,
          q
        );
        break;
      default:
        de & 1 ? W(
          g,
          f,
          S,
          j,
          N,
          C,
          re,
          P,
          q
        ) : de & 6 ? X(
          g,
          f,
          S,
          j,
          N,
          C,
          re,
          P,
          q
        ) : (de & 64 || de & 128) && z.process(
          g,
          f,
          S,
          j,
          N,
          C,
          re,
          P,
          q,
          Pe
        );
    }
    ue != null && N ? $a(ue, g && g.ref, C, f || g, !f) : ue == null && g && g.ref != null && $a(g.ref, null, C, g, !0);
  }, k = (g, f, S, j) => {
    if (g == null)
      r(
        f.el = l(f.children),
        S,
        j
      );
    else {
      const N = f.el = g.el;
      f.children !== g.children && c(N, f.children);
    }
  }, D = (g, f, S, j) => {
    g == null ? r(
      f.el = i(f.children || ""),
      S,
      j
    ) : f.el = g.el;
  }, T = (g, f, S, j) => {
    [g.el, g.anchor] = w(
      g.children,
      f,
      S,
      j,
      g.el,
      g.anchor
    );
  }, m = ({ el: g, anchor: f }, S, j) => {
    let N;
    for (; g && g !== f; )
      N = p(g), r(g, S, j), g = N;
    r(f, S, j);
  }, b = ({ el: g, anchor: f }) => {
    let S;
    for (; g && g !== f; )
      S = p(g), a(g), g = S;
    a(f);
  }, W = (g, f, S, j, N, C, re, P, q) => {
    if (f.type === "svg" ? re = "svg" : f.type === "math" && (re = "mathml"), g == null)
      U(
        f,
        S,
        j,
        N,
        C,
        re,
        P,
        q
      );
    else {
      const z = g.el && g.el._isVueCE ? g.el : null;
      try {
        z && z._beginPatch(), L(
          g,
          f,
          N,
          C,
          re,
          P,
          q
        );
      } finally {
        z && z._endPatch();
      }
    }
  }, U = (g, f, S, j, N, C, re, P) => {
    let q, z;
    const { props: ue, shapeFlag: de, transition: ne, dirs: ce } = g;
    if (q = g.el = o(
      g.type,
      C,
      ue && ue.is,
      ue
    ), de & 8 ? u(q, g.children) : de & 16 && R(
      g.children,
      q,
      null,
      j,
      N,
      qo(g, C),
      re,
      P
    ), ce && yr(g, null, j, "created"), A(q, g, g.scopeId, re, j), ue) {
      for (const Ce in ue)
        Ce !== "value" && !Da(Ce) && s(q, Ce, null, ue[Ce], C, j);
      "value" in ue && s(q, "value", null, ue.value, C), (z = ue.onVnodeBeforeMount) && gn(z, j, g);
    }
    ce && yr(g, null, j, "beforeMount");
    const xe = Nh(N, ne);
    xe ? ne.beforeEnter(q) : ne && !ne.persisted && (q[Ih] = !0), r(q, f, S), ((z = ue && ue.onVnodeMounted) || xe || ce) && Ct(() => {
      try {
        z && gn(z, j, g), xe && ne.enter(q), ce && yr(g, null, j, "mounted");
      } finally {
      }
    }, N);
  }, A = (g, f, S, j, N) => {
    if (S && y(g, S), j)
      for (let C = 0; C < j.length; C++)
        y(g, j[C]);
    if (N) {
      let C = N.subTree;
      if (f === C || jd(C.type) && (C.ssContent === f || C.ssFallback === f)) {
        const re = N.vnode;
        A(
          g,
          re,
          re.scopeId,
          re.slotScopeIds,
          N.parent
        );
      }
    }
  }, R = (g, f, S, j, N, C, re, P, q = 0) => {
    for (let z = q; z < g.length; z++) {
      const ue = g[z] = P ? Nn(g[z]) : _n(g[z]);
      h(
        null,
        ue,
        f,
        S,
        j,
        N,
        C,
        re,
        P
      );
    }
  }, L = (g, f, S, j, N, C, re) => {
    const P = f.el = g.el;
    let { patchFlag: q, dynamicChildren: z, dirs: ue } = f;
    q |= g.patchFlag & 16;
    const de = g.props || Ve, ne = f.props || Ve;
    let ce;
    if (S && vr(S, !1), (ce = ne.onVnodeBeforeUpdate) && gn(ce, S, f, g), ue && yr(f, g, S, "beforeUpdate"), S && vr(S, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    z && (!g.dynamicChildren || g.dynamicChildren.length !== z.length) && (q = 0, re = !1, z = null), (de.innerHTML && ne.innerHTML == null || de.textContent && ne.textContent == null) && u(P, ""), z ? H(
      g.dynamicChildren,
      z,
      P,
      S,
      j,
      qo(f, N),
      C
    ) : re || J(
      g,
      f,
      P,
      null,
      S,
      j,
      qo(f, N),
      C,
      !1
    ), q > 0) {
      if (q & 16)
        $(P, de, ne, S, N);
      else if (q & 2 && de.class !== ne.class && s(P, "class", null, ne.class, N), q & 4 && s(P, "style", de.style, ne.style, N), q & 8) {
        const xe = f.dynamicProps;
        for (let Ce = 0; Ce < xe.length; Ce++) {
          const Ae = xe[Ce], qe = de[Ae], at = ne[Ae];
          (at !== qe || Ae === "value") && s(P, Ae, qe, at, N, S);
        }
      }
      q & 1 && g.children !== f.children && u(P, f.children);
    } else !re && z == null && $(P, de, ne, S, N);
    ((ce = ne.onVnodeUpdated) || ue) && Ct(() => {
      ce && gn(ce, S, f, g), ue && yr(f, g, S, "updated");
    }, j);
  }, H = (g, f, S, j, N, C, re) => {
    for (let P = 0; P < f.length; P++) {
      const q = g[P], z = f[P], ue = q.el || Fa(q), de = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ue && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (q.type === Te || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Sr(q, z) || // - In the case of a component, it could contain anything.
        q.shapeFlag & 198) ? d(ue) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      h(
        q,
        z,
        de,
        null,
        j,
        N,
        C,
        re,
        !0
      );
    }
  }, $ = (g, f, S, j, N) => {
    if (f !== S) {
      if (f !== Ve)
        for (const C in f)
          !Da(C) && !(C in S) && s(
            g,
            C,
            f[C],
            null,
            N,
            j
          );
      for (const C in S) {
        if (Da(C)) continue;
        const re = S[C], P = f[C];
        re !== P && C !== "value" && s(g, C, P, re, N, j);
      }
      "value" in S && s(g, "value", f.value, S.value, N);
    }
  }, M = (g, f, S, j, N, C, re, P, q) => {
    const z = f.el = g ? g.el : l(""), ue = f.anchor = g ? g.anchor : l("");
    let { patchFlag: de, dynamicChildren: ne, slotScopeIds: ce } = f;
    ce && (P = P ? P.concat(ce) : ce), g == null ? (r(z, S, j), r(ue, S, j), R(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      f.children || [],
      S,
      ue,
      N,
      C,
      re,
      P,
      q
    )) : de > 0 && de & 64 && ne && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    g.dynamicChildren && g.dynamicChildren.length === ne.length ? (H(
      g.dynamicChildren,
      ne,
      S,
      N,
      C,
      re,
      P
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (f.key != null || N && f === N.subTree) && li(
      g,
      f,
      !0
      /* shallow */
    )) : J(
      g,
      f,
      S,
      ue,
      N,
      C,
      re,
      P,
      q
    );
  }, X = (g, f, S, j, N, C, re, P, q) => {
    f.slotScopeIds = P, g == null ? f.shapeFlag & 512 ? N.ctx.activate(
      f,
      S,
      j,
      re,
      q
    ) : F(
      f,
      S,
      j,
      N,
      C,
      re,
      q
    ) : x(g, f, q);
  }, F = (g, f, S, j, N, C, re) => {
    const P = g.component = jh(
      g,
      j,
      N
    );
    if (go(g) && (P.ctx.renderer = Pe), Hh(P, !1, re), P.asyncDep) {
      if (N && N.registerDep(
        P,
        V,
        re,
        C
      ), !g.el) {
        const q = P.subTree = Ke(Mt);
        D(null, q, f, S), g.placeholder = q.el;
      }
    } else
      V(
        P,
        g,
        f,
        S,
        N,
        C,
        re
      );
  }, x = (g, f, S) => {
    const j = f.component = g.component;
    if (Sh(g, f, S))
      if (j.asyncDep && !j.asyncResolved) {
        f.el = g.el, f.placeholder = g.placeholder, v(j, f, S);
        return;
      } else
        j.next = f, j.update();
    else
      f.el = g.el, f.placeholder = g.placeholder, j.vnode = f;
  }, V = (g, f, S, j, N, C, re) => {
    const P = () => {
      if (g.isMounted) {
        let { next: de, bu: ne, u: ce, parent: xe, vnode: Ce } = g;
        {
          const qt = Bd(g);
          if (qt) {
            de && (de.el = Ce.el, v(g, de, re)), qt.asyncDep.then(() => {
              const Jt = () => {
                g.job.flags & 8 || (N && N.pendingBranch ? Ct(Jt, N) : z());
              };
              Jt.flags = 48, Ct(Jt, N);
            });
            return;
          }
        }
        let Ae = de, qe;
        vr(g, !1), de ? (de.el = Ce.el, v(g, de, re)) : de = Ce, ne && Os(ne), (qe = de.props && de.props.onVnodeBeforeUpdate) && gn(qe, xe, de, Ce), vr(g, !0);
        const at = au(g), it = g.subTree;
        g.subTree = at, h(
          it,
          at,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          d(
            it.el || Fa(it)
          ),
          // anchor may have changed if it's in a fragment
          I(it),
          g,
          N,
          C
        ), de.el = at.el, Ae === null && kh(g, at.el), ce && Ct(ce, N), (qe = de.props && de.props.onVnodeUpdated) && Ct(
          () => gn(qe, xe, de, Ce),
          N
        );
      } else {
        let de;
        const { el: ne, props: ce } = f, { bm: xe, m: Ce, parent: Ae, root: qe, type: at } = g, it = Zr(f);
        vr(g, !1), xe && Os(xe), !it && (de = ce && ce.onVnodeBeforeMount) && gn(de, Ae, f), vr(g, !0);
        {
          qe.ce && qe.ce._hasShadowRoot() && qe.ce._injectChildStyle(
            at,
            g.parent ? g.parent.type : void 0
          );
          const qt = g.subTree = au(g);
          h(
            null,
            qt,
            S,
            j,
            g,
            N,
            C
          ), f.el = qt.el;
        }
        if (Ce && Ct(Ce, N), !it && (de = ce && ce.onVnodeMounted)) {
          const qt = f;
          Ct(
            () => gn(de, Ae, qt),
            N
          );
        }
        (f.shapeFlag & 256 || Ae && Zr(Ae.vnode) && Ae.vnode.shapeFlag & 256) && g.a && Ct(g.a, N), g.isMounted = !0, f = S = j = null;
      }
    };
    g.scope.on();
    const q = g.effect = new Uc(P);
    g.scope.off();
    const z = g.update = q.run.bind(q), ue = g.job = q.runIfDirty.bind(q);
    ue.i = g, ue.id = g.uid, q.scheduler = () => yo(ue), vr(g, !0), z();
  }, v = (g, f, S) => {
    f.component = g;
    const j = g.vnode.props;
    g.vnode = f, g.next = null, Ph(g, f.props, j, S), Dh(g, f.children, S), mn(), ld(g), An();
  }, J = (g, f, S, j, N, C, re, P, q = !1) => {
    const z = g && g.children, ue = g ? g.shapeFlag : 0, de = f.children, { patchFlag: ne, shapeFlag: ce } = f;
    if (ne > 0) {
      if (ne & 128) {
        me(
          z,
          de,
          S,
          j,
          N,
          C,
          re,
          P,
          q
        );
        return;
      } else if (ne & 256) {
        le(
          z,
          de,
          S,
          j,
          N,
          C,
          re,
          P,
          q
        );
        return;
      }
    }
    ce & 8 ? (ue & 16 && fe(z, N, C), de !== z && u(S, de)) : ue & 16 ? ce & 16 ? me(
      z,
      de,
      S,
      j,
      N,
      C,
      re,
      P,
      q
    ) : fe(z, N, C, !0) : (ue & 8 && u(S, ""), ce & 16 && R(
      de,
      S,
      j,
      N,
      C,
      re,
      P,
      q
    ));
  }, le = (g, f, S, j, N, C, re, P, q) => {
    g = g || Or, f = f || Or;
    const z = g.length, ue = f.length, de = Math.min(z, ue);
    let ne;
    for (ne = 0; ne < de; ne++) {
      const ce = f[ne] = q ? Nn(f[ne]) : _n(f[ne]);
      h(
        g[ne],
        ce,
        S,
        null,
        N,
        C,
        re,
        P,
        q
      );
    }
    z > ue ? fe(
      g,
      N,
      C,
      !0,
      !1,
      de
    ) : R(
      f,
      S,
      j,
      N,
      C,
      re,
      P,
      q,
      de
    );
  }, me = (g, f, S, j, N, C, re, P, q) => {
    let z = 0;
    const ue = f.length;
    let de = g.length - 1, ne = ue - 1;
    for (; z <= de && z <= ne; ) {
      const ce = g[z], xe = f[z] = q ? Nn(f[z]) : _n(f[z]);
      if (Sr(ce, xe))
        h(
          ce,
          xe,
          S,
          null,
          N,
          C,
          re,
          P,
          q
        );
      else
        break;
      z++;
    }
    for (; z <= de && z <= ne; ) {
      const ce = g[de], xe = f[ne] = q ? Nn(f[ne]) : _n(f[ne]);
      if (Sr(ce, xe))
        h(
          ce,
          xe,
          S,
          null,
          N,
          C,
          re,
          P,
          q
        );
      else
        break;
      de--, ne--;
    }
    if (z > de) {
      if (z <= ne) {
        const ce = ne + 1, xe = ce < ue ? f[ce].el : j;
        for (; z <= ne; )
          h(
            null,
            f[z] = q ? Nn(f[z]) : _n(f[z]),
            S,
            xe,
            N,
            C,
            re,
            P,
            q
          ), z++;
      }
    } else if (z > ne)
      for (; z <= de; )
        B(g[z], N, C, !0), z++;
    else {
      const ce = z, xe = z, Ce = /* @__PURE__ */ new Map();
      for (z = xe; z <= ne; z++) {
        const kt = f[z] = q ? Nn(f[z]) : _n(f[z]);
        kt.key != null && Ce.set(kt.key, z);
      }
      let Ae, qe = 0;
      const at = ne - xe + 1;
      let it = !1, qt = 0;
      const Jt = new Array(at);
      for (z = 0; z < at; z++) Jt[z] = 0;
      for (z = ce; z <= de; z++) {
        const kt = g[z];
        if (qe >= at) {
          B(kt, N, C, !0);
          continue;
        }
        let Wt;
        if (kt.key != null)
          Wt = Ce.get(kt.key);
        else
          for (Ae = xe; Ae <= ne; Ae++)
            if (Jt[Ae - xe] === 0 && Sr(kt, f[Ae])) {
              Wt = Ae;
              break;
            }
        Wt === void 0 ? B(kt, N, C, !0) : (Jt[Wt - xe] = z + 1, Wt >= qt ? qt = Wt : it = !0, h(
          kt,
          f[Wt],
          S,
          null,
          N,
          C,
          re,
          P,
          q
        ), qe++);
      }
      const Ur = it ? $h(Jt) : Or;
      for (Ae = Ur.length - 1, z = at - 1; z >= 0; z--) {
        const kt = xe + z, Wt = f[kt], Yr = f[kt + 1], K = kt + 1 < ue ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Yr.el || Fa(Yr)
        ) : j;
        Jt[z] === 0 ? h(
          null,
          Wt,
          S,
          K,
          N,
          C,
          re,
          P,
          q
        ) : it && (Ae < 0 || z !== Ur[Ae] ? _e(Wt, S, K, 2) : Ae--);
      }
    }
  }, _e = (g, f, S, j, N = null) => {
    const { el: C, type: re, transition: P, children: q, shapeFlag: z } = g;
    if (z & 6) {
      _e(g.component.subTree, f, S, j);
      return;
    }
    if (z & 128) {
      g.suspense.move(f, S, j);
      return;
    }
    if (z & 64) {
      re.move(g, f, S, Pe);
      return;
    }
    if (re === Te) {
      r(C, f, S);
      for (let de = 0; de < q.length; de++)
        _e(q[de], f, S, j);
      r(g.anchor, f, S);
      return;
    }
    if (re === Wo) {
      m(g, f, S);
      return;
    }
    if (j !== 2 && z & 1 && P)
      if (j === 0)
        P.persisted && !C[an] ? r(C, f, S) : (P.beforeEnter(C), r(C, f, S), Ct(() => P.enter(C), N));
      else {
        const { leave: de, delayLeave: ne, afterLeave: ce } = P, xe = () => {
          g.ctx.isUnmounted ? a(C) : r(C, f, S);
        }, Ce = () => {
          const Ae = C._isLeaving || !!C[an];
          C._isLeaving && C[an](
            !0
            /* cancelled */
          ), P.persisted && !Ae ? xe() : de(C, () => {
            xe(), ce && ce();
          });
        };
        ne ? ne(C, xe, Ce) : Ce();
      }
    else
      r(C, f, S);
  }, B = (g, f, S, j = !1, N = !1) => {
    const {
      type: C,
      props: re,
      ref: P,
      children: q,
      dynamicChildren: z,
      shapeFlag: ue,
      patchFlag: de,
      dirs: ne,
      cacheIndex: ce,
      memo: xe
    } = g;
    if ((de === -2 || z && z.hasOnce) && (N = !1), P != null && (mn(), $a(P, null, S, g, !0), An()), ce != null && (!g.ctx || g.ctx === f) && (f.renderCache[ce] = void 0), ue & 256 && f.ctx.deactivate(g))
      return;
    const Ce = ue & 1 && ne, Ae = !Zr(g);
    let qe;
    if (Ae && (qe = re && re.onVnodeBeforeUnmount) && gn(qe, f, g), ue & 6)
      Q(g.component, S, j);
    else {
      if (ue & 128) {
        g.suspense.unmount(S, j);
        return;
      }
      Ce && yr(g, null, f, "beforeUnmount"), ue & 64 ? g.type.remove(
        g,
        f,
        S,
        Pe,
        j
      ) : z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (C !== Te || de > 0 && de & 64) ? fe(
        z,
        f,
        S,
        !1,
        !0
      ) : (C === Te && de & 384 || !N && ue & 16) && fe(q, f, S), j && te(g);
    }
    const at = xe != null && ce == null;
    (Ae && (qe = re && re.onVnodeUnmounted) || Ce || at) && Ct(() => {
      qe && gn(qe, f, g), Ce && yr(g, null, f, "unmounted"), at && (g.el = null);
    }, S);
  }, te = (g) => {
    const { type: f, el: S, anchor: j, transition: N } = g, C = f === Te;
    if (C && !N) {
      _(S, j);
      return;
    }
    if (f === Wo) {
      b(g), N && !N.persisted && N.afterLeave && N.afterLeave();
      return;
    }
    const re = C ? Wa(g) : g, P = () => {
      C ? d(S) && _(S, j) : a(S), N && !N.persisted && N.afterLeave && N.afterLeave();
    };
    if (re && re.shapeFlag & 1 && N && !N.persisted) {
      const { leave: q, delayLeave: z } = N, ue = re.el, de = () => q(ue, P);
      z ? z(ue, P, de) : de();
    } else
      P();
  }, _ = (g, f) => {
    let S;
    for (; g !== f; )
      S = p(g), a(g), g = S;
    a(f);
  }, Q = (g, f, S) => {
    const { bum: j, scope: N, job: C, subTree: re, um: P, m: q, a: z } = g;
    lu(q), lu(z), j && Os(j), N.stop(), C ? (C.flags |= 8, B(re, g, f, S)) : re && (re.transition = g.vnode.transition, B(re, g, f, S)), P && Ct(P, f);
    const ue = () => {
      g.isUnmounted = !0;
    };
    ue.flags = 16, Ct(ue, f);
  }, fe = (g, f, S, j = !1, N = !1, C = 0) => {
    for (let re = C; re < g.length; re++)
      B(g[re], f, S, j, N);
  }, I = (g) => {
    if (g.shapeFlag & 6)
      return I(g.component.subTree);
    if (g.shapeFlag & 128)
      return g.suspense.next();
    const f = p(g.anchor || g.el), S = f && f[fd];
    return S ? p(S) : f;
  }, ve = (g, f, S) => {
    const j = g && f._vnode ? void 0 : g && g.component ? g.component.uid : Bh();
    Hm(() => {
      g == null ? f._vnode && B(f._vnode, null, null, !0) : h(
        f._vnode || null,
        g,
        f,
        null,
        null,
        null,
        S
      ), f._vnode = g;
    }, j);
  }, Pe = {
    p: h,
    um: B,
    m: _e,
    r: te,
    mt: F,
    mc: R,
    pc: J,
    pbc: H,
    n: I,
    o: e
  };
  return {
    render: ve,
    hydrate: void 0,
    createApp: bh(ve)
  };
}
function qo({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function vr({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Nh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function li(e, t, n = !1) {
  const r = e.children, a = t.children;
  if (Oe(r) && Oe(a))
    for (let s = 0; s < r.length; s++) {
      const o = r[s];
      let l = a[s];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = a[s] = Nn(a[s]), l.el = o.el), !n && l.patchFlag !== -2 && li(o, l)), l.type === xo && (l.patchFlag === -1 && (l = a[s] = Nn(l)), l.el = o.el), l.type === Mt && !l.el && (l.el = o.el);
    }
}
function $h(e) {
  const t = e.slice(), n = [0];
  let r, a, s, o, l;
  const i = e.length;
  for (r = 0; r < i; r++) {
    const c = e[r];
    if (c !== 0) {
      if (a = n[n.length - 1], e[a] < c) {
        t[r] = a, n.push(r);
        continue;
      }
      for (s = 0, o = n.length - 1; s < o; )
        l = s + o >> 1, e[n[l]] < c ? s = l + 1 : o = l;
      c < e[n[s]] && (s > 0 && (t[r] = n[s - 1]), n[s] = r);
    }
  }
  for (s = n.length, o = n[s - 1]; s-- > 0; )
    n[s] = o, o = t[o];
  return n;
}
function Bd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Bd(t);
}
function lu(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Fa(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Fa(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Fa(n.activeBranch) : null;
}
const jd = (e) => e.__isSuspense, Ih = /* @__PURE__ */ Symbol("_deferredEnter");
function Fh(e, t) {
  t && t.pendingBranch ? Oe(e) ? t.effects.push(...e) : t.effects.push(e) : jm(e);
}
const Te = /* @__PURE__ */ Symbol.for("v-fgt"), xo = /* @__PURE__ */ Symbol.for("v-txt"), Mt = /* @__PURE__ */ Symbol.for("v-cmt"), Wo = /* @__PURE__ */ Symbol.for("v-stc"), Bn = [];
let Gt = null;
function Y(e = !1) {
  Bn.push(Gt = e ? null : []);
}
function ii() {
  Bn.pop(), Gt = Bn[Bn.length - 1] || null;
}
let Ka = 1;
function Ys(e, t = !1) {
  Ka += e, e < 0 && Gt && t && (Gt.hasOnce = !0);
}
function Hd(e) {
  return e.dynamicChildren = Ka > 0 ? Gt || Or : null, ii(), Ka > 0 && Gt && Gt.push(e), e;
}
function Z(e, t, n, r, a, s) {
  return Hd(
    Se(
      e,
      t,
      n,
      r,
      a,
      s,
      !0
    )
  );
}
function Ee(e, t, n, r, a) {
  return Hd(
    Ke(
      e,
      t,
      n,
      r,
      a,
      !0
    )
  );
}
function ea(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Sr(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ud = ({ key: e }) => e ?? null, Ps = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ge(e) || /* @__PURE__ */ nt(e) || De(e) ? { i: At, r: e, k: t, f: !!n } : e : null);
function Se(e, t = null, n = null, r = 0, a = null, s = e === Te ? 0 : 1, o = !1, l = !1) {
  const i = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ud(t),
    ref: t && Ps(t),
    scopeId: cd,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: s,
    patchFlag: r,
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: At
  };
  return l ? (qs(i, n), s & 128 && e.normalize(i)) : n && (i.shapeFlag |= Ge(n) ? 8 : 16), Ka > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Gt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (i.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  i.patchFlag !== 32 && Gt.push(i), i;
}
const Ke = Lh;
function Lh(e, t = null, n = null, r = 0, a = null, s = !1) {
  if ((!e || e === xd) && (e = Mt), ea(e)) {
    const l = cr(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && qs(l, n), Ka > 0 && !s && Gt && (l.shapeFlag & 6 ? Gt[Gt.indexOf(e)] = l : Gt.push(l)), l.patchFlag = -2, l;
  }
  if (Wh(e) && (e = e.__vccOpts), t) {
    t = Ut(t);
    let { class: l, style: i } = t;
    l && !Ge(l) && (t.class = Re(l)), He(i) && (/* @__PURE__ */ mo(i) && !Oe(i) && (i = ct({}, i)), t.style = Pt(i));
  }
  const o = Ge(e) ? 1 : jd(e) ? 128 : vo(e) ? 64 : He(e) ? 4 : De(e) ? 2 : 0;
  return Se(
    e,
    t,
    n,
    r,
    a,
    o,
    s,
    !0
  );
}
function Ut(e) {
  return e ? /* @__PURE__ */ mo(e) ? ct({}, e) : Nd(e) ? ct({}, e[zd] || e) : e : null;
}
function cr(e, t, n = !1, r = !1) {
  const { props: a, ref: s, patchFlag: o, children: l, transition: i } = e, c = t ? bt(a || {}, t) : a, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Ud(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? Oe(s) ? s.concat(Ps(t)) : [s, Ps(t)] : Ps(t)
    ) : s,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Te ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: i,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && cr(e.ssContent),
    ssFallback: e.ssFallback && cr(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return i && r && Dr(
    u,
    i.clone(u)
  ), u;
}
function hn(e = " ", t = 0) {
  return Ke(xo, null, e, t);
}
function ae(e = "", t = !1) {
  return t ? (Y(), Ee(Mt, null, e)) : Ke(Mt, null, e);
}
function _n(e) {
  return e == null || typeof e == "boolean" ? Ke(Mt) : Oe(e) ? Ke(
    Te,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ea(e) ? Nn(e) : Ke(xo, null, String(e));
}
function Nn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : cr(e);
}
function qs(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (Oe(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), qs(e, a()), a._c && (a._d = !0));
      return;
    } else {
      n = 32;
      const a = t._;
      !a && !Nd(t) ? t._ctx = At : a === 3 && At && (At.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (De(t)) {
    if (r & 65) {
      qs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: At }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [hn(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function bt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const a in r)
      if (a === "class")
        t.class !== r.class && (t.class = Re([t.class, r.class]));
      else if (a === "style")
        t.style = Pt([t.style, r.style]);
      else if (so(a)) {
        const s = t[a], o = r[a];
        o && s !== o && !(Oe(s) && s.includes(o)) ? t[a] = s ? [].concat(s, o) : o : o == null && s == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !oo(a) && (t[a] = o);
      } else a !== "" && (t[a] = r[a]);
  }
  return t;
}
function gn(e, t, n, r = null) {
  on(e, t, 7, [
    n,
    r
  ]);
}
const Vh = /* @__PURE__ */ Pd();
let Yd = 0;
function Bh() {
  return Yd;
}
function jh(e, t, n) {
  const r = e.type, a = (t ? t.appContext : e.appContext) || Vh, s = {
    uid: Yd++,
    vnode: e,
    type: r,
    parent: t,
    appContext: a,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Bc(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(a.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Id(r, a),
    emitsOptions: Md(r, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ve,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: Ve,
    data: Ve,
    props: Ve,
    attrs: Ve,
    slots: Ve,
    refs: Ve,
    setupState: Ve,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = wh.bind(null, s), e.ce && e.ce(s), s;
}
let It = null;
const ss = () => It || At;
let Ws, Xa;
{
  const e = co(), t = (n, r) => {
    let a;
    return (a = e[n]) || (a = e[n] = []), a.push(r), (s) => {
      a.length > 1 ? a.forEach((o) => o(s)) : a[0](s);
    };
  };
  Ws = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => It = n
  ), Xa = t(
    "__VUE_SSR_SETTERS__",
    (n) => Ja = n
  );
}
const os = (e) => {
  const t = It;
  return Ws(e), e.scope.on(), () => {
    e.scope.off(), Ws(t);
  };
}, iu = () => {
  It && It.scope.off(), Ws(null);
};
function qd(e) {
  return e.vnode.shapeFlag & 4;
}
let Ja = !1;
function Hh(e, t = !1, n = !1) {
  t && Xa(t);
  const { props: r, children: a } = e.vnode, s = qd(e);
  Oh(e, r, s, t), Eh(e, a, n || t);
  const o = s ? Uh(e, t) : void 0;
  return t && Xa(!1), o;
}
function Uh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, dh);
  const { setup: r } = n;
  if (r) {
    mn();
    const a = e.setupContext = r.length > 1 ? Kd(e) : null, s = os(e), o = rs(
      r,
      e,
      0,
      [
        e.props,
        a
      ]
    ), l = Cc(o);
    if (An(), s(), (l || e.sp) && !Zr(e) && gd(e), l) {
      if (o.then(iu, iu), t)
        return o.then((i) => {
          Xa(!0);
          try {
            uu(e, i, t);
          } finally {
            Xa(!1);
          }
        }).catch((i) => {
          ho(i, e, 0, void 0, !0), e.ssrRender = (c, u) => u("<!---->");
        });
      e.asyncDep = o;
    } else
      uu(e, o);
  } else
    Wd(e);
}
function uu(e, t, n) {
  De(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : He(t) && (e.setupState = rd(t)), Wd(e);
}
function Wd(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || kn);
  {
    const a = os(e);
    mn();
    try {
      ph(e);
    } finally {
      An(), a();
    }
  }
}
const zd = /* @__PURE__ */ Symbol(), Yh = {
  get(e, t) {
    return $t(e, "get", ""), t === zd ? e : e[t];
  }
};
function Kd(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Yh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function To(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(rd(ri(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Ia)
        return Ia[n](e);
    },
    has(t, n) {
      return n in t || n in Ia;
    }
  })) : e.proxy;
}
function qh(e, t = !0) {
  return De(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Wh(e) {
  return De(e) && "__vccOpts" in e;
}
const oe = (e, t) => /* @__PURE__ */ Im(e, t, Ja);
function Xd(e, t, n) {
  try {
    Ys(-1);
    const r = arguments.length;
    return r === 2 ? He(t) && !Oe(t) ? ea(t) ? Ke(e, null, [t]) : Ke(e, t) : Ke(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && ea(n) && (n = [n]), Ke(e, t, n));
  } finally {
    Ys(1);
  }
}
const zh = "3.5.45";
/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Cl;
const cu = typeof window < "u" && window.trustedTypes;
if (cu)
  try {
    Cl = /* @__PURE__ */ cu.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Jd = Cl ? (e) => Cl.createHTML(e) : (e) => e, Kh = "http://www.w3.org/2000/svg", Xh = "http://www.w3.org/1998/Math/MathML", Rn = typeof document < "u" ? document : null, du = Rn && /* @__PURE__ */ Rn.createElement("template"), Jh = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const a = t === "svg" ? Rn.createElementNS(Kh, e) : t === "mathml" ? Rn.createElementNS(Xh, e) : n ? Rn.createElement(e, { is: n }) : Rn.createElement(e);
    return e === "select" && r && r.multiple != null && a.setAttribute("multiple", r.multiple), a;
  },
  createText: (e) => Rn.createTextNode(e),
  createComment: (e) => Rn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Rn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, a, s) {
    const o = n ? n.previousSibling : t.lastChild;
    if (a && (a === s || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), n), !(a === s || !(a = a.nextSibling)); )
        ;
    else {
      du.innerHTML = Jd(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const l = du.content;
      if (r === "svg" || r === "mathml") {
        const i = l.firstChild;
        for (; i.firstChild; )
          l.appendChild(i.firstChild);
        l.removeChild(i);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Jn = "transition", ga = "animation", Ga = /* @__PURE__ */ Symbol("_vtc"), Gd = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Gh = /* @__PURE__ */ ct(
  {},
  md,
  Gd
), Qh = (e) => (e.displayName = "Transition", e.props = Gh, e), da = /* @__PURE__ */ Qh(
  (e, { slots: t }) => Xd(eh, Zh(e), t)
), gr = (e, t = []) => {
  Oe(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, fu = (e) => e ? Oe(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Zh(e) {
  const t = {};
  for (const M in e)
    M in Gd || (t[M] = e[M]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: r,
    duration: a,
    enterFromClass: s = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: l = `${n}-enter-to`,
    appearFromClass: i = s,
    appearActiveClass: c = o,
    appearToClass: u = l,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: y = `${n}-leave-to`
  } = e, w = ey(a), h = w && w[0], k = w && w[1], {
    onBeforeEnter: D,
    onEnter: T,
    onEnterCancelled: m,
    onLeave: b,
    onLeaveCancelled: W,
    onBeforeAppear: U = D,
    onAppear: A = T,
    onAppearCancelled: R = m
  } = t, L = (M, X, F, x) => {
    M._enterCancelled = x, br(M, X ? u : l), br(M, X ? c : o), F && F();
  }, H = (M, X) => {
    M._isLeaving = !1, br(M, d), br(M, y), br(M, p), X && X();
  }, $ = (M) => (X, F) => {
    const x = M ? A : T, V = () => L(X, M, F);
    gr(x, [X, V]), pu(() => {
      br(X, M ? i : s), Dn(X, M ? u : l), fu(x) || mu(X, r, h, V);
    });
  };
  return ct(t, {
    onBeforeEnter(M) {
      gr(D, [M]), Dn(M, s), Dn(M, o);
    },
    onBeforeAppear(M) {
      gr(U, [M]), Dn(M, i), Dn(M, c);
    },
    onEnter: $(!1),
    onAppear: $(!0),
    onLeave(M, X) {
      M._isLeaving = !0;
      const F = () => H(M, X);
      Dn(M, d), M._enterCancelled ? (Dn(M, p), vu(M)) : (vu(M), Dn(M, p)), pu(() => {
        M._isLeaving && (br(M, d), Dn(M, y), fu(b) || mu(M, r, k, F));
      }), gr(b, [M, F]);
    },
    onEnterCancelled(M) {
      L(M, !1, void 0, !0), gr(m, [M]);
    },
    onAppearCancelled(M) {
      L(M, !0, void 0, !0), gr(R, [M]);
    },
    onLeaveCancelled(M) {
      H(M), gr(W, [M]);
    }
  });
}
function ey(e) {
  if (e == null)
    return null;
  if (He(e))
    return [zo(e.enter), zo(e.leave)];
  {
    const t = zo(e);
    return [t, t];
  }
}
function zo(e) {
  return Qp(e);
}
function Dn(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Ga] || (e[Ga] = /* @__PURE__ */ new Set())).add(t);
}
function br(e, t) {
  t.split(/\s+/).forEach((r) => r && e.classList.remove(r));
  const n = e[Ga];
  n && (n.delete(t), n.size || (e[Ga] = void 0));
}
function pu(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let ty = 0;
function mu(e, t, n, r) {
  const a = e._endId = ++ty, s = () => {
    a === e._endId && r();
  };
  if (n != null)
    return setTimeout(s, n);
  const { type: o, timeout: l, propCount: i } = ny(e, t);
  if (!o)
    return r();
  const c = o + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, p), s();
  }, p = (y) => {
    y.target === e && ++u >= i && d();
  };
  setTimeout(() => {
    u < i && d();
  }, l + 1), e.addEventListener(c, p);
}
function ny(e, t) {
  const n = window.getComputedStyle(e), r = (w) => (n[w] || "").split(", "), a = r(`${Jn}Delay`), s = r(`${Jn}Duration`), o = hu(a, s), l = r(`${ga}Delay`), i = r(`${ga}Duration`), c = hu(l, i);
  let u = null, d = 0, p = 0;
  t === Jn ? o > 0 && (u = Jn, d = o, p = s.length) : t === ga ? c > 0 && (u = ga, d = c, p = i.length) : (d = Math.max(o, c), u = d > 0 ? o > c ? Jn : ga : null, p = u ? u === Jn ? s.length : i.length : 0);
  const y = u === Jn && /\b(?:transform|all)(?:,|$)/.test(
    r(`${Jn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: p,
    hasTransform: y
  };
}
function hu(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, r) => yu(n) + yu(e[r])));
}
function yu(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function vu(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function ry(e, t, n) {
  const r = e[Ga];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const zs = /* @__PURE__ */ Symbol("_vod"), Qd = /* @__PURE__ */ Symbol("_vsh"), As = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[zs] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ba(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), ba(e, !0), r.enter(e)) : r.leave(e, () => {
      ba(e, !1);
    }) : ba(e, t));
  },
  beforeUnmount(e, { value: t }) {
    ba(e, t);
  }
};
function ba(e, t) {
  e.style.display = t ? e[zs] : "none", e[Qd] = !t;
}
const ay = /* @__PURE__ */ Symbol(""), sy = /(?:^|;)\s*display\s*:/;
function oy(e, t, n) {
  const r = e.style, a = Ge(n);
  let s = !1;
  if (n && !a) {
    if (t)
      if (Ge(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && Ea(r, l, "");
        }
      else
        for (const o in t)
          n[o] == null && Ea(r, o, "");
    for (const o in n) {
      o === "display" && (s = !0);
      const l = n[o];
      l != null ? iy(
        e,
        o,
        !Ge(t) && t ? t[o] : void 0,
        l
      ) || Ea(r, o, l) : Ea(r, o, "");
    }
  } else if (a) {
    if (t !== n) {
      const o = r[ay];
      o && (n += ";" + o), r.cssText = n, s = sy.test(n);
    }
  } else t && e.removeAttribute("style");
  zs in e && ((!a || t !== n) && (e[zs] = s ? r.display : ""), e[Qd] && (r.display = "none"));
}
const bs = /\s*!important$/;
function Ea(e, t, n) {
  if (Oe(n))
    n.forEach((r) => Ea(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    bs.test(n) ? e.setProperty(t, n.replace(bs, ""), "important") : e.setProperty(t, n);
  else {
    const r = ly(e, t);
    bs.test(n) ? e.setProperty(
      Wn(r),
      n.replace(bs, ""),
      "important"
    ) : e[r] = n;
  }
}
const gu = ["Webkit", "Moz", "ms"], Ko = {};
function ly(e, t) {
  const n = Ko[t];
  if (n)
    return n;
  let r = Ft(t);
  if (r !== "filter" && r in e)
    return Ko[t] = r;
  r = uo(r);
  for (let a = 0; a < gu.length; a++) {
    const s = gu[a] + r;
    if (s in e)
      return Ko[t] = s;
  }
  return t;
}
function iy(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ge(r) && n === r;
}
const bu = "http://www.w3.org/1999/xlink";
function wu(e, t, n, r, a, s = am(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(bu, t.slice(6, t.length)) : e.setAttributeNS(bu, t, n) : n == null || s && !Fc(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : tn(n) ? String(n) : n
  );
}
function _u(e, t, n, r, a) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Jd(n) : n);
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const l = s === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== i || !("_value" in e)) && (e.value = i), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Fc(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(a || t);
}
function kr(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function uy(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const xu = /* @__PURE__ */ Symbol("_vei");
function cy(e, t, n, r, a = null) {
  const s = e[xu] || (e[xu] = {}), o = s[t];
  if (r && o)
    o.value = r;
  else {
    const [l, i] = py(t);
    if (r) {
      const c = s[t] = yy(
        r,
        a
      );
      kr(e, l, c, i);
    } else o && (uy(e, l, o, i), s[t] = void 0);
  }
}
const dy = /(Once|Passive|Capture)$/, fy = /^on:?(?:Once|Passive|Capture)$/;
function py(e) {
  let t, n;
  for (; (n = e.match(dy)) && !fy.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Wn(e.slice(2)), t];
}
let Xo = 0;
const my = /* @__PURE__ */ Promise.resolve(), hy = () => Xo || (my.then(() => Xo = 0), Xo = Date.now());
function yy(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const a = n.value;
    if (Oe(a)) {
      const s = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        s.call(r), r._stopped = !0;
      };
      const o = a.slice(), l = [r];
      for (let i = 0; i < o.length && !r._stopped; i++) {
        const c = o[i];
        c && on(
          c,
          t,
          5,
          l
        );
      }
    } else
      on(
        a,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = hy(), n;
}
const Tu = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, vy = (e, t, n, r, a, s) => {
  const o = a === "svg";
  t === "class" ? ry(e, r, o) : t === "style" ? oy(e, n, r) : so(t) ? oo(t) || cy(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : gy(e, t, r, o)) ? (_u(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && wu(e, t, r, o, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (by(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ge(r))) ? _u(e, Ft(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), wu(e, t, r, o));
};
function gy(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Tu(t) && De(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Tu(t) && Ge(n) ? !1 : t in e;
}
function by(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = Ft(t);
  return Array.isArray(n) ? n.some((a) => Ft(a) === r) : Object.keys(n).some((a) => Ft(a) === r);
}
const Ks = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Oe(t) ? (n) => Os(t, n) : t;
};
function wy(e) {
  e.target.composing = !0;
}
function Su(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Pr = /* @__PURE__ */ Symbol("_assign"), ws = /* @__PURE__ */ Symbol("_initialValue");
function Jo(e, t, n) {
  return t && (e = e.trim()), n && (e = ns(e)), e;
}
const Nl = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, a) {
    e.parentNode && (e.type === "text" ? e[ws] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ws] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Pr] = Ks(a);
    const s = r || a.props && a.props.type === "number";
    kr(e, t ? "change" : "input", (o) => {
      o.target.composing || e[Pr](Jo(e.value, n, s));
    }), (n || s) && kr(e, "change", () => {
      e.value = Jo(e.value, n, s);
    }), t || (kr(e, "compositionstart", wy), kr(e, "compositionend", Su), kr(e, "change", Su));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
    const a = t ?? "", s = e[ws];
    delete e[ws], s !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== s ? e[Pr](Jo(e.value, n, r)) : e.value = a;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: a, number: s } }, o) {
    if (e[Pr] = Ks(o), e.composing) return;
    const l = (s || e.type === "number") && !/^0\d/.test(e.value) ? ns(e.value) : e.value, i = t ?? "";
    if (l === i)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (r && t === n || a && e.value.trim() === i) || (e.value = i);
  }
}, Zd = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, r) {
    e._modelValue = t, kr(e, "change", () => {
      const a = Array.prototype.filter.call(e.options, (i) => i.selected).map(
        (i) => n ? ns(Xs(i)) : Xs(i)
      ), s = e.multiple, o = s ? Ir(e._modelValue) ? new Set(a) : a : a[0], l = e._pendingValue = [
        s,
        s ? Oe(o) ? a.slice() : a : o
      ];
      try {
        e[Pr](o);
      } finally {
        Et(() => {
          e._pendingValue === l && (e._pendingValue = void 0);
        });
      }
    }), e[Pr] = Ks(r);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    ku(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Pr] = Ks(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const r = e._pendingValue;
    e._pendingValue = void 0, (!r || r[0] !== e.multiple || !_y(t, r[1], r[0])) && ku(e, t, n);
  }
};
function _y(e, t, n) {
  if (!n || Oe(e)) return ir(e, t);
  if (Ir(e)) {
    if (e.size !== t.length) return !1;
    for (const r of t)
      if (!e.has(r)) return !1;
    return !0;
  }
  return !1;
}
function ku(e, t, n = !1) {
  const r = e.multiple, a = Oe(t);
  if (!(r && !a && !Ir(t))) {
    for (let s = 0, o = e.options.length; s < o; s++) {
      const l = e.options[s], i = Xs(l);
      if (r)
        if (a) {
          const c = typeof i;
          c === "string" || c === "number" ? l.selected = t.some((u) => String(u) === String(i)) : l.selected = lm(t, i) > -1;
        } else
          l.selected = t.has(i) || n && typeof i == "string" && t.has(ns(i));
      else if (ir(Xs(l), t)) {
        e.selectedIndex !== s && (e.selectedIndex = s);
        return;
      }
    }
    !r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Xs(e) {
  return "_value" in e ? e._value : e.value;
}
const xy = ["ctrl", "shift", "alt", "meta"], Ty = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => xy.some((n) => e[`${n}Key`] && !t.includes(n))
}, ta = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = (a, ...s) => {
    for (let o = 0; o < t.length; o++) {
      const l = Ty[t[o]];
      if (l && l(a, t)) return;
    }
    return e(a, ...s);
  });
}, Sy = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, ef = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = (a) => {
    if (!("key" in a))
      return;
    const s = Wn(a.key);
    if (t.some(
      (o) => o === s || Sy[o] === s
    ))
      return e(a);
  });
}, ky = /* @__PURE__ */ ct({ patchProp: vy }, Jh);
let Ou;
function tf() {
  return Ou || (Ou = Rh(ky));
}
const Pu = (...e) => {
  tf().render(...e);
}, Oy = (...e) => {
  const t = tf().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const a = Ay(r);
    if (!a) return;
    const s = t._component;
    !De(s) && !s.render && !s.template && (s.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const o = n(a, !1, Py(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), o;
  }, t;
};
function Py(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ay(e) {
  return Ge(e) ? document.querySelector(e) : e;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let nf;
const So = (e) => nf = e, rf = (
  /* istanbul ignore next */
  Symbol()
);
function $l(e) {
  return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var La;
(function(e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(La || (La = {}));
function My() {
  const e = jc(!0), t = e.run(() => /* @__PURE__ */ se({}));
  let n = [], r = [];
  const a = ri({
    install(s) {
      So(a), a._a = s, s.provide(rf, a), s.config.globalProperties.$pinia = a, r.forEach((o) => n.push(o)), r = [];
    },
    use(s) {
      return this._a ? n.push(s) : r.push(s), this;
    },
    _p: n,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: e,
    _s: /* @__PURE__ */ new Map(),
    state: t
  });
  return a;
}
const af = () => {
};
function Au(e, t, n, r = af) {
  e.push(t);
  const a = () => {
    const s = e.indexOf(t);
    s > -1 && (e.splice(s, 1), r());
  };
  return !n && Jl() && Hc(a), a;
}
function Wr(e, ...t) {
  e.slice().forEach((n) => {
    n(...t);
  });
}
const Ey = (e) => e(), Mu = Symbol(), Go = Symbol();
function Il(e, t) {
  e instanceof Map && t instanceof Map ? t.forEach((n, r) => e.set(r, n)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (const n in t) {
    if (!t.hasOwnProperty(n))
      continue;
    const r = t[n], a = e[n];
    $l(a) && $l(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ nt(r) && !/* @__PURE__ */ On(r) ? e[n] = Il(a, r) : e[n] = r;
  }
  return e;
}
const Dy = (
  /* istanbul ignore next */
  Symbol()
);
function Ry(e) {
  return !$l(e) || !e.hasOwnProperty(Dy);
}
const { assign: er } = Object;
function Cy(e) {
  return !!(/* @__PURE__ */ nt(e) && e.effect);
}
function Ny(e, t, n, r) {
  const { state: a, actions: s, getters: o } = t, l = n.state.value[e];
  let i;
  function c() {
    l || (n.state.value[e] = a ? a() : {});
    const u = /* @__PURE__ */ Rm(n.state.value[e]);
    return er(u, s, Object.keys(o || {}).reduce((d, p) => (d[p] = ri(oe(() => {
      So(n);
      const y = n._s.get(e);
      return o[p].call(y, y);
    })), d), {}));
  }
  return i = sf(e, c, t, n, r, !0), i;
}
function sf(e, t, n = {}, r, a, s) {
  let o;
  const l = er({ actions: {} }, n), i = { deep: !0 };
  let c, u, d = [], p = [], y;
  const w = r.state.value[e];
  !s && !w && (r.state.value[e] = {});
  let h;
  function k(R) {
    let L;
    c = u = !1, typeof R == "function" ? (R(r.state.value[e]), L = {
      type: La.patchFunction,
      storeId: e,
      events: y
    }) : (Il(r.state.value[e], R), L = {
      type: La.patchObject,
      payload: R,
      storeId: e,
      events: y
    });
    const H = h = Symbol();
    Et().then(() => {
      h === H && (c = !0);
    }), u = !0, Wr(d, L, r.state.value[e]);
  }
  const D = s ? function() {
    const { state: L } = n, H = L ? L() : {};
    this.$patch(($) => {
      er($, H);
    });
  } : (
    /* istanbul ignore next */
    af
  );
  function T() {
    o.stop(), d = [], p = [], r._s.delete(e);
  }
  const m = (R, L = "") => {
    if (Mu in R)
      return R[Go] = L, R;
    const H = function() {
      So(r);
      const $ = Array.from(arguments), M = [], X = [];
      function F(v) {
        M.push(v);
      }
      function x(v) {
        X.push(v);
      }
      Wr(p, {
        args: $,
        name: H[Go],
        store: W,
        after: F,
        onError: x
      });
      let V;
      try {
        V = R.apply(this && this.$id === e ? this : W, $);
      } catch (v) {
        throw Wr(X, v), v;
      }
      return V instanceof Promise ? V.then((v) => (Wr(M, v), v)).catch((v) => (Wr(X, v), Promise.reject(v))) : (Wr(M, V), V);
    };
    return H[Mu] = !0, H[Go] = L, H;
  }, b = {
    _p: r,
    // _s: scope,
    $id: e,
    $onAction: Au.bind(null, p),
    $patch: k,
    $reset: D,
    $subscribe(R, L = {}) {
      const H = Au(d, R, L.detached, () => $()), $ = o.run(() => ze(() => r.state.value[e], (M) => {
        (L.flush === "sync" ? u : c) && R({
          storeId: e,
          type: La.direct,
          events: y
        }, M);
      }, er({}, i, L)));
      return H;
    },
    $dispose: T
  }, W = /* @__PURE__ */ zn(b);
  r._s.set(e, W);
  const A = (r._a && r._a.runWithContext || Ey)(() => r._e.run(() => (o = jc()).run(() => t({ action: m }))));
  for (const R in A) {
    const L = A[R];
    if (/* @__PURE__ */ nt(L) && !Cy(L) || /* @__PURE__ */ On(L))
      s || (w && Ry(L) && (/* @__PURE__ */ nt(L) ? L.value = w[R] : Il(L, w[R])), r.state.value[e][R] = L);
    else if (typeof L == "function") {
      const H = m(L, R);
      A[R] = H, l.actions[R] = L;
    }
  }
  return er(W, A), er(/* @__PURE__ */ Le(W), A), Object.defineProperty(W, "$state", {
    get: () => r.state.value[e],
    set: (R) => {
      k((L) => {
        er(L, R);
      });
    }
  }), r._p.forEach((R) => {
    er(W, o.run(() => R({
      store: W,
      app: r._a,
      pinia: r,
      options: l
    })));
  }), w && s && n.hydrate && n.hydrate(W.$state, w), c = !0, u = !0, W;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function $y(e, t, n) {
  let r, a;
  const s = typeof t == "function";
  r = e, a = s ? n : t;
  function o(l, i) {
    const c = Ym();
    return l = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    l || (c ? Na(rf, null) : null), l && So(l), l = nf, l._s.has(r) || (s ? sf(r, t, a, l) : Ny(r, a, l)), l._s.get(r);
  }
  return o.$id = r, o;
}
var of = typeof global == "object" && global && global.Object === Object && global, Iy = typeof self == "object" && self && self.Object === Object && self, ui = of || Iy || Function("return this")(), Js = ui.Symbol, lf = Object.prototype, Fy = lf.hasOwnProperty, Ly = lf.toString, wa = Js ? Js.toStringTag : void 0;
function Vy(e) {
  var t = Fy.call(e, wa), n = e[wa];
  try {
    e[wa] = void 0;
    var r = !0;
  } catch {
  }
  var a = Ly.call(e);
  return r && (t ? e[wa] = n : delete e[wa]), a;
}
var By = Object.prototype, jy = By.toString;
function Hy(e) {
  return jy.call(e);
}
var Uy = "[object Null]", Yy = "[object Undefined]", Eu = Js ? Js.toStringTag : void 0;
function ci(e) {
  return e == null ? e === void 0 ? Yy : Uy : Eu && Eu in Object(e) ? Vy(e) : Hy(e);
}
function di(e) {
  return e != null && typeof e == "object";
}
var uf = Array.isArray;
function fi(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
function cf(e) {
  return e;
}
var qy = "[object AsyncFunction]", Wy = "[object Function]", zy = "[object GeneratorFunction]", Ky = "[object Proxy]";
function df(e) {
  if (!fi(e))
    return !1;
  var t = ci(e);
  return t == Wy || t == zy || t == qy || t == Ky;
}
var Qo = ui["__core-js_shared__"], Du = function() {
  var e = /[^.]+$/.exec(Qo && Qo.keys && Qo.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
}();
function Xy(e) {
  return !!Du && Du in e;
}
var Jy = Function.prototype, Gy = Jy.toString;
function Qy(e) {
  if (e != null) {
    try {
      return Gy.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var Zy = /[\\^$.*+?()[\]{}|]/g, ev = /^\[object .+?Constructor\]$/, tv = Function.prototype, nv = Object.prototype, rv = tv.toString, av = nv.hasOwnProperty, sv = RegExp(
  "^" + rv.call(av).replace(Zy, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function ov(e) {
  if (!fi(e) || Xy(e))
    return !1;
  var t = df(e) ? sv : ev;
  return t.test(Qy(e));
}
function lv(e, t) {
  return e == null ? void 0 : e[t];
}
function iv(e, t) {
  var n = lv(e, t);
  return ov(n) ? n : void 0;
}
function uv(e, t, n) {
  switch (n.length) {
    case 0:
      return e.call(t);
    case 1:
      return e.call(t, n[0]);
    case 2:
      return e.call(t, n[0], n[1]);
    case 3:
      return e.call(t, n[0], n[1], n[2]);
  }
  return e.apply(t, n);
}
var cv = 800, dv = 16, fv = Date.now;
function pv(e) {
  var t = 0, n = 0;
  return function() {
    var r = fv(), a = dv - (r - n);
    if (n = r, a > 0) {
      if (++t >= cv)
        return arguments[0];
    } else
      t = 0;
    return e.apply(void 0, arguments);
  };
}
function mv(e) {
  return function() {
    return e;
  };
}
var Gs = function() {
  try {
    var e = iv(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
}(), hv = Gs ? function(e, t) {
  return Gs(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: mv(t),
    writable: !0
  });
} : cf, yv = pv(hv), vv = 9007199254740991, gv = /^(?:0|[1-9]\d*)$/;
function ff(e, t) {
  var n = typeof e;
  return t = t ?? vv, !!t && (n == "number" || n != "symbol" && gv.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function pf(e, t, n) {
  t == "__proto__" && Gs ? Gs(e, t, {
    configurable: !0,
    enumerable: !0,
    value: n,
    writable: !0
  }) : e[t] = n;
}
function mf(e, t) {
  return e === t || e !== e && t !== t;
}
var bv = Object.prototype, wv = bv.hasOwnProperty;
function hf(e, t, n) {
  var r = e[t];
  (!(wv.call(e, t) && mf(r, n)) || n === void 0 && !(t in e)) && pf(e, t, n);
}
function _v(e, t, n, r) {
  var a = !n;
  n || (n = {});
  for (var s = -1, o = t.length; ++s < o; ) {
    var l = t[s], i = void 0;
    i === void 0 && (i = e[l]), a ? pf(n, l, i) : hf(n, l, i);
  }
  return n;
}
var Ru = Math.max;
function xv(e, t, n) {
  return t = Ru(t === void 0 ? e.length - 1 : t, 0), function() {
    for (var r = arguments, a = -1, s = Ru(r.length - t, 0), o = Array(s); ++a < s; )
      o[a] = r[t + a];
    a = -1;
    for (var l = Array(t + 1); ++a < t; )
      l[a] = r[a];
    return l[t] = n(o), uv(e, this, l);
  };
}
function Tv(e, t) {
  return yv(xv(e, t, cf), e + "");
}
var Sv = 9007199254740991;
function yf(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Sv;
}
function pi(e) {
  return e != null && yf(e.length) && !df(e);
}
function kv(e, t, n) {
  if (!fi(n))
    return !1;
  var r = typeof t;
  return (r == "number" ? pi(n) && ff(t, n.length) : r == "string" && t in n) ? mf(n[t], e) : !1;
}
function Ov(e) {
  return Tv(function(t, n) {
    var r = -1, a = n.length, s = a > 1 ? n[a - 1] : void 0, o = a > 2 ? n[2] : void 0;
    for (s = e.length > 3 && typeof s == "function" ? (a--, s) : void 0, o && kv(n[0], n[1], o) && (s = a < 3 ? void 0 : s, a = 1), t = Object(t); ++r < a; ) {
      var l = n[r];
      l && e(t, l, r, s);
    }
    return t;
  });
}
var Pv = Object.prototype;
function vf(e) {
  var t = e && e.constructor, n = typeof t == "function" && t.prototype || Pv;
  return e === n;
}
function Av(e, t) {
  for (var n = -1, r = Array(e); ++n < e; )
    r[n] = t(n);
  return r;
}
var Mv = "[object Arguments]";
function Cu(e) {
  return di(e) && ci(e) == Mv;
}
var gf = Object.prototype, Ev = gf.hasOwnProperty, Dv = gf.propertyIsEnumerable, Rv = Cu(/* @__PURE__ */ function() {
  return arguments;
}()) ? Cu : function(e) {
  return di(e) && Ev.call(e, "callee") && !Dv.call(e, "callee");
};
function Cv() {
  return !1;
}
var bf = typeof exports == "object" && exports && !exports.nodeType && exports, Nu = bf && typeof module == "object" && module && !module.nodeType && module, Nv = Nu && Nu.exports === bf, $u = Nv ? ui.Buffer : void 0, $v = $u ? $u.isBuffer : void 0, Iv = $v || Cv, Fv = "[object Arguments]", Lv = "[object Array]", Vv = "[object Boolean]", Bv = "[object Date]", jv = "[object Error]", Hv = "[object Function]", Uv = "[object Map]", Yv = "[object Number]", qv = "[object Object]", Wv = "[object RegExp]", zv = "[object Set]", Kv = "[object String]", Xv = "[object WeakMap]", Jv = "[object ArrayBuffer]", Gv = "[object DataView]", Qv = "[object Float32Array]", Zv = "[object Float64Array]", eg = "[object Int8Array]", tg = "[object Int16Array]", ng = "[object Int32Array]", rg = "[object Uint8Array]", ag = "[object Uint8ClampedArray]", sg = "[object Uint16Array]", og = "[object Uint32Array]", et = {};
et[Qv] = et[Zv] = et[eg] = et[tg] = et[ng] = et[rg] = et[ag] = et[sg] = et[og] = !0;
et[Fv] = et[Lv] = et[Jv] = et[Vv] = et[Gv] = et[Bv] = et[jv] = et[Hv] = et[Uv] = et[Yv] = et[qv] = et[Wv] = et[zv] = et[Kv] = et[Xv] = !1;
function lg(e) {
  return di(e) && yf(e.length) && !!et[ci(e)];
}
function ig(e) {
  return function(t) {
    return e(t);
  };
}
var wf = typeof exports == "object" && exports && !exports.nodeType && exports, Va = wf && typeof module == "object" && module && !module.nodeType && module, ug = Va && Va.exports === wf, Zo = ug && of.process, Iu = function() {
  try {
    var e = Va && Va.require && Va.require("util").types;
    return e || Zo && Zo.binding && Zo.binding("util");
  } catch {
  }
}(), Fu = Iu && Iu.isTypedArray, cg = Fu ? ig(Fu) : lg, dg = Object.prototype, fg = dg.hasOwnProperty;
function pg(e, t) {
  var n = uf(e), r = !n && Rv(e), a = !n && !r && Iv(e), s = !n && !r && !a && cg(e), o = n || r || a || s, l = o ? Av(e.length, String) : [], i = l.length;
  for (var c in e)
    fg.call(e, c) && !(o && // Safari 9 has enumerable `arguments.length` in strict mode.
    (c == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    a && (c == "offset" || c == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    s && (c == "buffer" || c == "byteLength" || c == "byteOffset") || // Skip index properties.
    ff(c, i))) && l.push(c);
  return l;
}
function mg(e, t) {
  return function(n) {
    return e(t(n));
  };
}
var hg = mg(Object.keys, Object), yg = Object.prototype, vg = yg.hasOwnProperty;
function gg(e) {
  if (!vf(e))
    return hg(e);
  var t = [];
  for (var n in Object(e))
    vg.call(e, n) && n != "constructor" && t.push(n);
  return t;
}
function bg(e) {
  return pi(e) ? pg(e) : gg(e);
}
var wg = Object.prototype, _g = wg.hasOwnProperty, xg = Ov(function(e, t) {
  if (vf(t) || pi(t)) {
    _v(t, bg(t), e);
    return;
  }
  for (var n in t)
    _g.call(t, n) && hf(e, n, t[n]);
});
const Qs = "Value", na = "ValueString", sr = "ValueFloat", ra = "ValueDate", aa = "ValueFilePath", jn = "Mode", Hn = "SubSystem", Fr = "Command", Zs = [
  Qs,
  na,
  sr,
  ra,
  aa
];
class _f {
  constructor(t) {
    xg(this, t);
  }
  getDestinations(t) {
    const n = uf(t) ? t : [t];
    return this.destinations.reduce((a, s) => (n.includes(s.type) && a.push(s), a), []);
  }
  getValues() {
    return this.hasValues ? this.getDestinations(Zs) : [];
  }
  getModes() {
    return this.hasModes ? this.getDestinations(jn) : [];
  }
  getSubsystems() {
    return this.getDestinations(Hn);
  }
  getValidModes() {
    return this.validModes == null && (this.validModes = []), this.validModes;
  }
  getActiveSubnodes() {
    let t = [];
    return this.subsystemsNodes.forEach((r) => {
      r.getValidModes().length > 0 && t.push(r);
    }), t;
  }
}
function xf(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Tg } = Object.prototype, { getPrototypeOf: Un } = Object, { iterator: ls, toStringTag: Tf } = Symbol, Yn = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Sf = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), ko = (e, t, n) => e === Object.prototype || !n && t === null, Sg = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (Sf(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, mi = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const a = Un(n);
    if (ko(n, a, n === e))
      return !1;
    if (Yn(n, t))
      return !0;
    n = a;
  }
  return !1;
}, kg = (e, t) => e != null && mi(e, t) ? e[t] : void 0, Og = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = Un(e);
  if (t === null && Sg(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), a = [];
  let s = e;
  for (; s != null && a.indexOf(s) === -1; ) {
    a.push(s);
    const o = s === e ? t : Un(s);
    if (ko(s, o, s === e))
      break;
    const l = Object.getOwnPropertyNames(s);
    Object.getOwnPropertySymbols && l.push(...Object.getOwnPropertySymbols(s));
    for (const i of l)
      Sf(i) || Yn(r, i) || (n[i] = e[i], r[i] = !0);
    s = o;
  }
  return n;
}, hi = /* @__PURE__ */ ((e) => (t) => {
  const n = Tg.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ln = (e) => (e = e.toLowerCase(), (t) => hi(t) === e), Oo = (e) => (t) => typeof t === e, { isArray: Lr } = Array, Vr = Oo("undefined");
function fa(e) {
  return e !== null && !Vr(e) && e.constructor !== null && !Vr(e.constructor) && Kt(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const kf = ln("ArrayBuffer");
function Pg(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && kf(e.buffer), t;
}
const Ag = Oo("string"), Kt = Oo("function"), Mg = Oo("number"), pa = (e) => e !== null && typeof e == "object", Eg = (e) => e === !0 || e === !1, Ms = (e) => {
  if (!pa(e))
    return !1;
  const t = Un(e);
  return (t === null || t === Object.prototype || Un(t) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (ko(e, t, !0) || !Yn(e, Tf) && !Yn(e, ls));
}, Dg = (e) => {
  if (!pa(e) || fa(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Rg = ln("Date"), Cg = ln("File"), Ng = (e) => !!(e && typeof e.uri < "u"), $g = (e) => e && typeof e.getParts < "u", Ig = ln("Blob"), Fg = ln("FileList"), Lg = ln("Set"), Vg = (e) => pa(e) && Kt(e.pipe);
function Bg() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Lu = Bg(), Vu = typeof Lu.FormData < "u" ? Lu.FormData : void 0, jg = (e) => {
  if (!e) return !1;
  if (Vu && e instanceof Vu) return !0;
  const t = Un(e);
  if (!t || t === Object.prototype || !Kt(e.append)) return !1;
  const n = hi(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Kt(e.toString) && e.toString() === "[object FormData]";
}, Hg = ln("URLSearchParams"), [Ug, Yg, qg, Wg] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ln), zg = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function is(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, a;
  if (typeof e != "object" && (e = [e]), Lr(e))
    for (r = 0, a = e.length; r < a; r++)
      t.call(null, e[r], r, e);
  else {
    if (fa(e))
      return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e), o = s.length;
    let l;
    for (r = 0; r < o; r++)
      l = s[r], t.call(null, e[l], l, e);
  }
}
function Kg(e, t) {
  if (fa(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, a;
  for (; r-- > 0; )
    if (a = n[r], t === a.toLowerCase())
      return a;
  return null;
}
const Ar = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Of = (e) => !Vr(e) && e !== Ar;
function Fl(...e) {
  const { caseless: t, skipUndefined: n } = Of(this) && this || {}, r = {}, a = t ? /* @__PURE__ */ Object.create(null) : null, s = (o, l) => {
    if (l === "__proto__" || l === "constructor" || l === "prototype")
      return;
    let i = l;
    if (a && typeof l == "string") {
      const u = l.toLowerCase(), d = a[u];
      d !== void 0 && Yn(r, d) ? i = d : a[u] = l;
    }
    const c = Yn(r, i) ? r[i] : void 0;
    Ms(c) && Ms(o) ? r[i] = Fl(c, o) : Ms(o) ? r[i] = Fl({}, o) : Lr(o) ? r[i] = o.slice() : (!n || !Vr(o)) && (r[i] = o);
  };
  for (let o = 0, l = e.length; o < l; o++) {
    const i = e[o];
    if (!i || fa(i) || (is(i, s), typeof i != "object" || Lr(i) || !Object.getOwnPropertySymbols))
      continue;
    const c = Object.getOwnPropertySymbols(i);
    for (let u = 0; u < c.length; u++) {
      const d = c[u];
      ob.call(i, d) && s(i[d], d);
    }
  }
  return r;
}
const Xg = (e, t, n, { allOwnKeys: r } = {}) => (is(
  t,
  (a, s) => {
    n && Kt(a) ? Object.defineProperty(e, s, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: xf(a, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, s, {
      __proto__: null,
      value: a,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), Jg = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Gg = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, Qg = (e, t, n, r) => {
  let a, s, o;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (a = Object.getOwnPropertyNames(e), s = a.length; s-- > 0; )
      o = a[s], (!r || r(o, e, t)) && !l[o] && (t[o] = e[o], l[o] = !0);
    e = n !== !1 && Un(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, Zg = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, eb = (e) => {
  if (!e) return null;
  if (Lr(e)) return e;
  let t = e.length;
  if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) return null;
  const n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  let a = e;
  for (; a != null && n.size < t; ) {
    if (r.has(a)) return null;
    r.add(a);
    const o = Un(a);
    if (ko(a, o, a === e)) break;
    Object.getOwnPropertyNames(a).forEach((l) => {
      const i = +l;
      Number.isInteger(i) && i >= 0 && i < t && String(i) === l && Yn(a, l) && n.add(i);
    }), a = o;
  }
  if (n.size !== t) return null;
  const s = new Array(t);
  for (; t-- > 0; )
    s[t] = e[t];
  return s;
}, tb = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Un(Uint8Array)), nb = (e, t) => {
  const r = (e && e[ls]).call(e);
  let a;
  for (; (a = r.next()) && !a.done; ) {
    const s = a.value;
    t.call(e, s[0], s[1]);
  }
}, rb = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ab = ln("HTMLFormElement"), sb = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, a) {
  return r.toUpperCase() + a;
}), { propertyIsEnumerable: ob } = Object.prototype, lb = ln("RegExp"), Pf = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  is(n, (a, s) => {
    let o;
    (o = t(a, s, e)) !== !1 && (r[s] = o || a);
  }), Object.defineProperties(e, r);
}, ib = (e) => {
  Pf(e, (t, n) => {
    if (Kt(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (Kt(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, ub = (e, t) => {
  const n = {}, r = (a) => {
    a.forEach((s) => {
      n[s] = !0;
    });
  };
  return Lr(e) ? r(e) : r(String(e).split(t)), n;
}, cb = () => {
}, db = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function fb(e) {
  return !!(e && Kt(e.append) && e[Tf] === "FormData" && e[ls]);
}
const pb = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (pa(r)) {
      if (t.has(r))
        return;
      if (fa(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let a;
        if (Lg(r)) {
          a = [];
          for (const s of r) {
            const o = n(s);
            !Vr(o) && a.push(o);
          }
        } else
          a = Lr(r) ? [] : {}, is(r, (s, o) => {
            const l = n(s);
            !Vr(l) && (a[o] = l);
          });
        return t.delete(r), a;
      }
    }
    return r;
  };
  return n(e);
}, mb = ln("AsyncFunction"), hb = (e) => e && (pa(e) || Kt(e)) && Kt(e.then) && Kt(e.catch), Af = ((e, t) => e ? setImmediate : t ? ((n, r) => (Ar.addEventListener(
  "message",
  ({ source: a, data: s }) => {
    a === Ar && s === n && r.length && r.shift()();
  },
  !1
), (a) => {
  r.push(a), Ar.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Kt(Ar.postMessage)), yb = typeof queueMicrotask < "u" ? queueMicrotask.bind(Ar) : typeof process < "u" && process.nextTick || Af, Mf = (e) => e != null && Kt(e[ls]), vb = (e) => e != null && mi(e, ls) && Mf(e), O = {
  isArray: Lr,
  isArrayBuffer: kf,
  isBuffer: fa,
  isFormData: jg,
  isArrayBufferView: Pg,
  isString: Ag,
  isNumber: Mg,
  isBoolean: Eg,
  isObject: pa,
  isPlainObject: Ms,
  isEmptyObject: Dg,
  isReadableStream: Ug,
  isRequest: Yg,
  isResponse: qg,
  isHeaders: Wg,
  isUndefined: Vr,
  isDate: Rg,
  isFile: Cg,
  isReactNativeBlob: Ng,
  isReactNative: $g,
  isBlob: Ig,
  isRegExp: lb,
  isFunction: Kt,
  isStream: Vg,
  isURLSearchParams: Hg,
  isTypedArray: tb,
  isFileList: Fg,
  forEach: is,
  merge: Fl,
  extend: Xg,
  trim: zg,
  stripBOM: Jg,
  inherits: Gg,
  toFlatObject: Qg,
  kindOf: hi,
  kindOfTest: ln,
  endsWith: Zg,
  toArray: eb,
  forEachEntry: nb,
  matchAll: rb,
  isHTMLForm: ab,
  hasOwnProperty: Yn,
  hasOwnProp: Yn,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: mi,
  getSafeProp: kg,
  toSafeFlatObject: Og,
  reduceDescriptors: Pf,
  freezeMethods: ib,
  toObjectSet: ub,
  toCamelCase: sb,
  noop: cb,
  toFiniteNumber: db,
  findKey: Kg,
  global: Ar,
  isContextDefined: Of,
  isSpecCompliantForm: fb,
  toJSONObject: pb,
  isAsyncFn: mb,
  isThenable: hb,
  setImmediate: Af,
  asap: yb,
  isIterable: Mf,
  isSafeIterable: vb
}, gb = O.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), bb = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  let n, r, a;
  return e && e.split(`
`).forEach(function(o) {
    a = o.indexOf(":"), n = o.substring(0, a).trim().toLowerCase(), r = o.substring(a + 1).trim();
    const l = O.hasOwnProp(t, n);
    !n || l && O.hasOwnProp(gb, n) || (n === "set-cookie" ? l ? t[n].push(r) : t[n] = [r] : t[n] = l ? t[n] + ", " + r : r);
  }), t;
};
function wb(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const _b = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), xb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function yi(e, t) {
  return O.isArray(e) ? e.map((n) => yi(n, t)) : wb(String(e).replace(t, ""));
}
const Tb = (e) => yi(e, _b), Sb = (e) => yi(e, xb);
function Ef(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return O.forEach(e.toJSON(), (n, r) => {
    t[r] = Sb(n);
  }), t;
}
const Bu = Symbol("internals");
function _a(e) {
  return e && String(e).trim().toLowerCase();
}
function Es(e) {
  return e === !1 || e == null ? e : O.isArray(e) ? e.map(Es) : Tb(String(e));
}
function kb(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Ob = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function el(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
function Pb(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34)
    return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const a = e.charCodeAt(r);
    if (a === 34 || a === 92 && (r += 1, r >= t))
      return e;
    n += e[r];
  }
  return n;
}
function Ab(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, a = !1, s = !1;
  function o(l) {
    const i = el(n.slice(r, l)), c = i.indexOf("=");
    if (c < 1)
      return;
    const u = el(i.slice(0, c));
    if (!Ob.test(u))
      return;
    const d = u.toLowerCase();
    if (d === "__proto__" || d === "constructor" || d === "prototype")
      return;
    const p = el(i.slice(c + 1));
    t[d] = Pb(p);
  }
  for (let l = 0; l < n.length; l++) {
    const i = n.charCodeAt(l);
    a ? s ? s = !1 : i === 92 ? s = !0 : i === 34 && (a = !1) : i === 34 ? a = !0 : (i === 44 || i === 59) && (o(l), r = l + 1);
  }
  return o(n.length), t;
}
const Mb = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()), Eb = "__Proto__", ju = (e) => e === "__proto__" ? Eb : e;
function tl(e, t, n, r, a) {
  if (O.isFunction(r))
    return r.call(e, t, n);
  if (a && (t = n), !!O.isString(t)) {
    if (O.isString(r))
      return t.indexOf(r) !== -1;
    if (O.isRegExp(r))
      return r.test(t);
  }
}
function Db(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Rb(e, t) {
  const n = O.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(a, s, o) {
        return this[r].call(this, t, a, s, o);
      },
      configurable: !0
    });
  });
}
let wt = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const a = this;
    function s(l, i, c) {
      const u = _a(i);
      if (!u)
        return;
      const d = O.findKey(a, u);
      (!d || a[d] === void 0 || c === !0 || c === void 0 && a[d] !== !1) && (a[ju(d || i)] = Es(l));
    }
    const o = (l, i) => O.forEach(l, (c, u) => s(c, u, i));
    if (O.isPlainObject(t) || t instanceof this.constructor)
      o(t, n);
    else if (O.isString(t) && (t = t.trim()) && !Mb(t))
      o(bb(t), n);
    else if (O.isObject(t) && O.isSafeIterable(t)) {
      let l = /* @__PURE__ */ Object.create(null), i, c;
      for (const u of t) {
        if (!O.isArray(u))
          throw new TypeError("Object iterator must return a key-value pair");
        c = u[0], O.hasOwnProp(l, c) ? (i = l[c], l[c] = O.isArray(i) ? [...i, u[1]] : [i, u[1]]) : l[c] = u[1];
      }
      o(l, n);
    } else
      t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = _a(t), t) {
      const r = O.findKey(this, t);
      if (r) {
        const a = this[r];
        if (!n)
          return a;
        if (n === !0)
          return kb(a);
        if (O.isFunction(n))
          return n.call(this, a, r);
        if (O.isRegExp(n))
          return n.exec(a);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = _a(t), t) {
      const r = O.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || tl(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let a = !1;
    function s(o) {
      if (o = _a(o), o) {
        const l = O.findKey(r, o);
        l && (!n || tl(r, r[l], l, n)) && (delete r[l], a = !0);
      }
    }
    return O.isArray(t) ? t.forEach(s) : s(t), a;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, a = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || tl(this, this[s], s, t, !0)) && (delete this[s], a = !0);
    }
    return a;
  }
  normalize(t) {
    const n = this, r = /* @__PURE__ */ Object.create(null);
    return O.forEach(this, (a, s) => {
      const o = O.findKey(r, s);
      if (o) {
        n[o] = Es(a), delete n[s];
        return;
      }
      const l = ju(t ? Db(s) : String(s).trim());
      l !== s && delete n[s], n[l] = Es(a), r[l] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return O.forEach(this, (r, a) => {
      r != null && r !== !1 && (n[a] = t && O.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    const t = this.get("set-cookie");
    return O.isArray(t) ? t : t == null || t === !1 ? [] : [t];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static parseParameters(t) {
    return Ab(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((a) => r.set(a)), r;
  }
  static accessor(t) {
    const r = (this[Bu] = this[Bu] = {
      accessors: {}
    }).accessors, a = this.prototype;
    function s(o) {
      const l = _a(o);
      r[l] || (Rb(a, o), r[l] = !0);
    }
    return O.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
wt.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
O.reduceDescriptors(wt.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
O.freezeMethods(wt);
const eo = "[REDACTED ****]";
function Cb(e) {
  if (O.hasOwnProp(e, "toJSON"))
    return !0;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (O.hasOwnProp(t, "toJSON"))
      return !0;
    t = Object.getPrototypeOf(t);
  }
  return !1;
}
function Nb(e, t) {
  const n = new Set(t.map((s) => String(s).toLowerCase())), r = [], a = (s) => {
    if (s === null || typeof s != "object" || O.isBuffer(s)) return s;
    if (r.indexOf(s) !== -1) return;
    s instanceof wt && (s = s.toJSON()), r.push(s);
    let o;
    if (O.isArray(s))
      o = [], s.forEach((l, i) => {
        const c = a(l);
        O.isUndefined(c) || (o[i] = c);
      });
    else {
      if (!O.isPlainObject(s) && Cb(s))
        return r.pop(), s;
      o = /* @__PURE__ */ Object.create(null);
      for (const [l, i] of Object.entries(s)) {
        const c = n.has(l.toLowerCase()) ? eo : a(i);
        O.isUndefined(c) || (o[l] = c);
      }
    }
    return r.pop(), o;
  };
  return a(e);
}
function Hu(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function $b(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? Hu(n.message) : Hu(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
const Ib = `
Caused by: `, Ll = Symbol("causeStack");
function Fb(e, t) {
  const n = O.hasOwnProp(e, Ll) && e[Ll];
  return n && t.endsWith(n) ? t.length - n.length : -1;
}
function Lb(e, t) {
  try {
    const n = t && t.stack;
    if (typeof n != "string" || !n)
      return;
    const r = e.stack;
    if (typeof r != "string" || !r)
      return;
    const a = Ib + n;
    e.stack = r + a, Object.defineProperty(e, Ll, { __proto__: null, value: a });
  } catch {
  }
}
let pe = class Df extends Error {
  static from(t, n, r, a, s, o) {
    let l = t.message;
    !l && O.isArray(t.errors) && t.errors.length && (l = $b(t));
    const i = new Df(l, n || t.code, r, a, s);
    return Object.defineProperty(i, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), i.name = t.name, Lb(i, t), t.status != null && i.status == null && (i.status = t.status), o && Object.assign(i, o), i;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(t, n, r, a, s) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), a && (this.request = a), s && (this.response = s, this.status = s.status);
  }
  toJSON() {
    const t = this.config, n = t && O.hasOwnProp(t, "redact") ? t.redact : void 0, r = O.isArray(n) && n.length > 0 ? Nb(t, n) : O.toJSONObject(t);
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: r,
      code: this.code,
      status: this.status
    };
  }
};
pe.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
pe.ERR_BAD_OPTION = "ERR_BAD_OPTION";
pe.ECONNABORTED = "ECONNABORTED";
pe.ETIMEDOUT = "ETIMEDOUT";
pe.ECONNREFUSED = "ECONNREFUSED";
pe.ERR_NETWORK = "ERR_NETWORK";
pe.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
pe.ERR_DEPRECATED = "ERR_DEPRECATED";
pe.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
pe.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
pe.ERR_CANCELED = "ERR_CANCELED";
pe.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
pe.ERR_INVALID_URL = "ERR_INVALID_URL";
pe.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Vb = null, Rf = 100;
function Vl(e) {
  return O.isPlainObject(e) || O.isArray(e);
}
function Cf(e) {
  return O.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function nl(e, t, n) {
  return e ? e.concat(t).map(function(a, s) {
    return a = Cf(a), !n && s ? "[" + a + "]" : a;
  }).join(n ? "." : "") : t;
}
function Bb(e) {
  return O.isArray(e) && !e.some(Vl);
}
const jb = O.toFlatObject(O, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Po(e, t, n) {
  if (!O.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (T, m) => {
    const b = O.getSafeProp(n, T);
    return O.isUndefined(b) ? m : b;
  }, a = r("metaTokens", !0), s = r("visitor") || h, o = r("dots", !1), l = r("indexes", !1), i = r("Blob") || typeof Blob < "u" && Blob, c = r("maxDepth", Rf), u = i && O.isSpecCompliantForm(t), d = [];
  if (!O.isFunction(s))
    throw new TypeError("visitor must be a function");
  function p(T) {
    if (T === null) return "";
    if (O.isDate(T))
      return T.toISOString();
    if (O.isBoolean(T))
      return T.toString();
    if (!u && O.isBlob(T))
      throw new pe("Blob is not supported. Use a Buffer instead.");
    if (O.isArrayBuffer(T) || O.isTypedArray(T)) {
      if (u && typeof i == "function")
        return new i([T]);
      throw new pe(
        "Blob is not supported. Use a Buffer instead.",
        pe.ERR_NOT_SUPPORT
      );
    }
    return T;
  }
  function y(T) {
    if (T > c)
      throw new pe(
        "Object is too deeply nested (" + T + " levels). Max depth: " + c,
        pe.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function w(T, m) {
    if (c === 1 / 0)
      return JSON.stringify(T);
    const b = [];
    return JSON.stringify(T, function(U, A) {
      if (!O.isObject(A))
        return A;
      for (; b.length && b[b.length - 1] !== this; )
        b.pop();
      return b.push(A), y(m + b.length - 1), A;
    });
  }
  function h(T, m, b) {
    let W = T;
    if (O.isReactNative(t) && O.isReactNativeBlob(T))
      return t.append(nl(b, m, o), p(T)), !1;
    if (T && !b && typeof T == "object") {
      if (O.endsWith(m, "{}"))
        m = a ? m : m.slice(0, -2), T = w(T, 1);
      else if (O.isArray(T) && Bb(T) || (O.isFileList(T) || O.endsWith(m, "[]")) && (W = O.toArray(T)))
        return m = Cf(m), W.forEach(function(A, R) {
          !(O.isUndefined(A) || A === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            l === !0 ? nl([m], R, o) : l === null ? m : m + "[]",
            p(A)
          );
        }), !1;
    }
    return Vl(T) ? !0 : (t.append(nl(b, m, o), p(T)), !1);
  }
  const k = Object.assign(jb, {
    defaultVisitor: h,
    convertValue: p,
    isVisitable: Vl
  });
  function D(T, m, b = 0) {
    if (!O.isUndefined(T)) {
      if (y(b), d.indexOf(T) !== -1)
        throw new Error("Circular reference detected in " + m.join("."));
      d.push(T), O.forEach(T, function(U, A) {
        (!(O.isUndefined(U) || U === null) && s.call(t, U, O.isString(A) ? A.trim() : A, m, k)) === !0 && D(U, m ? m.concat(A) : [A], b + 1);
      }), d.pop();
    }
  }
  if (!O.isObject(e))
    throw new TypeError("data must be an object");
  return D(e), t;
}
function Uu(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
    return t[r];
  });
}
function vi(e, t) {
  this._pairs = [], e && Po(e, this, t);
}
const Nf = vi.prototype;
Nf.append = function(t, n) {
  this._pairs.push([t, n]);
};
Nf.toString = function(t) {
  const n = t ? (r) => t.call(this, r, Uu) : Uu;
  return this._pairs.map(function(a) {
    return n(a[0]) + "=" + n(a[1]);
  }, "").join("&");
};
function Hb(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function $f(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = O.isFunction(n) ? {
    serialize: n
  } : n, a = O.getSafeProp(r, "encode") || Hb, s = O.getSafeProp(r, "serialize");
  let o;
  if (s ? o = s(t, r) : o = O.isURLSearchParams(t) ? t.toString() : new vi(t, r).toString(a), o) {
    const l = e.indexOf("#");
    l !== -1 && (e = e.slice(0, l)), e += (e.indexOf("?") === -1 ? "?" : "&") + o;
  }
  return e;
}
const xa = Symbol("internals");
function If(e) {
  return e ? e.length : 0;
}
function Yu(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function Ub(e) {
  return typeof e == "string" && e !== "" && String(Number(e)) === e ? Number(e) : e;
}
function Ta(e, t) {
  const n = e.handlers, r = If(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(s, o) {
    n[s.index] !== s.handler && t.handlerEntries.delete(o);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class qu {
  constructor() {
    this.handlers = [], this[xa] = {
      handlersRef: this.handlers,
      handlersLength: this.handlers.length,
      handlerEntries: /* @__PURE__ */ new Map(),
      iterationDepth: 0,
      nextId: 0
    };
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, n, r) {
    const a = {
      fulfilled: t,
      rejected: n,
      synchronous: r ? r.synchronous : !1,
      runWhen: r ? r.runWhen : null
    }, s = this[xa];
    this.handlers == null && (this.handlers = []), Ta(this, s);
    const o = s.nextId++;
    return this.handlers.push(a), s.handlerEntries.set(o, {
      handler: a,
      index: this.handlers.length - 1
    }), s.handlersLength = this.handlers.length, o;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    const n = this[xa];
    Ta(this, n);
    const r = Ub(t), a = n.handlerEntries.get(r);
    if (a) {
      if (n.handlerEntries.delete(r), this.handlers[a.index] !== a.handler)
        return;
      this.handlers[a.index] = null, n.iterationDepth || (Yu(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], Ta(this, this[xa]));
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    const n = this[xa];
    Ta(this, n), n.iterationDepth++;
    try {
      O.forEach(this.handlers, function(a) {
        a !== null && t(a);
      });
    } finally {
      --n.iterationDepth || (Ta(this, n), Yu(this.handlers), n.handlersLength = If(this.handlers));
    }
  }
}
const gi = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, Yb = typeof URLSearchParams < "u" ? URLSearchParams : vi, qb = typeof FormData < "u" ? FormData : null, Wb = typeof Blob < "u" ? Blob : null, zb = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Yb,
    FormData: qb,
    Blob: Wb
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, bi = typeof window < "u" && typeof document < "u", Bl = typeof navigator == "object" && navigator || void 0, Kb = bi && (!Bl || ["ReactNative", "NativeScript", "NS"].indexOf(Bl.product) < 0), Xb = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Jb = bi && window.location.href || "http://localhost", Gb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: bi,
  hasStandardBrowserEnv: Kb,
  hasStandardBrowserWebWorkerEnv: Xb,
  navigator: Bl,
  origin: Jb
}, Symbol.toStringTag, { value: "Module" })), vt = {
  ...Gb,
  ...zb
};
function Qb(e, t) {
  return Po(e, new vt.classes.URLSearchParams(), {
    visitor: function(n, r, a, s) {
      return vt.isNode && O.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const Wu = Rf;
function Ff(e) {
  if (e > Wu)
    throw new pe(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Wu,
      pe.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Zb(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Ff(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function Lf(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const a = n.length;
  let s;
  for (r = 0; r < a; r++)
    s = n[r], t[s] = e[s];
  return t;
}
function Vf(e) {
  if (!O.isArray(e)) return e;
  const t = Object.keys(e);
  return t.length !== e.length || t.some((n, r) => n !== String(r)) ? Lf(e) : e;
}
function e0(e) {
  const t = [e];
  for (; t.length; ) {
    const n = t.pop();
    Object.keys(n).forEach((r) => {
      const a = n[r] = Vf(n[r]);
      (O.isArray(a) || O.isPlainObject(a)) && t.push(a);
    });
  }
  return e;
}
function Bf(e) {
  function t(n, r, a, s) {
    Ff(s);
    let o = n[s++];
    if (o === "__proto__") return !0;
    const l = Number.isFinite(+o), i = s >= n.length;
    return o = !o && O.isArray(a) ? a.length : o, i ? (O.hasOwnProp(a, o) ? (a[o] = Vf(a[o]), a[o] = O.isArray(a[o]) ? a[o].concat(r) : [a[o], r]) : a[o] = r, !l) : ((!O.hasOwnProp(a, o) || !O.isObject(a[o])) && (a[o] = []), t(n, r, a[o], s) && O.isArray(a[o]) && (a[o] = Lf(a[o])), !l);
  }
  if (O.isFormData(e) && O.isFunction(e.entries)) {
    const n = {};
    return O.forEachEntry(e, (r, a) => {
      t(Zb(r), a, n, 0);
    }), e0(n);
  }
  return null;
}
const jf = Object.freeze([
  "get",
  "delete",
  "head",
  "options",
  "post",
  "put",
  "patch",
  "purge",
  "link",
  "unlink",
  "query"
]), zr = (e, t) => e != null && O.hasOwnProp(e, t) ? e[t] : void 0;
function t0(e, t, n) {
  if (O.isString(e))
    try {
      return (t || JSON.parse)(e), O.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const us = {
  transitional: gi,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", a = r.indexOf("application/json") > -1, s = O.isObject(t);
      if (s && O.isHTMLForm(t) && (t = new FormData(t)), O.isFormData(t))
        return a ? JSON.stringify(Bf(t)) : t;
      if (O.isArrayBuffer(t) || O.isBuffer(t) || O.isStream(t) || O.isFile(t) || O.isBlob(t) || O.isReadableStream(t))
        return t;
      if (O.isArrayBufferView(t))
        return t.buffer;
      if (O.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let l;
      if (s) {
        const i = zr(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Qb(t, i).toString();
        if ((l = O.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const c = zr(this, "env"), u = c && c.FormData;
          return Po(
            l ? { "files[]": t } : t,
            u && new u(),
            i
          );
        }
      }
      return s || a ? (n.setContentType("application/json", !1), t0(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = zr(this, "transitional") || us.transitional, r = n && n.forcedJSONParsing, a = zr(this, "responseType"), s = a === "json";
      if (O.isResponse(t) || O.isReadableStream(t))
        return t;
      if (t && O.isString(t) && (r && !a || s)) {
        const l = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(t, zr(this, "parseReviver"));
        } catch (i) {
          if (l)
            throw i.name === "SyntaxError" ? pe.from(i, pe.ERR_BAD_RESPONSE, this, null, zr(this, "response")) : i;
        }
      }
      return t;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: vt.classes.FormData,
    Blob: vt.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
O.forEach(jf, (e) => {
  us.headers[e] = {};
});
function rl(e, t) {
  const n = this || us, r = t || n, a = wt.from(r.headers);
  let s = r.data;
  return O.forEach(e, function(l) {
    s = l.call(n, s, a.normalize(), t ? t.status : void 0);
  }), a.normalize(), s;
}
function Hf(e) {
  return !!(e && e.__CANCEL__);
}
let cs = class extends pe {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, n, r) {
    super(t ?? "canceled", pe.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function Uf(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new pe(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? pe.ERR_BAD_REQUEST : pe.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const n0 = /[\t\n\r]/g;
function Yf(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(n0, "");
}
function al(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1].toLowerCase() || "";
}
const zu = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, qf = vt.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, a, s, o) {
      if (typeof document > "u") return;
      const l = [`${e}=${encodeURIComponent(t)}`];
      O.isNumber(n) && l.push(`expires=${new Date(n).toUTCString()}`), O.isString(r) && l.push(`path=${r}`), O.isString(a) && l.push(`domain=${a}`), s === !0 && l.push("secure"), O.isString(o) && l.push(`SameSite=${o}`), document.cookie = l.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie;
      if (!t) return null;
      const n = t.split(";");
      for (let r = 0; r < n.length; r++) {
        const a = n[r].replace(/^\s+/, ""), s = a.indexOf("=");
        if (s !== -1 && a.slice(0, s) === e)
          return zu(a.slice(s + 1));
      }
      return null;
    },
    async readAsync(e) {
      try {
        const t = typeof window < "u" && window.cookieStore;
        if (t && O.isFunction(t.get)) {
          const n = await t.get(e);
          return n ? zu(n.value) : null;
        }
      } catch {
      }
      return this.read(e);
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    async readAsync() {
      return null;
    },
    remove() {
    }
  }
);
function r0(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let a = 0, s = 0, o;
  return t = t !== void 0 ? t : 1e3, function(i) {
    const c = Date.now(), u = r[s];
    o || (o = c), n[a] = i, r[a] = c;
    let d = s, p = 0;
    for (; d !== a; )
      p += n[d++], d = d % e;
    if (a = (a + 1) % e, a === s && (s = (s + 1) % e), c - o < t)
      return;
    const y = u && c - u;
    return y ? Math.round(p * 1e3 / y) : void 0;
  };
}
function a0(e, t) {
  let n = 0, r = 1e3 / t, a, s;
  const o = (u, d = Date.now()) => {
    n = d, a = null, s && (clearTimeout(s), s = null), e(...u);
  };
  return [(...u) => {
    const d = Date.now(), p = d - n;
    p >= r ? o(u, d) : (a = u, s || (s = setTimeout(() => {
      s = null, o(a);
    }, r - p)));
  }, () => a && o(a), (...u) => o(u)];
}
const to = (e, t, n = 3) => {
  let r = 0;
  const a = r0(50, 250);
  return a0((s) => {
    if (!s || !O.isNumber(s.loaded))
      return;
    const o = s.loaded, l = s.lengthComputable ? s.total : void 0, i = Math.max(0, l != null ? Math.min(o, l) : o), c = Math.max(0, i - r), u = a(c);
    r = Math.max(r, i);
    const d = {
      loaded: i,
      total: l,
      progress: l ? i / l : void 0,
      bytes: c,
      rate: u || void 0,
      estimated: u && l ? (l - i) / u : void 0,
      event: s,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(d);
  }, n);
}, Ku = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, Xu = (e, t = O.asap) => (...n) => t(() => e(...n)), s0 = vt.hasStandardBrowserEnv ? /* @__PURE__ */ ((e) => (t) => (t = new URL(t, document.baseURI || vt.origin), e.protocol === t.protocol && e.host === t.host && e.port === t.port))(new URL(vt.origin)) : () => !0;
function o0(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function l0(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const i0 = /^https?:(?!\/\/)/i;
function u0(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${eo}`);
}
function c0(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${eo}@`), n = t.indexOf("#"), a = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${eo}`
  );
  return n === -1 ? a : `${a}#${u0(t.slice(n + 1))}`;
}
function Ju(e, t) {
  if (typeof e == "string") {
    const n = Yf(e);
    if (i0.test(n))
      throw new pe(
        `Invalid URL ${JSON.stringify(c0(n))}: missing "//" after protocol`,
        pe.ERR_INVALID_URL,
        t
      );
  }
}
function Wf(e, t, n, r) {
  Ju(t, r);
  let a = !o0(t);
  return e && (a || n === !1) ? (Ju(e, r), l0(e, t)) : t;
}
function d0(e) {
  const t = [{ value: e }], n = /* @__PURE__ */ new WeakSet(), r = /* @__PURE__ */ new WeakSet();
  for (; t.length; ) {
    const { value: a, done: s } = t.pop();
    if (!O.isPlainObject(a) && !O.isArray(a)) continue;
    if (s) {
      n.delete(a);
      continue;
    }
    if (n.has(a))
      throw new pe(
        "Circular reference detected in params",
        pe.ERR_BAD_OPTION_VALUE
      );
    if (r.has(a)) continue;
    r.add(a), n.add(a), t.push({ value: a, done: !0 });
    const o = Object.keys(a);
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(a).forEach((l) => {
      const i = Object.getOwnPropertyDescriptor(a, l);
      i && i.enumerable && o.push(l);
    }), o.forEach((l) => {
      if (l === "__proto__" || l === "constructor" || l === "prototype") {
        const i = Object.getOwnPropertyDescriptor(a, l);
        i && O.hasOwnProp(i, "value") && t.push({ value: i.value });
      } else
        t.push({ value: a[l] });
    });
  }
}
const Gu = (e) => e instanceof wt ? { ...e } : e, jl = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter((t) => {
    const n = Object.getOwnPropertyDescriptor(e, t);
    return n && n.enumerable;
  })
) : Object.keys(e);
function f0(e, t) {
  const n = [], r = /* @__PURE__ */ new WeakMap(), a = {};
  function s(l, i) {
    if (!O.isPlainObject(i))
      return O.isArray(i) ? i.slice() : i;
    const c = O.isPlainObject(l) ? l : a;
    let u = r.get(i);
    if (u || (u = /* @__PURE__ */ new WeakMap(), r.set(i, u)), u.has(c)) return u.get(c);
    const d = {};
    return u.set(c, d), n.push({ base: c, source: i, result: d }), d;
  }
  const o = O.isUndefined(t) ? s(void 0, e) : s(e, t);
  for (; n.length; ) {
    const { base: l, source: i, result: c } = n.pop(), u = new Set(jl(l)), d = new Set(jl(i));
    (/* @__PURE__ */ new Set([...u, ...d])).forEach((y) => {
      if (y === "__proto__" || y === "constructor" || y === "prototype") return;
      const w = d.has(y), h = w ? i[y] : void 0, k = (!w || O.isPlainObject(h)) && u.has(y) ? l[y] : void 0;
      c[y] = w ? s(k, h) : s(void 0, k);
    });
  }
  return d0(o), o;
}
function dr(e, t, n, r) {
  return O.isPlainObject(e) && O.isPlainObject(t) ? O.merge.call({ caseless: r }, e, t) : O.isPlainObject(t) ? O.merge({}, t) : O.isArray(t) ? t.slice() : t;
}
function zf(e, t, n, r) {
  if (O.isUndefined(t)) {
    if (!O.isUndefined(e))
      return dr(void 0, e, n, r);
  } else return dr(e, t, n, r);
}
function sl(e, t) {
  if (!O.isUndefined(t))
    return dr(void 0, t);
}
function Qe(e, t) {
  if (O.isUndefined(t)) {
    if (!O.isUndefined(e))
      return dr(void 0, e);
  } else return dr(void 0, t);
}
function p0(e, t, n) {
  const r = O.hasOwnProp(t, "transitional") ? t.transitional : void 0;
  if (!O.isUndefined(r))
    if (O.isPlainObject(r)) {
      if (O.hasOwnProp(r, n))
        return r[n];
    } else
      return;
  const a = O.hasOwnProp(e, "transitional") ? e.transitional : void 0;
  if (O.isPlainObject(a) && O.hasOwnProp(a, n))
    return a[n];
}
function Hl(e, t, n, r, a) {
  if (O.hasOwnProp(a, n))
    return dr(e, t);
  if (O.hasOwnProp(r, n))
    return dr(void 0, e);
}
function m0(e, t, n) {
  return zf(Gu(e), Gu(t), n, !0);
}
const h0 = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), Qu = {
  url: sl,
  method: sl,
  data: sl,
  baseURL: Qe,
  transformRequest: Qe,
  transformResponse: Qe,
  params: f0,
  paramsSerializer: Qe,
  timeout: Qe,
  timeoutErrorMessage: Qe,
  withCredentials: Qe,
  withXSRFToken: Qe,
  adapter: Qe,
  responseType: Qe,
  xsrfCookieName: Qe,
  xsrfHeaderName: Qe,
  onUploadProgress: Qe,
  onDownloadProgress: Qe,
  decompress: Qe,
  maxContentLength: Qe,
  maxBodyLength: Qe,
  beforeRedirect: Qe,
  transport: Qe,
  httpAgent: Qe,
  httpsAgent: Qe,
  cancelToken: Qe,
  socketPath: Qe,
  allowedSocketPaths: Qe,
  responseEncoding: Qe,
  validateStatus: Hl,
  headers: m0
};
function Br(e, t) {
  e = e || {}, t = t || {};
  const n = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", h0);
  const r = jl({ ...e, ...t });
  for (let a = 0, s = r.length; a < s; a++) {
    const o = r[a];
    if (o === "__proto__" || o === "constructor" || o === "prototype") continue;
    const l = O.hasOwnProp(Qu, o) ? Qu[o] : zf, i = O.hasOwnProp(e, o) ? e[o] : void 0, c = O.hasOwnProp(t, o) ? t[o] : void 0, u = l === Hl ? l(i, c, o, e, t) : l(i, c, o);
    O.isUndefined(u) && l !== Hl || (n[o] = u);
  }
  return O.hasOwnProp(t, "validateStatus") && O.isUndefined(t.validateStatus) && p0(e, t, "validateStatusUndefinedResolves") === !1 && (O.hasOwnProp(e, "validateStatus") ? n.validateStatus = dr(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const y0 = ["content-type", "content-length"];
function v0(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, a]) => {
    y0.includes(r.toLowerCase()) && e.set(r, a);
  });
}
const Zu = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), g0 = (e) => qf.read(e);
function Kf(e, t = g0) {
  const n = Br({}, e), r = (y) => O.hasOwnProp(n, y) ? n[y] : void 0, a = r("data");
  let s = r("withXSRFToken");
  const o = r("xsrfHeaderName"), l = r("xsrfCookieName");
  let i = r("headers");
  const c = r("auth"), u = r("baseURL"), d = r("allowAbsoluteUrls"), p = r("url");
  if (n.headers = i = wt.from(i), n.url = $f(
    Wf(u, p, d, n),
    r("params"),
    r("paramsSerializer")
  ), c) {
    const y = O.getSafeProp(c, "username") || "", w = O.getSafeProp(c, "password") || "", h = r("transitional"), k = h && O.hasOwnProp(h, "encodeBasicAuthUsername") && h.encodeBasicAuthUsername === !0;
    try {
      i.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          (k ? Zu(y) : y) + ":" + (w ? Zu(w) : "")
        )
      );
    } catch (D) {
      throw pe.from(D, pe.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (O.isFormData(a)) {
    const y = O.getSafeProp(a, "getHeaders");
    vt.hasStandardBrowserEnv || vt.hasStandardBrowserWebWorkerEnv || O.isReactNative(a) ? i.setContentType(void 0) : O.isFunction(y) && v0(i, y.call(a), r("formDataHeaderPolicy"));
  }
  if (vt.hasStandardBrowserEnv && (O.isFunction(s) && (s = s(n)), s === !0 || s == null && s0(n.url))) {
    const w = o && l && t(l);
    w && i.set(o, w);
  }
  return n;
}
const b0 = typeof XMLHttpRequest < "u", w0 = b0 && function(e) {
  return new Promise(function(n, r) {
    let a;
    try {
      const R = vt.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      a = R && O.isFunction(R.get);
    } catch {
    }
    let s;
    const o = Kf(
      e,
      a ? (R) => (s = R, null) : void 0
    );
    let l = o.data;
    const i = wt.from(o.headers).normalize();
    let { responseType: c, onUploadProgress: u, onDownloadProgress: d } = o, p, y, w, h, k, D, T;
    function m() {
      clearTimeout(y);
      try {
        k && k();
      } catch (R) {
        setTimeout(() => {
          throw R;
        });
      }
      try {
        D && D();
      } catch (R) {
        setTimeout(() => {
          throw R;
        });
      }
      b && (h && b.removeEventListener("progress", h), b.upload && (w && b.upload.removeEventListener("progress", w), k && b.upload.removeEventListener("loadend", k))), o.cancelToken && o.cancelToken.unsubscribe(p), o.signal && o.signal.removeEventListener("abort", p);
    }
    let b = new XMLHttpRequest();
    b.open(o.method.toUpperCase(), o.url, !0), b.timeout = o.timeout;
    function W(R) {
      if (!b)
        return;
      if (b.status === 0 && (al(Yf(o.url)) || al(vt.origin)) !== "file" && !(b.responseURL && b.responseURL.startsWith("file:"))) {
        r(new pe("Request aborted", pe.ECONNABORTED, e, b)), m(), b = null;
        return;
      }
      try {
        R ? T && T(R) : D && D();
      } catch (M) {
        setTimeout(() => {
          throw M;
        });
      }
      if (!b)
        return;
      const L = wt.from(
        "getAllResponseHeaders" in b && b.getAllResponseHeaders()
      ), $ = {
        data: !c || c === "text" || c === "json" ? b.responseText : b.response,
        status: b.status,
        statusText: b.statusText,
        headers: L,
        config: e,
        request: b
      };
      Uf(
        function(X) {
          n(X), m();
        },
        function(X) {
          r(X), m();
        },
        $
      ), b = null;
    }
    if ("onloadend" in b ? b.onloadend = W : b.onreadystatechange = function() {
      !b || b.readyState !== 4 || b.status === 0 && !(b.responseURL && b.responseURL.startsWith("file:")) || setTimeout(W);
    }, b.onabort = function() {
      b && (r(new pe("Request aborted", pe.ECONNABORTED, e, b)), m(), b = null);
    }, b.onerror = function(L) {
      const H = L && L.message ? L.message : "Network Error", $ = new pe(H, pe.ERR_NETWORK, e, b);
      $.event = L || null, r($), m(), b = null;
    }, b.ontimeout = function() {
      if (!b) return;
      let L = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const H = o.transitional || gi;
      o.timeoutErrorMessage && (L = o.timeoutErrorMessage), r(
        new pe(
          L,
          H.clarifyTimeoutError ? pe.ETIMEDOUT : pe.ECONNABORTED,
          e,
          b
        )
      ), m(), b = null;
    }, l === void 0 && i.setContentType(null), O.isUndefined(o.withCredentials) || (b.withCredentials = !!o.withCredentials), c && c !== "json" && (b.responseType = o.responseType), d && ([h, D, T] = to(
      d,
      !0
    ), b.addEventListener("progress", h)), u && b.upload && ([w, k] = to(u), b.upload.addEventListener("progress", w), b.upload.addEventListener("loadend", k)), o.cancelToken || o.signal) {
      if (p = (R) => {
        if (!b)
          return;
        r(!R || R.type ? new cs(null, e, b) : R);
        const L = b;
        m(), b = null, L.abort();
      }, o.cancelToken && o.cancelToken.subscribe(p), !b) return;
      o.signal && (o.signal.aborted ? p() : o.signal.addEventListener("abort", p));
    }
    if (!b) return;
    const U = al(o.url);
    if (U && !vt.protocols.includes(U)) {
      r(
        new pe(
          "Unsupported protocol " + U + ":",
          pe.ERR_BAD_REQUEST,
          e
        )
      ), m();
      return;
    }
    const A = () => {
      b && ("setRequestHeader" in b && O.forEach(
        Ef(i),
        function(L, H) {
          b.setRequestHeader(H, L);
        }
      ), b.send(l || null));
    };
    if (s) {
      const R = typeof performance < "u" && O.isFunction(performance.now) ? () => performance.now() : Date.now, L = b.timeout > 0 ? R() + Number(b.timeout) : void 0, H = () => {
        if (!b) return;
        const $ = b;
        $.ontimeout(), $.abort();
      };
      if (L !== void 0) {
        const $ = () => {
          const M = L - R();
          M > 0 ? y = setTimeout($, Math.min(M, 2147483647)) : H();
        };
        $();
      }
      qf.readAsync(s).then(($) => {
        if (b) {
          if (L !== void 0 && R() >= L) {
            H();
            return;
          }
          if ($) {
            const M = O.hasOwnProp(o, "xsrfHeaderName") && o.xsrfHeaderName;
            i.set(M, $);
          }
          A();
        }
      }).catch(($) => {
        b && (r(pe.from($, null, e, b)), m(), b = null);
      });
    } else
      A();
  });
}, _0 = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const a = function(i) {
    if (!r) {
      r = !0, o();
      const c = i instanceof Error ? i : this.reason;
      n.abort(
        c instanceof pe ? c : new cs(c instanceof Error ? c.message : c)
      );
    }
  };
  let s = t && setTimeout(() => {
    s = null, a(new pe(`timeout of ${t}ms exceeded`, pe.ETIMEDOUT));
  }, t);
  const o = () => {
    e && (s && clearTimeout(s), s = null, e.forEach((i) => {
      const c = O.getSafeProp(i, "unsubscribe");
      O.isFunction(c) ? c.call(i, a) : i.removeEventListener("abort", a);
    }), e = null);
  };
  e.forEach((i) => {
    if (!r) {
      if (i.aborted) {
        a.call(i);
        return;
      }
      i.addEventListener("abort", a, { once: !0 });
    }
  });
  const { signal: l } = n;
  return l.unsubscribe = () => O.asap(o), l;
}, x0 = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, a;
  for (; r < n; )
    a = r + t, yield e.slice(r, a), r = a;
}, T0 = async function* (e, t) {
  for await (const n of S0(e))
    yield* x0(n, t);
}, S0 = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n)
        break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, ec = (e, t, n, r) => {
  const a = T0(e, t);
  let s = 0, o, l = (i) => {
    o || (o = !0, r && r(i));
  };
  return new ReadableStream(
    {
      async pull(i) {
        try {
          const { done: c, value: u } = await a.next();
          if (c) {
            l(), i.close();
            return;
          }
          let d = u.byteLength;
          if (n) {
            let p = s += d;
            n(p);
          }
          i.enqueue(new Uint8Array(u));
        } catch (c) {
          throw l(c), c;
        }
      },
      cancel(i) {
        return l(i), a.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, tr = `\r
`, tc = (e) => String(e).replace(/\r\n|\r|\n/g, tr), nc = (e) => String(e).replace(
  /[\r\n"]/g,
  (t) => t === "\r" ? "%0D" : t === `
` ? "%0A" : "%22"
), Sa = (e, t) => {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    const a = e.charCodeAt(r);
    t && (a === 13 || a === 10) ? (a === 13 && e.charCodeAt(r + 1) === 10 && r++, n += 2) : a < 128 ? n++ : a < 2048 ? n += 2 : a >= 55296 && a <= 56319 && e.charCodeAt(r + 1) >= 56320 && e.charCodeAt(r + 1) <= 57343 ? (n += 4, r++) : n += 3;
  }
  return n;
};
class Ds extends TypeError {
  constructor(t, n) {
    super(t), this.name = "FormDataError", this.reason = n;
  }
}
function k0(e, t, n, r, a) {
  if (!O.isFunction(t))
    throw new Ds("Blob is not supported", "blob");
  if (!O.isString(a) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(a) || / $/.test(a))
    throw new Ds("Invalid multipart boundary", "boundary");
  const s = "--" + a + "--" + tr;
  let o = s.length;
  const l = [], i = (u) => {
    if (o + u > n) throw r();
  };
  i(0);
  for (const [u, d] of e) {
    const p = O.isString(d), y = p ? Sa(d, !0) : d.size;
    if (!Number.isFinite(y) || y < 0)
      throw new Ds("Unsupported FormData part size", "part");
    i(
      y + Sa(u, !0) + (!p && d.name ? Sa(d.name, !1) : 0) + (!p && d.type ? Sa(d.type, !1) : 0)
    );
    let w = "--" + a + tr + 'Content-Disposition: form-data; name="' + nc(tc(u)) + '"';
    p || (w += '; filename="' + nc(O.isString(d.name) ? d.name : "blob") + '"' + tr + "Content-Type: " + String(d.type || "application/octet-stream").replace(/[\r\n]/g, "")), w += tr + tr;
    const h = Sa(w, !1) + y + tr.length;
    i(h), o += h, l.push({ header: w, value: d, isString: p });
  }
  const c = [];
  for (const u of l)
    c.push(u.header, u.isString ? tc(u.value) : u.value, tr);
  return c.push(s), new t(c, { type: "multipart/form-data; boundary=" + a });
}
function O0(e, t, n, r, a) {
  if (!O.isFunction(t))
    throw new pe("Blob is not supported", pe.ERR_NOT_SUPPORT);
  if (a === void 0)
    if (O.isFunction(vt.generateString))
      a = "axios-" + vt.generateString(36, "0123456789abcdef");
    else {
      const s = O.global.crypto;
      if (!s || !O.isFunction(s.getRandomValues))
        throw new pe("Random byte generation is not supported", pe.ERR_NOT_SUPPORT);
      const o = new Uint8Array(18);
      s.getRandomValues(o), a = "axios-" + Array.from(o, (l) => ("0" + l.toString(16)).slice(-2)).join("");
    }
  try {
    return k0(e, t, n, r, a);
  } catch (s) {
    if (s instanceof Ds) {
      const o = s.reason === "boundary" ? pe.ERR_BAD_OPTION_VALUE : pe.ERR_BAD_REQUEST;
      throw new pe(s.message, o);
    }
    throw s;
  }
}
const rc = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Xf = (e, t, n) => t + 2 < n && rc(e.charCodeAt(t + 1)) && rc(e.charCodeAt(t + 2)), ac = (e) => e <= 57 ? e - 48 : (e & 223) - 55, P0 = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, A0 = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, M0 = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, E0 = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, D0 = (e) => {
  const t = e.length;
  let n = 0, r = 0, a = !1;
  for (let s = 0; s < t; s++) {
    let o = e.charCodeAt(s);
    if (o === 37 && Xf(e, s, t) && (o = ac(e.charCodeAt(s + 1)) * 16 + ac(e.charCodeAt(s + 2)), s += 2), !A0(o)) {
      if (o === 61) {
        r++;
        continue;
      }
      if (!P0(o) || r > 0) {
        a = !0;
        continue;
      }
      n++;
    }
  }
  return a || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? E0(e) : M0(n);
}, R0 = (e, t, n) => {
  if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
  const r = e.indexOf(",");
  if (r < 0) return 0;
  const a = e.slice(5, r), s = e.slice(r + 1);
  if (n.test(a))
    return t(s);
  let l = 0;
  for (let i = 0, c = s.length; i < c; i++) {
    const u = s.charCodeAt(i);
    if (u === 37 && Xf(s, i, c))
      l += 1, i += 2;
    else if (u < 128)
      l += 1;
    else if (u < 2048)
      l += 2;
    else if (u >= 55296 && u <= 56319 && i + 1 < c) {
      const d = s.charCodeAt(i + 1);
      d >= 56320 && d <= 57343 ? (l += 4, i++) : l += 3;
    } else
      l += 3;
  }
  return l;
};
function C0(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return R0(
    t === -1 ? e : e.slice(0, t),
    D0,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const wi = "1.21.1", sc = 64 * 1024, oc = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: _s } = O, N0 = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), lc = (e) => {
  if (!O.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, xs = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, $0 = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, I0 = (e) => {
  const t = O.global !== void 0 && O.global !== null ? O.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = O.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: t.Request,
      Response: t.Response,
      Blob: t.Blob
    },
    e
  );
  const a = O.hasOwnProp(e, "fetch") ? e.fetch : void 0, { Request: s, Response: o, Blob: l } = e, i = a ? _s(a) : typeof fetch == "function", c = _s(s), u = _s(o);
  if (!i)
    return !1;
  const d = i && _s(n), p = i && (typeof r == "function" ? /* @__PURE__ */ ((m) => (b) => m.encode(b))(new r()) : async (m) => new Uint8Array(await new s(m).arrayBuffer())), y = c && d && xs(() => {
    let m = !1;
    const b = new s(vt.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return m = !0, "half";
      }
    }), W = b.headers.has("Content-Type");
    return b.body != null && b.body.cancel(), m && !W;
  }), w = u && d && xs(() => O.isReadableStream(new o("").body)), h = Object.assign(/* @__PURE__ */ Object.create(null), oc);
  c && !xs(() => new s(vt.origin, h)) && (delete h.cache, xs(() => new s(vt.origin, h)) || (h.cache = oc.cache));
  const k = {
    stream: w && ((m) => m.body)
  };
  i && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((m) => {
    !k[m] && (k[m] = (b, W) => {
      let U = b && b[m];
      if (U)
        return U.call(b);
      throw new pe(
        `Response type '${m}' is not supported`,
        pe.ERR_NOT_SUPPORT,
        W
      );
    });
  });
  const D = async (m) => {
    if (m == null)
      return 0;
    if (O.isBlob(m))
      return m.size;
    if (O.isArrayBufferView(m) || O.isArrayBuffer(m))
      return m.byteLength;
    if (O.isURLSearchParams(m) && (m = m + ""), O.isString(m))
      return (await p(m)).byteLength;
  }, T = async (m, b) => {
    const W = O.toFiniteNumber(m.getContentLength());
    return W ?? D(b);
  };
  return async (m) => {
    let {
      url: b,
      method: W,
      data: U,
      signal: A,
      cancelToken: R,
      timeout: L,
      onDownloadProgress: H,
      onUploadProgress: $,
      responseType: M,
      headers: X,
      withCredentials: F = "same-origin",
      fetchOptions: x,
      maxContentLength: V,
      maxBodyLength: v,
      maxRedirects: J
    } = Kf(m);
    const le = O.isNumber(V) && V > -1, me = O.isNumber(v) && v > -1, _e = (G) => O.hasOwnProp(m, G) ? m[G] : void 0;
    let B = a || fetch;
    M = M ? (M + "").toLowerCase() : "text";
    let te = _0(
      [A, R && R.toAbortSignal()],
      L
    ), _ = null;
    const Q = te && te.unsubscribe && (() => {
      te.unsubscribe();
    });
    let fe, I = null, ve = null;
    const Pe = () => new pe(
      "Request body larger than maxBodyLength limit",
      pe.ERR_BAD_REQUEST,
      m,
      _
    );
    try {
      let G;
      const g = _e("auth");
      if (g) {
        const ce = O.getSafeProp(g, "username") || "", xe = O.getSafeProp(g, "password") || "";
        G = {
          username: ce,
          password: xe
        };
      }
      let f;
      if ($0(b)) {
        if (f = new URL(b, vt.origin), !G && (f.username || f.password)) {
          const ce = lc(f.username), xe = lc(f.password);
          G = {
            username: ce,
            password: xe
          };
        }
        (f.username || f.password) && (f.username = "", f.password = "", b = f.href);
      }
      if (G && (X.delete("authorization"), X.set(
        "Authorization",
        "Basic " + btoa(N0((G.username || "") + ":" + (G.password || "")))
      )), le && f && f.protocol === "data:" && C0(f.href) > V)
        throw new pe(
          "maxContentLength size of " + V + " exceeded",
          pe.ERR_BAD_RESPONSE,
          m,
          _
        );
      const S = O.isSpecCompliantForm(U) && wt.from(_e("headers")).getContentType();
      let j;
      if (O.isString(S) && /^multipart\/form-data(?:\s*;|$)/i.test(S.trim())) {
        const ce = wt.parseParameters(S);
        O.hasOwnProp(ce, "boundary") && (j = ce.boundary);
      }
      if (O.isSpecCompliantForm(U) && W !== "get" && W !== "head" && (me || $ && y || j !== void 0) && (U = O0(
        U,
        l,
        me ? v : 1 / 0,
        Pe,
        j
      ), X.setContentType(j === void 0 ? U.type : S), fe = U.size), me && W !== "get" && W !== "head") {
        const ce = await D(U);
        if (typeof ce == "number" && isFinite(ce) && (fe = ce, ce > v))
          throw Pe();
      }
      const N = me && (O.isReadableStream(U) || O.isStream(U)), C = (ce, xe, Ce) => ec(
        ce,
        sc,
        (Ae) => {
          if (me && Ae > v)
            throw I = Pe();
          xe && xe(Ae);
        },
        Ce
      );
      if (y && W !== "get" && W !== "head" && ($ || N)) {
        if (fe = fe ?? await T(X, U), fe !== 0 || N) {
          let ce = new s(b, {
            method: "POST",
            body: U,
            duplex: "half"
          }), xe;
          if (O.isFormData(U) && (xe = ce.headers.get("content-type")) && X.setContentType(xe), ce.body) {
            const [Ce, Ae] = $ && Ku(
              fe,
              to(Xu($))
            ) || [];
            U = C(ce.body, Ce, Ae);
          }
        }
      } else if (N && !c && d && W !== "get" && W !== "head")
        U = C(U);
      else if (N && c && !y && W !== "get" && W !== "head")
        throw new pe(
          "Stream request bodies are not supported by the current fetch implementation",
          pe.ERR_NOT_SUPPORT,
          m,
          _
        );
      O.isString(F) || (F = F ? "include" : "omit");
      const re = c && "credentials" in s.prototype;
      if (O.isFormData(U)) {
        const ce = X.getContentType();
        ce && /^multipart\/form-data/i.test(ce) && !/boundary=/i.test(ce) && X.delete("content-type");
      }
      X.set("User-Agent", "axios/" + wi, !1);
      const P = x == null ? x : Object.assign(/* @__PURE__ */ Object.create(null), x);
      P && (delete P.body, delete P.headers, delete P.method, delete P.signal, delete P.duplex, delete P.credentials);
      const q = Object.assign(/* @__PURE__ */ Object.create(null), P, {
        signal: te,
        method: W.toUpperCase(),
        headers: Ef(X.normalize()),
        body: U,
        duplex: "half",
        credentials: re ? F : void 0
      });
      c && (O.forEach(h, (ce, xe) => {
        q[xe] === void 0 && (q[xe] = ce);
      }), q.signal === void 0 && (q.signal = null), q.body === void 0 && (q.body = null)), J === 0 && (q.redirect = "manual", P && (P.redirect = "manual")), _ = c && new s(b, q);
      let z = await (c ? B(_, P) : B(b, q));
      const ue = wt.from(z.headers);
      if (le) {
        const ce = O.toFiniteNumber(ue.getContentLength());
        if (ce != null && ce > V)
          throw new pe(
            "maxContentLength size of " + V + " exceeded",
            pe.ERR_BAD_RESPONSE,
            m,
            _
          );
      }
      const de = w && (M === "stream" || M === "response");
      if (w && z.body && (H || le || de && Q)) {
        const ce = {};
        ["status", "statusText", "headers"].forEach((it) => {
          ce[it] = z[it];
        });
        const xe = O.toFiniteNumber(ue.getContentLength()), [Ce, Ae] = H && Ku(
          xe,
          to(Xu(H), !0)
        ) || [];
        let qe = 0;
        const at = (it) => {
          if (le && (qe = it, qe > V))
            throw ve = new pe(
              "maxContentLength size of " + V + " exceeded",
              pe.ERR_BAD_RESPONSE,
              m,
              _
            );
          Ce && Ce(it);
        };
        z = new o(
          ec(z.body, sc, at, () => {
            Ae && Ae(), Q && Q();
          }),
          ce
        );
      }
      M = M || "text";
      let ne = await k[O.findKey(k, M) || "text"](
        z,
        m
      );
      if (le && !w && !de) {
        let ce;
        if (ne != null && (typeof ne.byteLength == "number" ? ce = ne.byteLength : typeof ne.size == "number" ? ce = ne.size : typeof ne == "string" && (ce = typeof r == "function" ? new r().encode(ne).byteLength : ne.length)), typeof ce == "number" && ce > V)
          throw new pe(
            "maxContentLength size of " + V + " exceeded",
            pe.ERR_BAD_RESPONSE,
            m,
            _
          );
      }
      return !de && Q && Q(), await new Promise((ce, xe) => {
        Uf(ce, xe, {
          data: ne,
          headers: wt.from(z.headers),
          status: z.status,
          statusText: z.statusText,
          config: m,
          request: _
        });
      });
    } catch (G) {
      if (Q && Q(), te && te.aborted && te.reason instanceof pe) {
        const g = te.reason;
        throw g.config = m, _ && (g.request = _), G !== g && Object.defineProperty(g, "cause", {
          __proto__: null,
          value: G,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), g;
      }
      if (I)
        throw _ && !I.request && (I.request = _), I;
      if (ve)
        throw ve;
      if (G instanceof pe)
        throw _ && !G.request && (G.request = _), G;
      if (G && G.name === "TypeError" && /Load failed|fetch/i.test(G.message)) {
        const g = new pe(
          "Network Error",
          pe.ERR_NETWORK,
          m,
          _,
          G && G.response
        );
        throw Object.defineProperty(g, "cause", {
          __proto__: null,
          value: G.cause || G,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), g;
      }
      throw pe.from(G, G && G.code, m, _, G && G.response);
    }
  };
}, F0 = /* @__PURE__ */ new Map(), Jf = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e && O.hasOwnProp(e, "env") && e.env;
  ["fetch", "Request", "Response", "Blob"].forEach((y) => {
    n && O.hasOwnProp(n, y) && (t[y] = n[y]);
  });
  const { fetch: r, Request: a, Response: s, Blob: o } = t, l = [a, s, r, o];
  let i = l.length, c = i, u, d, p = F0;
  for (; c--; )
    u = l[c], d = p.get(u), d === void 0 && p.set(u, d = c ? /* @__PURE__ */ new Map() : I0(t)), p = d;
  return d;
};
Jf();
const _i = {
  http: Vb,
  xhr: w0,
  fetch: {
    get: Jf
  }
};
O.forEach(_i, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const ic = (e) => `- ${e}`, L0 = (e) => O.isFunction(e) || e === null || e === !1;
function V0(e, t) {
  e = O.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, a;
  const s = {};
  for (let o = 0; o < n; o++) {
    r = e[o];
    let l;
    if (a = r, !L0(r) && (a = _i[(l = String(r)).toLowerCase()], a === void 0))
      throw new pe(`Unknown adapter '${l}'`);
    if (a && (O.isFunction(a) || (a = a.get(t))))
      break;
    s[l || "#" + o] = a;
  }
  if (!a) {
    const o = Object.entries(s).map(
      ([i, c]) => `adapter ${i} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let l = n ? o.length > 1 ? `since :
` + o.map(ic).join(`
`) : " " + ic(o[0]) : "as no adapter specified";
    throw new pe(
      "There is no suitable adapter to dispatch the request " + l,
      pe.ERR_NOT_SUPPORT
    );
  }
  return a;
}
const Gf = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: V0,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: _i
};
function ol(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new cs(null, e);
}
function B0() {
  return typeof performance < "u" && O.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function uc(e, t) {
  return Math.max(0, Math.round(e() - t));
}
function ll(e) {
  const t = O.toSafeFlatObject(e);
  ol(t), t.headers = wt.from(O.getSafeProp(t, "headers")), t.data = rl.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1);
  const n = Gf.getAdapter(t.adapter || us.adapter, t), r = B0(), a = r();
  return n(t).then(
    function(o) {
      ol(t), o.duration = uc(r, a), t.response = o;
      try {
        o.data = rl.call(t, t.transformResponse, o);
      } finally {
        delete t.response;
      }
      return o.headers = wt.from(o.headers), o;
    },
    function(o) {
      if (!Hf(o) && (ol(t), o && o.response)) {
        o.response.duration = uc(r, a), t.response = o.response;
        try {
          o.response.data = rl.call(
            t,
            t.transformResponse,
            o.response
          );
        } finally {
          delete t.response;
        }
        o.response.headers = wt.from(o.response.headers);
      }
      return Promise.reject(o);
    }
  );
}
const Ao = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Ao[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const cc = {};
Ao.transitional = function(t, n, r) {
  function a(s, o) {
    return "[Axios v" + wi + "] Transitional option '" + s + "'" + o + (r ? ". " + r : "");
  }
  return (s, o, l) => {
    if (t === !1)
      throw new pe(
        a(o, " has been removed" + (n ? " in " + n : "")),
        pe.ERR_DEPRECATED
      );
    return n && !cc[o] && (cc[o] = !0, console.warn(
      a(
        o,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(s, o, l) : !0;
  };
};
Ao.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function j0(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new pe("options must be an object", pe.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let a = r.length;
  for (; a-- > 0; ) {
    const s = r[a], o = Object.prototype.hasOwnProperty.call(t, s) ? t[s] : void 0;
    if (o) {
      const l = e[s], i = l === void 0 || o(l, s, e);
      if (i !== !0)
        throw new pe(
          "option " + s + " must be " + i,
          pe.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new pe("Unknown option " + s, pe.ERR_BAD_OPTION);
  }
}
const Rs = {
  assertOptions: j0,
  validators: Ao
}, xt = Rs.validators, il = (e) => {
  if (e == null || O.isPlainObject(e) || e instanceof wt)
    return !0;
  try {
    return O.isObject(e) && O.getSafeProp(e, Symbol.toStringTag) === "AxiosHeaders" && [
      "toJSON",
      "set",
      "get",
      "has",
      "delete",
      "clear",
      "normalize",
      "concat",
      "toString",
      Symbol.iterator
    ].every((t) => O.isFunction(O.getSafeProp(e, t)));
  } catch {
    return !1;
  }
};
let Cr = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new qu(),
      response: new qu()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error)
        try {
          let a = {};
          Error.captureStackTrace ? Error.captureStackTrace(a) : a = new Error();
          const s = a.stack;
          let o = "";
          if (typeof s == "string") {
            const l = s.indexOf(`
`);
            o = l === -1 ? "" : s.slice(l + 1);
          }
          if (!r.stack)
            r.stack = o;
          else if (o) {
            const l = o.indexOf(`
`), i = l === -1 ? -1 : o.indexOf(`
`, l + 1), c = i === -1 ? o : o.slice(i + 1), u = String(r.stack), d = Fb(r, u), p = d === -1 ? u : u.slice(0, d), y = d === -1 ? "" : u.slice(d);
            p.endsWith(c) || (r.stack = p + `
` + o + y);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = Br(this.defaults, n);
    const { transitional: r, paramsSerializer: a, headers: s } = n;
    r !== void 0 && Rs.assertOptions(
      r,
      {
        silentJSONParsing: xt.transitional(xt.boolean),
        forcedJSONParsing: xt.transitional(xt.boolean),
        clarifyTimeoutError: xt.transitional(xt.boolean),
        legacyInterceptorReqResOrdering: xt.transitional(xt.boolean),
        advertiseZstdAcceptEncoding: xt.transitional(xt.boolean),
        validateStatusUndefinedResolves: xt.transitional(xt.boolean),
        encodeBasicAuthUsername: xt.transitional(xt.boolean)
      },
      !1
    ), a != null && (O.isFunction(a) ? n.paramsSerializer = {
      serialize: a
    } : Rs.assertOptions(
      a,
      {
        encode: xt.function,
        serialize: xt.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (O.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Rs.assertOptions(
      n,
      {
        baseUrl: xt.spelling("baseURL"),
        withXsrfToken: xt.spelling("withXSRFToken")
      },
      !0
    ), n.method = (O.getSafeProp(n, "method") || O.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const o = O.getSafeProp(s, "common"), l = O.getSafeProp(s, n.method), i = s && O.merge(
      il(o) ? o : void 0,
      il(l) ? l : void 0
    );
    s && O.forEach(jf.concat("common"), (k) => {
      il(O.getSafeProp(s, k)) && delete s[k];
    }), n.headers = wt.concat(i, s);
    const c = [];
    let u = !0;
    this.interceptors.request.forEach(function(D) {
      if (typeof D.runWhen == "function" && D.runWhen(n) === !1)
        return;
      u = u && D.synchronous;
      const T = n.transitional || gi;
      T && T.legacyInterceptorReqResOrdering ? c.unshift(D.fulfilled, D.rejected) : c.push(D.fulfilled, D.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(D) {
      d.push(D.fulfilled, D.rejected);
    });
    let p, y = 0, w;
    if (!u) {
      const k = [ll.bind(this), void 0];
      for (k.unshift(...c), k.push(...d), w = k.length, p = Promise.resolve(n); y < w; )
        p = p.then(k[y++], k[y++]);
      return p;
    }
    w = c.length;
    let h = n;
    for (; y < w; ) {
      const k = c[y++], D = c[y++];
      try {
        h = k ? k(h) : h;
      } catch (T) {
        if (!D) {
          p = Promise.reject(T);
          break;
        }
        try {
          const m = D.call(this, T);
          O.isThenable(m) && (p = Promise.resolve(m).then(
            () => ll.call(this, h)
          ));
        } catch (m) {
          p = Promise.reject(m);
        }
        break;
      }
    }
    if (!p)
      try {
        p = ll.call(this, h);
      } catch (k) {
        p = Promise.reject(k);
      }
    for (y = 0, w = d.length; y < w; )
      p = p.then(d[y++], d[y++]);
    return p;
  }
  getUri(t) {
    t = Br(this.defaults, t);
    const n = Wf(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return $f(n, t.params, t.paramsSerializer);
  }
};
O.forEach(["delete", "get", "head", "options"], function(t) {
  Cr.prototype[t] = async function(n, r) {
    return this.request(
      Br(r || {}, {
        method: t,
        url: n,
        data: r && O.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
O.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return async function(s, o, l) {
      return this.request(
        Br(l || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: s,
          data: o
        })
      );
    };
  }
  Cr.prototype[t] = n(), t !== "query" && (Cr.prototype[t + "Form"] = n(!0));
});
let H0 = class Qf {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(s) {
      n = s;
    });
    const r = this;
    this.promise.then((a) => {
      if (!r._listeners) return;
      let s = r._listeners.length;
      for (; s-- > 0; )
        r._listeners[s](a);
      r._listeners = null;
    }), this.promise.then = (a) => {
      let s;
      const o = new Promise((l) => {
        r.subscribe(l), s = l;
      }).then(a);
      return o.cancel = function() {
        r.unsubscribe(s);
      }, o;
    }, t(function(s, o, l) {
      r.reason || (r.reason = new cs(s, o, l), n(r.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new Qf(function(a) {
        t = a;
      }),
      cancel: t
    };
  }
};
function U0(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Y0(e) {
  return O.isObject(e) && e.isAxiosError === !0;
}
const Cs = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  /**
   * @deprecated Use `ContentTooLarge` instead.
   */
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  /**
   * @deprecated Use `UnprocessableContent` instead.
   */
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(Cs).forEach(([e, t]) => {
  Cs[t] === void 0 && (Cs[t] = e);
});
function Zf(e) {
  const t = new Cr(e), n = xf(Cr.prototype.request, t);
  return O.extend(n, Cr.prototype, t, { allOwnKeys: !0 }), O.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(a) {
    return Zf(Br(e, a));
  }, n;
}
const rt = Zf(us);
rt.Axios = Cr;
rt.CanceledError = cs;
rt.CancelToken = H0;
rt.isCancel = Hf;
rt.VERSION = wi;
rt.toFormData = Po;
rt.AxiosError = pe;
rt.Cancel = rt.CanceledError;
rt.all = function(t) {
  return Promise.all(t);
};
rt.spread = U0;
rt.isAxiosError = Y0;
rt.mergeConfig = Br;
rt.AxiosHeaders = wt;
rt.formToJSON = (e) => Bf(O.isHTMLForm(e) ? new FormData(e) : e);
rt.getAdapter = Gf.getAdapter;
rt.HttpStatusCode = Cs;
rt.default = rt;
const {
  Axios: fS,
  AxiosError: pS,
  CanceledError: mS,
  isCancel: hS,
  CancelToken: yS,
  VERSION: vS,
  all: gS,
  Cancel: bS,
  isAxiosError: wS,
  spread: _S,
  toFormData: xS,
  AxiosHeaders: TS,
  HttpStatusCode: SS,
  formToJSON: kS,
  getAdapter: OS,
  mergeConfig: PS,
  create: AS
} = rt;
function q0(e) {
  return rt.get(e, { withCredentials: !0 }).then((t) => t.data);
}
function ul(e, t) {
  t.forEach((n) => {
    if (n.destinations) {
      let r = n.destinations.map((a) => {
        const s = e.findNode(a.type, a.id);
        if (!s)
          throw new Error(
            `PORIS node ${n.type} ${n.id} references missing ${a.type} ${JSON.stringify(a.id)}`
          );
        return s;
      });
      n.valuesNodes = r.filter((a) => a.type != jn && a.type != Hn), n.modesNodes = r.filter((a) => a.type === jn), n.subsystemsNodes = r.filter((a) => a.type === Hn), n.modesNodes.forEach((a) => {
        a.parent = n;
      }), n.subsystemsNodes.forEach((a) => {
        a.parent = n;
      });
    }
  });
}
function dc(e) {
  e.forEach((t) => {
    let n = null;
    t.modesNodes && t.modesNodes.length > 0 && (t.defaultModeId ? n = t.modesNodes.find((r) => r.id === t.defaultModeId) : n = t.modesNodes[0]), t.defaultMode = n;
  });
}
function W0(e, t) {
  t.forEach((n) => {
    n.commandsNodes = (n.commandReferences || []).map((r) => e.findNode(r.type, r.id)).filter(Boolean);
  });
}
function z0(e) {
  e.forEach((t) => {
    var n, r;
    t.defaultValue = ((n = t.valuesNodes) == null ? void 0 : n.find((a) => a.id === t.defaultValueId)) || ((r = t.valuesNodes) == null ? void 0 : r[0]) || null;
  });
}
function K0(e) {
  const t = /* @__PURE__ */ new Set();
  e.subsystems.forEach((n) => {
    n.modesNodes || (n.modesNodes = []);
    const r = n.modesNodes.find(
      (s) => {
        var o;
        return ((o = s.name) == null ? void 0 : o.trim().toLowerCase()) === "unknown";
      }
    ), a = r || new _f({
      id: `unknown:${n.id}`,
      ident: `unknown:${n.ident}`,
      name: "Unknown",
      label: "Unknown",
      nodeTypeId: 6,
      type: jn,
      destinations: [],
      hasValues: !1,
      hasRealValues: !1,
      hasModes: !1,
      hasSubsystems: !1
    });
    a.name = "Unknown", a.label = "Unknown", a.parent = n, a.destinations = [], a.valuesNodes = [], a.modesNodes = [], a.subsystemsNodes = [], a.commandsNodes = [], a.hasValues = !1, a.hasRealValues = !1, a.hasModes = !1, a.hasSubsystems = !1, a.defaultValue = null, a.isImplicitUnknown = !0, n.unknownMode = a, t.add(a.id), n.modesNodes = n.modesNodes.filter((s) => s !== r), e.modes.includes(a) || e.modes.push(a), n === e.rootSubsystem && (n.modesNodes.unshift(a), n.defaultMode = a, n.defaultModeId = a.id, n.hasModes = !0);
  }), e.modes.forEach((n) => {
    n.modesNodes && (n.modesNodes = n.modesNodes.filter((r) => !t.has(r.id)), n.hasModes = n.modesNodes.length > 0);
  });
}
function X0(e) {
  var r;
  const t = (r = e.destinations) == null ? void 0 : r.filter(({ type: a }) => a !== Fr), n = t != null && t.length ? t : null;
  return new _f({
    ...e,
    destinations: n,
    hasRealValues: !!(n != null && n.some(({ type: a, id: s }) => Zs.includes(a) && s > 0)),
    hasValues: !!(n != null && n.some(({ type: a }) => Zs.includes(a))),
    hasModes: !!(n != null && n.some(({ type: a }) => a === jn)),
    hasSubsystems: !!(n != null && n.some(({ type: a }) => a === Hn))
  });
}
function ep(e) {
  const t = {
    values: [],
    modes: [],
    params: [],
    subsystems: [],
    commands: [],
    findNode: function(r, a) {
      let s = null;
      return r == jn ? s = this.modes : r == Hn ? s = this.subsystems : r == Fr ? s = this.commands : s = this.values, s.find((o) => o.id === a);
    }
  }, n = /* @__PURE__ */ new Set();
  for (const [r, a] of Object.entries(e)) {
    t[r] = a.map(X0);
    for (const s of a)
      for (const { type: o, id: l } of s.destinations || [])
        o === Hn && n.add(l);
  }
  return t.rootSubsystem = t.subsystems.find((r) => !n.has(r.id)), ul(t, t.modes), ul(t, t.params), ul(t, t.subsystems), dc(t.modes), dc(t.subsystems), z0(t.modes), W0(t, t.subsystems), K0(t), t;
}
function J0({ nodes: e }) {
  var n;
  const t = { values: [], modes: [], subsystems: [], commands: [] };
  for (const { labels: r, ...a } of e) {
    const s = {
      ...a,
      label: ((n = r == null ? void 0 : r[0]) == null ? void 0 : n.name) || null,
      commandReferences: a.commandReferences || [],
      nodeAttributes: null
    };
    if (a.type === sr)
      for (const o of ["defaultFloat", "rangemin", "rangemax"])
        s[o] = a[o] == null ? null : Number(a[o]);
    if (Zs.includes(a.type))
      s.parent = null, t.values.push(s);
    else if (a.type === jn)
      t.modes.push(s);
    else if (a.type === Hn)
      t.subsystems.push(s);
    else if (a.type === Fr)
      t.commands.push(s);
    else
      throw new Error(`Unknown PORIS node type: ${a.type}`);
  }
  return ep(t);
}
const tp = {
  Value: Qs,
  ValueString: na,
  ValueDoubleRange: sr,
  ValueDateRange: ra,
  ValueFilePath: aa,
  Mode: jn,
  SubSystem: Hn,
  Command: Fr,
  PORISValue: Qs,
  PORISValueString: na,
  PORISValueFloat: sr,
  PORISValueDoubleRange: sr,
  PORISValueDate: ra,
  PORISValueFilePath: aa,
  PORISMode: jn,
  PORISNode: Hn,
  PORISCmd: Fr
}, G0 = [
  "value",
  "value-string",
  "value-double-range",
  "value-date",
  "value-file-path"
], Q0 = "mode", Z0 = "sub-system", ew = "command";
function tt(e, t) {
  const n = e.getElementsByTagName(t);
  if (n.length > 0 && n[0].childNodes.length > 0) {
    const r = n[0].getAttribute("type");
    return r === "integer" ? parseInt(n[0].childNodes[0].nodeValue, 10) : r === "float" ? parseFloat(n[0].childNodes[0].nodeValue) : r === "timestamp" ? Date.parse(n[0].childNodes[0].nodeValue) : n[0].childNodes[0].nodeValue;
  } else
    return null;
}
function tw(e) {
  const t = e.getElementsByTagName("destinations"), n = [];
  if (t.length > 0) {
    const r = e.getElementsByTagName("destination");
    if (r.length > 0)
      for (const a of r) {
        const s = tp[a.getAttribute("type")], o = tt(a, "id");
        s && s != Fr && n.push({ type: s, id: o });
      }
  }
  return n.length > 0 ? n : null;
}
function nw(e) {
  const t = e.getElementsByTagName("commands");
  return t.length === 0 ? [] : Array.from(t[0].getElementsByTagName("command-ref")).map((n) => ({
    type: Fr,
    id: tt(n, "id")
  }));
}
function rw(e) {
  const t = e.getElementsByTagName("node-attributes"), n = [];
  if (t.length > 0) {
    const r = e.getElementsByTagName("node-attribute");
    if (r.length > 0)
      for (const a of r) {
        const s = tt(a, "content"), o = tt(a, "name");
        tt(a, "visibility") && n.push({ name: o, content: s });
      }
  }
  return n.length > 0 ? n : null;
}
function aw(e) {
  const t = e.getElementsByTagName("labels"), n = [];
  if (t.length > 0) {
    const r = e.getElementsByTagName("label");
    if (r.length > 0)
      for (const a of r) {
        const s = tt(a, "name");
        n.push(s);
      }
  }
  return n.length > 0 ? n[0] : null;
}
function Ts(e) {
  let t = tt(e, "id"), n = tt(e, "ident"), r = tt(e, "name"), a = tt(e, "node-type-id"), s = tp[tt(e, "type")], o = tw(e), l = nw(e), i = rw(e), c = aw(e);
  return {
    id: t,
    ident: n,
    name: r,
    nodeTypeId: a,
    type: s,
    destinations: o,
    commandReferences: l,
    nodeAttributes: i,
    label: c
  };
}
function sw(e, t) {
  const n = { values: [], modes: [], subsystems: [], commands: [] }, a = new DOMParser().parseFromString(t, "text/xml");
  for (const i of G0) {
    let c = a.getElementsByTagName(i);
    for (const u of c) {
      const d = Ts(u);
      d.parent = null;
      let p = tt(u, "value-formatter-id");
      d[p] = p;
      const y = d.type;
      if (y == sr) {
        let w = tt(u, "default-float"), h = tt(u, "rangemax"), k = tt(u, "rangemin");
        d.defaultFloat = w, d.rangemax = h, d.rangemin = k;
      } else if (y == na) {
        let w = tt(u, "default-string");
        d.defaultString = w;
      } else if (y == ra) {
        let w = tt(u, "default-date"), h = tt(u, "date-max"), k = tt(u, "date-min");
        d.defaultDate = w, d.datemax = h, d.datemin = k;
      } else if (y == aa) {
        let w = tt(u, "default-string"), h = tt(u, "file-description"), k = tt(u, "file-extension");
        d.defaultString = w, d.fileDescription = h, d.fileExtension = k;
      }
      n.values.push(d);
    }
  }
  const s = a.getElementsByTagName(Q0);
  for (const i of s) {
    const c = Ts(i);
    let u = tt(i, "default-mode-id"), d = tt(i, "default-value-id");
    c.defaultModeId = u, c.defaultValueId = d, n.modes.push(c);
  }
  const o = a.getElementsByTagName(ew);
  for (const i of o) {
    const c = Ts(i);
    n.commands.push(c);
  }
  const l = a.getElementsByTagName(Z0);
  for (const i of l) {
    const c = Ts(i);
    let u = tt(i, "default-mode-id");
    c.defaultModeId = u, n.subsystems.push(c);
  }
  return ep(n);
}
let np = !1;
function ow(e) {
  np = e;
}
function Cn(...e) {
  np && console.log(...e);
}
const xi = /* @__PURE__ */ $y("model", () => {
  const e = /* @__PURE__ */ se(null), t = /* @__PURE__ */ se([]), n = /* @__PURE__ */ se([]), r = /* @__PURE__ */ se([]), a = /* @__PURE__ */ se(), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se([]), l = /* @__PURE__ */ se({});
  function i($) {
    const { rootSubsystem: M } = $;
    t.value = $.values, n.value = $.modes, r.value = $.subsystems, a.value = M, o.value = [], l.value = {}, M && m(M);
  }
  function c($) {
    u(`/models/${$}.xml`);
  }
  function u($) {
    p(q0($));
  }
  function d($) {
    p(Promise.resolve($));
  }
  function p($) {
    s.value = !0, $.then((M) => {
      e.value = M, i(sw(null, M));
    }).finally(() => {
      s.value = !1;
    });
  }
  function y($) {
    const M = J0($);
    e.value = null, i(M);
  }
  function w($) {
    return t.value.find((M) => M.id == $);
  }
  function h($) {
    return n.value.find((M) => M.id == $);
  }
  function k($) {
    return r.value.find((M) => M.id == $);
  }
  function D($, M, X) {
    $.validModes = X;
    let F = null;
    X.length > 0 ? M != null && X.includes(M) ? F = M : $.parent == null && X.includes($.defaultMode) ? F = $.defaultMode : F = X[0] : F = $.unknownMode || null;
    const x = $.currentMode !== F;
    return $.currentMode = F, $.candidateMode = F, o.value[`${$.id}`] = F, H($, F), $.hasSubsystems && $.subsystemsNodes.forEach((V) => {
      b(V, V.currentMode, F);
    }), x && Cn(`PORIS mode changed for ${$.name}: ${(F == null ? void 0 : F.name) || "none"}`), F;
  }
  function T($, M) {
    Cn(`setValidMode_ ${$.name} ${M == null ? void 0 : M.name}, NOT using supermode`);
    let X = U($);
    return Cn(`   setValidMode validModes len ${X.length}`, X), D($, M, X);
  }
  function m($, M) {
    mn();
    let X;
    try {
      X = T($, M);
    } finally {
      um();
    }
    return Xi(o), Xi(l), X;
  }
  function b($, M, X) {
    const F = new Set($.modesNodes.map((V) => V.id));
    let x = (X.modesNodes || []).filter(
      (V) => F.has(V.id)
    );
    return Cn(`   setValidMode validModes  len ${x.length}`, x), D($, M, x);
  }
  function W($) {
    const M = o.value.reduce((X, F) => $.includes(F.id) ? F : X, null);
    return M || $[0];
  }
  function U($) {
    if ($.parent != null && $.parent.currentMode != null) {
      Cn(`parent: ${$.parent.name}`), Cn(`parent mode: ${$.parent.currentMode.name}`), Cn("parent.mode.submodes:", $.parent.currentMode.modesNodes);
      const M = new Set($.modesNodes.map((X) => X.id));
      return ($.parent.currentMode.modesNodes || []).filter(
        (X) => M.has(X.id)
      );
    } else return $.parent != null ? [] : $.modesNodes;
  }
  function A($) {
    return U($).length > 0;
  }
  function R($, M, X) {
    l.value[`${$.id}`] = { value: M, data: X };
  }
  function L($) {
    var M;
    for (const X of $ || []) {
      const F = k(X.node_id);
      if (!F) continue;
      const x = String(X.mode_id || "").startsWith("unknown:") ? F.unknownMode : h(X.mode_id), V = F.getValidModes();
      if (x && (V.includes(x) || x === F.unknownMode && V.length === 0) && m(F, x), X.value_id != null) {
        const v = w(X.value_id), J = ((M = F.currentMode) == null ? void 0 : M.valuesNodes) || [];
        v && J.some((le) => le.id == v.id) && R(F, v, X.data);
      }
    }
  }
  function H($, M, X = null) {
    const F = l.value[`${$.id}`] || {};
    if (!(M != null && M.hasValues))
      return R($, null, null), { value: null, data: null };
    const x = M.valuesNodes || [];
    if (x.length === 0)
      return R($, null, null), { value: null, data: null };
    const V = x.find((le) => {
      var me;
      return le.id === ((me = M.defaultValue) == null ? void 0 : me.id);
    }) || x[0];
    let v = x.find((le) => {
      var me;
      return le.id === ((me = X || F.value) == null ? void 0 : me.id);
    }) || V, J = F.data;
    return v.type === sr ? (typeof J != "number" || !Number.isFinite(J) || J < Number(v.rangemin) || J > Number(v.rangemax)) && (J = Number(v.defaultFloat)) : v.type === na || v.type === aa ? typeof J != "string" && (J = v.defaultString || "") : v.type === ra && J == null && (J = v.defaultDate), R($, v, J), { value: v, data: J };
  }
  return {
    xmlModel: e,
    rootSubsystem: a,
    isLoading: s,
    currentModes: o,
    systemValues: l,
    loadModel: c,
    loadModelURL: u,
    loadModelXML: d,
    loadModelData: y,
    getValue: w,
    getMode: h,
    getSubsystem: k,
    getCurrentMode: W,
    setValidMode: m,
    getValidObjModes: U,
    hasValidObjModes: A,
    getSystemValue: H,
    setSystemValue: R,
    applyRuntimeState: L
  };
}), lw = ["disabled"], iw = ["value"], rp = {
  __name: "ModeSelector",
  props: /* @__PURE__ */ js({
    modes: {
      type: Array,
      required: !0
    }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Us(e, "modelValue"), n = e, r = /* @__PURE__ */ se(n.modes);
    return ze(
      () => n.modes,
      (a) => {
        r.value = a;
      }
    ), (a, s) => Vn((Y(), Z("select", {
      "onUpdate:modelValue": s[0] || (s[0] = (o) => t.value = o),
      disabled: r.value.length < 2
    }, [
      (Y(!0), Z(Te, null, Ye(r.value, (o) => (Y(), Z("option", {
        key: o.id,
        value: o
      }, Fe(o.label || o.name), 9, iw))), 128))
    ], 8, lw)), [
      [Zd, t.value]
    ]);
  }
}, Mo = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, a] of t)
    n[r] = a;
  return n;
}, uw = ["min", "max", "step", "aria-label", "aria-expanded"], cw = ["onKeydown"], dw = ["min", "max", "step", "aria-label"], fw = {
  class: "poris-numeric-slider-limits",
  "aria-hidden": "true"
}, pw = {
  __name: "NumericRangeInput",
  props: /* @__PURE__ */ js({
    min: { type: [Number, String], required: !0 },
    max: { type: [Number, String], required: !0 },
    step: { type: [Number, String], default: 0.01 },
    label: { type: String, default: "Value" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ js(["focus", "blur", "keydown"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, r = t, a = Us(e, "modelValue"), s = /* @__PURE__ */ se(null), o = /* @__PURE__ */ se(null), l = /* @__PURE__ */ se(!1), i = /* @__PURE__ */ se({}), c = oe(
      () => Number.isFinite(Number(n.min)) && Number.isFinite(Number(n.max)) && Number(n.min) < Number(n.max)
    ), u = oe({
      get() {
        const m = a.value === "" ? NaN : Number(a.value);
        return Number.isFinite(m) ? Math.min(Number(n.max), Math.max(Number(n.min), m)) : Number(n.min);
      },
      set(m) {
        a.value = Number(m);
      }
    });
    function d() {
      var A;
      if (!l.value || !s.value) return;
      const m = s.value.getBoundingClientRect(), b = Math.min(260, Math.max(0, window.innerWidth - 16)), W = ((A = o.value) == null ? void 0 : A.offsetHeight) || 64, U = m.bottom + W + 6 <= window.innerHeight ? m.bottom + 6 : Math.max(8, m.top - W - 6);
      i.value = {
        position: "fixed",
        width: `${b}px`,
        top: `${U}px`,
        left: `${Math.max(8, Math.min(m.left, window.innerWidth - b - 8))}px`
      };
    }
    function p(m) {
      l.value = c.value, d(), Et(d), r("focus", m);
    }
    function y(m) {
      var b;
      return m && (s.value === m || ((b = o.value) == null ? void 0 : b.contains(m)));
    }
    function w(m) {
      y(m.relatedTarget) || (l.value = !1);
    }
    function h(m) {
      r("blur", m), w(m);
    }
    function k(m) {
      m.key === "Escape" && (l.value = !1, m.stopPropagation()), r("keydown", m);
    }
    function D() {
      var m;
      (m = s.value) == null || m.focus(), l.value = !1;
    }
    function T(m) {
      y(m.target) || (l.value = !1);
    }
    return ze(
      l,
      (m) => {
        const b = m ? "addEventListener" : "removeEventListener";
        window[b]("resize", d), window[b]("scroll", d, !0), document[b]("pointerdown", T, !0);
      },
      { flush: "sync" }
    ), ze(
      () => [n.min, n.max],
      () => {
        l.value = !1;
      }
    ), bo(() => {
      window.removeEventListener("resize", d), window.removeEventListener("scroll", d, !0), document.removeEventListener("pointerdown", T, !0);
    }), (m, b) => (Y(), Z(Te, null, [
      Vn(Se("input", {
        ref_key: "numberInput",
        ref: s,
        "onUpdate:modelValue": b[0] || (b[0] = (W) => a.value = W),
        class: "numberPicker",
        type: "number",
        min: e.min,
        max: e.max,
        step: e.step,
        "aria-label": e.label,
        "aria-expanded": l.value,
        onFocus: p,
        onBlur: h,
        onKeydown: k
      }, null, 40, uw), [
        [
          Nl,
          a.value,
          void 0,
          { number: !0 }
        ]
      ]),
      (Y(), Ee(pd, { to: "body" }, [
        l.value && c.value ? (Y(), Z("div", {
          key: 0,
          ref_key: "popup",
          ref: o,
          class: "poris-numeric-slider",
          style: Pt(i.value),
          onFocusout: w,
          onKeydown: ef(ta(D, ["stop", "prevent"]), ["esc"])
        }, [
          Vn(Se("input", {
            "onUpdate:modelValue": b[1] || (b[1] = (W) => u.value = W),
            type: "range",
            min: e.min,
            max: e.max,
            step: e.step,
            "aria-label": e.label
          }, null, 8, dw), [
            [
              Nl,
              u.value,
              void 0,
              { number: !0 }
            ]
          ]),
          Se("div", fw, [
            Se("span", null, Fe(e.min), 1),
            Se("span", null, Fe(e.max), 1)
          ])
        ], 44, cw)) : ae("", !0)
      ]))
    ], 64));
  }
}, mw = /* @__PURE__ */ Mo(pw, [["__scopeId", "data-v-8cb8cdb4"]]);
function ke(e) {
  const t = Object.prototype.toString.call(e);
  return e instanceof Date || typeof e == "object" && t === "[object Date]" ? new e.constructor(+e) : typeof e == "number" || t === "[object Number]" || typeof e == "string" || t === "[object String]" ? new Date(e) : /* @__PURE__ */ new Date(NaN);
}
function je(e, t) {
  return e instanceof Date ? new e.constructor(t) : new Date(t);
}
function dn(e, t) {
  const n = ke(e);
  return isNaN(t) ? je(e, NaN) : (t && n.setDate(n.getDate() + t), n);
}
function pn(e, t) {
  const n = ke(e);
  if (isNaN(t)) return je(e, NaN);
  if (!t)
    return n;
  const r = n.getDate(), a = je(e, n.getTime());
  a.setMonth(n.getMonth() + t + 1, 0);
  const s = a.getDate();
  return r >= s ? a : (n.setFullYear(
    a.getFullYear(),
    a.getMonth(),
    r
  ), n);
}
function ap(e, t) {
  const {
    years: n = 0,
    months: r = 0,
    weeks: a = 0,
    days: s = 0,
    hours: o = 0,
    minutes: l = 0,
    seconds: i = 0
  } = t, c = ke(e), u = r || n ? pn(c, r + n * 12) : c, d = s || a ? dn(u, s + a * 7) : u, p = l + o * 60, w = (i + p * 60) * 1e3;
  return je(e, d.getTime() + w);
}
function hw(e, t) {
  const n = +ke(e);
  return je(e, n + t);
}
const sp = 6048e5, yw = 864e5, vw = 6e4, op = 36e5, gw = 1e3;
function bw(e, t) {
  return hw(e, t * op);
}
let ww = {};
function Hr() {
  return ww;
}
function yn(e, t) {
  var l, i, c, u;
  const n = Hr(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((i = (l = t == null ? void 0 : t.locale) == null ? void 0 : l.options) == null ? void 0 : i.weekStartsOn) ?? n.weekStartsOn ?? ((u = (c = n.locale) == null ? void 0 : c.options) == null ? void 0 : u.weekStartsOn) ?? 0, a = ke(e), s = a.getDay(), o = (s < r ? 7 : 0) + s - r;
  return a.setDate(a.getDate() - o), a.setHours(0, 0, 0, 0), a;
}
function sa(e) {
  return yn(e, { weekStartsOn: 1 });
}
function lp(e) {
  const t = ke(e), n = t.getFullYear(), r = je(e, 0);
  r.setFullYear(n + 1, 0, 4), r.setHours(0, 0, 0, 0);
  const a = sa(r), s = je(e, 0);
  s.setFullYear(n, 0, 4), s.setHours(0, 0, 0, 0);
  const o = sa(s);
  return t.getTime() >= a.getTime() ? n + 1 : t.getTime() >= o.getTime() ? n : n - 1;
}
function fc(e) {
  const t = ke(e);
  return t.setHours(0, 0, 0, 0), t;
}
function no(e) {
  const t = ke(e), n = new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
  return n.setUTCFullYear(t.getFullYear()), +e - +n;
}
function ip(e, t) {
  const n = fc(e), r = fc(t), a = +n - no(n), s = +r - no(r);
  return Math.round((a - s) / yw);
}
function _w(e) {
  const t = lp(e), n = je(e, 0);
  return n.setFullYear(t, 0, 4), n.setHours(0, 0, 0, 0), sa(n);
}
function xw(e, t) {
  const n = t * 3;
  return pn(e, n);
}
function Ti(e, t) {
  return pn(e, t * 12);
}
function pc(e, t) {
  const n = ke(e), r = ke(t), a = n.getTime() - r.getTime();
  return a < 0 ? -1 : a > 0 ? 1 : a;
}
function up(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Ba(e) {
  if (!up(e) && typeof e != "number")
    return !1;
  const t = ke(e);
  return !isNaN(Number(t));
}
function mc(e) {
  const t = ke(e);
  return Math.trunc(t.getMonth() / 3) + 1;
}
function Tw(e, t) {
  const n = ke(e), r = ke(t);
  return n.getFullYear() - r.getFullYear();
}
function Sw(e, t) {
  const n = ke(e), r = ke(t), a = pc(n, r), s = Math.abs(Tw(n, r));
  n.setFullYear(1584), r.setFullYear(1584);
  const o = pc(n, r) === -a, l = a * (s - +o);
  return l === 0 ? 0 : l;
}
function cp(e, t) {
  const n = ke(e.start), r = ke(e.end);
  let a = +n > +r;
  const s = a ? +n : +r, o = a ? r : n;
  o.setHours(0, 0, 0, 0);
  let l = 1;
  const i = [];
  for (; +o <= s; )
    i.push(ke(o)), o.setDate(o.getDate() + l), o.setHours(0, 0, 0, 0);
  return a ? i.reverse() : i;
}
function Mr(e) {
  const t = ke(e), n = t.getMonth(), r = n - n % 3;
  return t.setMonth(r, 1), t.setHours(0, 0, 0, 0), t;
}
function kw(e, t) {
  const n = ke(e.start), r = ke(e.end);
  let a = +n > +r;
  const s = a ? +Mr(n) : +Mr(r);
  let o = Mr(a ? r : n), l = 1;
  const i = [];
  for (; +o <= s; )
    i.push(ke(o)), o = xw(o, l);
  return a ? i.reverse() : i;
}
function Ow(e) {
  const t = ke(e);
  return t.setDate(1), t.setHours(0, 0, 0, 0), t;
}
function dp(e) {
  const t = ke(e), n = t.getFullYear();
  return t.setFullYear(n + 1, 0, 0), t.setHours(23, 59, 59, 999), t;
}
function Qa(e) {
  const t = ke(e), n = je(e, 0);
  return n.setFullYear(t.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function fp(e, t) {
  var l, i, c, u;
  const n = Hr(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((i = (l = t == null ? void 0 : t.locale) == null ? void 0 : l.options) == null ? void 0 : i.weekStartsOn) ?? n.weekStartsOn ?? ((u = (c = n.locale) == null ? void 0 : c.options) == null ? void 0 : u.weekStartsOn) ?? 0, a = ke(e), s = a.getDay(), o = (s < r ? -7 : 0) + 6 - (s - r);
  return a.setDate(a.getDate() + o), a.setHours(23, 59, 59, 999), a;
}
function hc(e) {
  const t = ke(e), n = t.getMonth(), r = n - n % 3 + 3;
  return t.setMonth(r, 0), t.setHours(23, 59, 59, 999), t;
}
const Pw = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, Aw = (e, t, n) => {
  let r;
  const a = Pw[e];
  return typeof a == "string" ? r = a : t === 1 ? r = a.one : r = a.other.replace("{{count}}", t.toString()), n != null && n.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function cl(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const Mw = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, Ew = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, Dw = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Rw = {
  date: cl({
    formats: Mw,
    defaultWidth: "full"
  }),
  time: cl({
    formats: Ew,
    defaultWidth: "full"
  }),
  dateTime: cl({
    formats: Dw,
    defaultWidth: "full"
  })
}, Cw = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, Nw = (e, t, n, r) => Cw[e];
function ka(e) {
  return (t, n) => {
    const r = n != null && n.context ? String(n.context) : "standalone";
    let a;
    if (r === "formatting" && e.formattingValues) {
      const o = e.defaultFormattingWidth || e.defaultWidth, l = n != null && n.width ? String(n.width) : o;
      a = e.formattingValues[l] || e.formattingValues[o];
    } else {
      const o = e.defaultWidth, l = n != null && n.width ? String(n.width) : e.defaultWidth;
      a = e.values[l] || e.values[o];
    }
    const s = e.argumentCallback ? e.argumentCallback(t) : t;
    return a[s];
  };
}
const $w = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, Iw = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, Fw = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, Lw = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, Vw = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, Bw = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, jw = (e, t) => {
  const n = Number(e), r = n % 100;
  if (r > 20 || r < 10)
    switch (r % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd";
    }
  return n + "th";
}, Hw = {
  ordinalNumber: jw,
  era: ka({
    values: $w,
    defaultWidth: "wide"
  }),
  quarter: ka({
    values: Iw,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: ka({
    values: Fw,
    defaultWidth: "wide"
  }),
  day: ka({
    values: Lw,
    defaultWidth: "wide"
  }),
  dayPeriod: ka({
    values: Vw,
    defaultWidth: "wide",
    formattingValues: Bw,
    defaultFormattingWidth: "wide"
  })
};
function Oa(e) {
  return (t, n = {}) => {
    const r = n.width, a = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], s = t.match(a);
    if (!s)
      return null;
    const o = s[0], l = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], i = Array.isArray(l) ? Yw(l, (d) => d.test(o)) : (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      Uw(l, (d) => d.test(o))
    );
    let c;
    c = e.valueCallback ? e.valueCallback(i) : i, c = n.valueCallback ? (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- I challange you to fix the type
      n.valueCallback(c)
    ) : c;
    const u = t.slice(o.length);
    return { value: c, rest: u };
  };
}
function Uw(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function Yw(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function qw(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern);
    if (!r) return null;
    const a = r[0], s = t.match(e.parsePattern);
    if (!s) return null;
    let o = e.valueCallback ? e.valueCallback(s[0]) : s[0];
    o = n.valueCallback ? n.valueCallback(o) : o;
    const l = t.slice(a.length);
    return { value: o, rest: l };
  };
}
const Ww = /^(\d+)(th|st|nd|rd)?/i, zw = /\d+/i, Kw = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, Xw = {
  any: [/^b/i, /^(a|c)/i]
}, Jw = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, Gw = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, Qw = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, Zw = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, e_ = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, t_ = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, n_ = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, r_ = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, a_ = {
  ordinalNumber: qw({
    matchPattern: Ww,
    parsePattern: zw,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: Oa({
    matchPatterns: Kw,
    defaultMatchWidth: "wide",
    parsePatterns: Xw,
    defaultParseWidth: "any"
  }),
  quarter: Oa({
    matchPatterns: Jw,
    defaultMatchWidth: "wide",
    parsePatterns: Gw,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: Oa({
    matchPatterns: Qw,
    defaultMatchWidth: "wide",
    parsePatterns: Zw,
    defaultParseWidth: "any"
  }),
  day: Oa({
    matchPatterns: e_,
    defaultMatchWidth: "wide",
    parsePatterns: t_,
    defaultParseWidth: "any"
  }),
  dayPeriod: Oa({
    matchPatterns: n_,
    defaultMatchWidth: "any",
    parsePatterns: r_,
    defaultParseWidth: "any"
  })
}, pp = {
  code: "en-US",
  formatDistance: Aw,
  formatLong: Rw,
  formatRelative: Nw,
  localize: Hw,
  match: a_,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function s_(e) {
  const t = ke(e);
  return ip(t, Qa(t)) + 1;
}
function Si(e) {
  const t = ke(e), n = +sa(t) - +_w(t);
  return Math.round(n / sp) + 1;
}
function ki(e, t) {
  var u, d, p, y;
  const n = ke(e), r = n.getFullYear(), a = Hr(), s = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((d = (u = t == null ? void 0 : t.locale) == null ? void 0 : u.options) == null ? void 0 : d.firstWeekContainsDate) ?? a.firstWeekContainsDate ?? ((y = (p = a.locale) == null ? void 0 : p.options) == null ? void 0 : y.firstWeekContainsDate) ?? 1, o = je(e, 0);
  o.setFullYear(r + 1, 0, s), o.setHours(0, 0, 0, 0);
  const l = yn(o, t), i = je(e, 0);
  i.setFullYear(r, 0, s), i.setHours(0, 0, 0, 0);
  const c = yn(i, t);
  return n.getTime() >= l.getTime() ? r + 1 : n.getTime() >= c.getTime() ? r : r - 1;
}
function o_(e, t) {
  var l, i, c, u;
  const n = Hr(), r = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((i = (l = t == null ? void 0 : t.locale) == null ? void 0 : l.options) == null ? void 0 : i.firstWeekContainsDate) ?? n.firstWeekContainsDate ?? ((u = (c = n.locale) == null ? void 0 : c.options) == null ? void 0 : u.firstWeekContainsDate) ?? 1, a = ki(e, t), s = je(e, 0);
  return s.setFullYear(a, 0, r), s.setHours(0, 0, 0, 0), yn(s, t);
}
function Oi(e, t) {
  const n = ke(e), r = +yn(n, t) - +o_(n, t);
  return Math.round(r / sp) + 1;
}
function We(e, t) {
  const n = e < 0 ? "-" : "", r = Math.abs(e).toString().padStart(t, "0");
  return n + r;
}
const Gn = {
  // Year
  y(e, t) {
    const n = e.getFullYear(), r = n > 0 ? n : 1 - n;
    return We(t === "yy" ? r % 100 : r, t.length);
  },
  // Month
  M(e, t) {
    const n = e.getMonth();
    return t === "M" ? String(n + 1) : We(n + 1, 2);
  },
  // Day of the month
  d(e, t) {
    return We(e.getDate(), t.length);
  },
  // AM or PM
  a(e, t) {
    const n = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.toUpperCase();
      case "aaa":
        return n;
      case "aaaaa":
        return n[0];
      case "aaaa":
      default:
        return n === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(e, t) {
    return We(e.getHours() % 12 || 12, t.length);
  },
  // Hour [0-23]
  H(e, t) {
    return We(e.getHours(), t.length);
  },
  // Minute
  m(e, t) {
    return We(e.getMinutes(), t.length);
  },
  // Second
  s(e, t) {
    return We(e.getSeconds(), t.length);
  },
  // Fraction of second
  S(e, t) {
    const n = t.length, r = e.getMilliseconds(), a = Math.trunc(
      r * Math.pow(10, n - 3)
    );
    return We(a, t.length);
  }
}, Kr = {
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
}, yc = {
  // Era
  G: function(e, t, n) {
    const r = e.getFullYear() > 0 ? 1 : 0;
    switch (t) {
      case "G":
      case "GG":
      case "GGG":
        return n.era(r, { width: "abbreviated" });
      case "GGGGG":
        return n.era(r, { width: "narrow" });
      case "GGGG":
      default:
        return n.era(r, { width: "wide" });
    }
  },
  // Year
  y: function(e, t, n) {
    if (t === "yo") {
      const r = e.getFullYear(), a = r > 0 ? r : 1 - r;
      return n.ordinalNumber(a, { unit: "year" });
    }
    return Gn.y(e, t);
  },
  // Local week-numbering year
  Y: function(e, t, n, r) {
    const a = ki(e, r), s = a > 0 ? a : 1 - a;
    if (t === "YY") {
      const o = s % 100;
      return We(o, 2);
    }
    return t === "Yo" ? n.ordinalNumber(s, { unit: "year" }) : We(s, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const n = lp(e);
    return We(n, t.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(e, t) {
    const n = e.getFullYear();
    return We(n, t.length);
  },
  // Quarter
  Q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      case "Q":
        return String(r);
      case "QQ":
        return We(r, 2);
      case "Qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      case "QQQ":
        return n.quarter(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "QQQQQ":
        return n.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return n.quarter(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      case "q":
        return String(r);
      case "qq":
        return We(r, 2);
      case "qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      case "qqq":
        return n.quarter(r, {
          width: "abbreviated",
          context: "standalone"
        });
      case "qqqqq":
        return n.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return n.quarter(r, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      case "M":
      case "MM":
        return Gn.M(e, t);
      case "Mo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      case "MMM":
        return n.month(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "MMMMM":
        return n.month(r, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return n.month(r, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      case "L":
        return String(r + 1);
      case "LL":
        return We(r + 1, 2);
      case "Lo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      case "LLL":
        return n.month(r, {
          width: "abbreviated",
          context: "standalone"
        });
      case "LLLLL":
        return n.month(r, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return n.month(r, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(e, t, n, r) {
    const a = Oi(e, r);
    return t === "wo" ? n.ordinalNumber(a, { unit: "week" }) : We(a, t.length);
  },
  // ISO week of year
  I: function(e, t, n) {
    const r = Si(e);
    return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : We(r, t.length);
  },
  // Day of the month
  d: function(e, t, n) {
    return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : Gn.d(e, t);
  },
  // Day of year
  D: function(e, t, n) {
    const r = s_(e);
    return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : We(r, t.length);
  },
  // Day of week
  E: function(e, t, n) {
    const r = e.getDay();
    switch (t) {
      case "E":
      case "EE":
      case "EEE":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "EEEEE":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      case "EEEE":
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(e, t, n, r) {
    const a = e.getDay(), s = (a - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      case "e":
        return String(s);
      case "ee":
        return We(s, 2);
      case "eo":
        return n.ordinalNumber(s, { unit: "day" });
      case "eee":
        return n.day(a, {
          width: "abbreviated",
          context: "formatting"
        });
      case "eeeee":
        return n.day(a, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return n.day(a, {
          width: "short",
          context: "formatting"
        });
      case "eeee":
      default:
        return n.day(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(e, t, n, r) {
    const a = e.getDay(), s = (a - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      case "c":
        return String(s);
      case "cc":
        return We(s, t.length);
      case "co":
        return n.ordinalNumber(s, { unit: "day" });
      case "ccc":
        return n.day(a, {
          width: "abbreviated",
          context: "standalone"
        });
      case "ccccc":
        return n.day(a, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return n.day(a, {
          width: "short",
          context: "standalone"
        });
      case "cccc":
      default:
        return n.day(a, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(e, t, n) {
    const r = e.getDay(), a = r === 0 ? 7 : r;
    switch (t) {
      case "i":
        return String(a);
      case "ii":
        return We(a, t.length);
      case "io":
        return n.ordinalNumber(a, { unit: "day" });
      case "iii":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      case "iiiii":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      case "iiiiii":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      case "iiii":
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(e, t, n) {
    const a = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.dayPeriod(a, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return n.dayPeriod(a, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return n.dayPeriod(a, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return n.dayPeriod(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(e, t, n) {
    const r = e.getHours();
    let a;
    switch (r === 12 ? a = Kr.noon : r === 0 ? a = Kr.midnight : a = r / 12 >= 1 ? "pm" : "am", t) {
      case "b":
      case "bb":
        return n.dayPeriod(a, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return n.dayPeriod(a, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return n.dayPeriod(a, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return n.dayPeriod(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(e, t, n) {
    const r = e.getHours();
    let a;
    switch (r >= 17 ? a = Kr.evening : r >= 12 ? a = Kr.afternoon : r >= 4 ? a = Kr.morning : a = Kr.night, t) {
      case "B":
      case "BB":
      case "BBB":
        return n.dayPeriod(a, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return n.dayPeriod(a, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return n.dayPeriod(a, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(e, t, n) {
    if (t === "ho") {
      let r = e.getHours() % 12;
      return r === 0 && (r = 12), n.ordinalNumber(r, { unit: "hour" });
    }
    return Gn.h(e, t);
  },
  // Hour [0-23]
  H: function(e, t, n) {
    return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : Gn.H(e, t);
  },
  // Hour [0-11]
  K: function(e, t, n) {
    const r = e.getHours() % 12;
    return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : We(r, t.length);
  },
  // Hour [1-24]
  k: function(e, t, n) {
    let r = e.getHours();
    return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : We(r, t.length);
  },
  // Minute
  m: function(e, t, n) {
    return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : Gn.m(e, t);
  },
  // Second
  s: function(e, t, n) {
    return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : Gn.s(e, t);
  },
  // Fraction of second
  S: function(e, t) {
    return Gn.S(e, t);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(e, t, n) {
    const r = e.getTimezoneOffset();
    if (r === 0)
      return "Z";
    switch (t) {
      case "X":
        return gc(r);
      case "XXXX":
      case "XX":
        return _r(r);
      case "XXXXX":
      case "XXX":
      default:
        return _r(r, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      case "x":
        return gc(r);
      case "xxxx":
      case "xx":
        return _r(r);
      case "xxxxx":
      case "xxx":
      default:
        return _r(r, ":");
    }
  },
  // Timezone (GMT)
  O: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + vc(r, ":");
      case "OOOO":
      default:
        return "GMT" + _r(r, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + vc(r, ":");
      case "zzzz":
      default:
        return "GMT" + _r(r, ":");
    }
  },
  // Seconds timestamp
  t: function(e, t, n) {
    const r = Math.trunc(e.getTime() / 1e3);
    return We(r, t.length);
  },
  // Milliseconds timestamp
  T: function(e, t, n) {
    const r = e.getTime();
    return We(r, t.length);
  }
};
function vc(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), a = Math.trunc(r / 60), s = r % 60;
  return s === 0 ? n + String(a) : n + String(a) + t + We(s, 2);
}
function gc(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + We(Math.abs(e) / 60, 2) : _r(e, t);
}
function _r(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), a = We(Math.trunc(r / 60), 2), s = We(r % 60, 2);
  return n + a + t + s;
}
const bc = (e, t) => {
  switch (e) {
    case "P":
      return t.date({ width: "short" });
    case "PP":
      return t.date({ width: "medium" });
    case "PPP":
      return t.date({ width: "long" });
    case "PPPP":
    default:
      return t.date({ width: "full" });
  }
}, mp = (e, t) => {
  switch (e) {
    case "p":
      return t.time({ width: "short" });
    case "pp":
      return t.time({ width: "medium" });
    case "ppp":
      return t.time({ width: "long" });
    case "pppp":
    default:
      return t.time({ width: "full" });
  }
}, l_ = (e, t) => {
  const n = e.match(/(P+)(p+)?/) || [], r = n[1], a = n[2];
  if (!a)
    return bc(e, t);
  let s;
  switch (r) {
    case "P":
      s = t.dateTime({ width: "short" });
      break;
    case "PP":
      s = t.dateTime({ width: "medium" });
      break;
    case "PPP":
      s = t.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      s = t.dateTime({ width: "full" });
      break;
  }
  return s.replace("{{date}}", bc(r, t)).replace("{{time}}", mp(a, t));
}, Ul = {
  p: mp,
  P: l_
}, i_ = /^D+$/, u_ = /^Y+$/, c_ = ["D", "DD", "YY", "YYYY"];
function hp(e) {
  return i_.test(e);
}
function yp(e) {
  return u_.test(e);
}
function Yl(e, t, n) {
  const r = d_(e, t, n);
  if (console.warn(r), c_.includes(e)) throw new RangeError(r);
}
function d_(e, t, n) {
  const r = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const f_ = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, p_ = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, m_ = /^'([^]*?)'?$/, h_ = /''/g, y_ = /[a-zA-Z]/;
function Pn(e, t, n) {
  var u, d, p, y, w, h, k, D;
  const r = Hr(), a = (n == null ? void 0 : n.locale) ?? r.locale ?? pp, s = (n == null ? void 0 : n.firstWeekContainsDate) ?? ((d = (u = n == null ? void 0 : n.locale) == null ? void 0 : u.options) == null ? void 0 : d.firstWeekContainsDate) ?? r.firstWeekContainsDate ?? ((y = (p = r.locale) == null ? void 0 : p.options) == null ? void 0 : y.firstWeekContainsDate) ?? 1, o = (n == null ? void 0 : n.weekStartsOn) ?? ((h = (w = n == null ? void 0 : n.locale) == null ? void 0 : w.options) == null ? void 0 : h.weekStartsOn) ?? r.weekStartsOn ?? ((D = (k = r.locale) == null ? void 0 : k.options) == null ? void 0 : D.weekStartsOn) ?? 0, l = ke(e);
  if (!Ba(l))
    throw new RangeError("Invalid time value");
  let i = t.match(p_).map((T) => {
    const m = T[0];
    if (m === "p" || m === "P") {
      const b = Ul[m];
      return b(T, a.formatLong);
    }
    return T;
  }).join("").match(f_).map((T) => {
    if (T === "''")
      return { isToken: !1, value: "'" };
    const m = T[0];
    if (m === "'")
      return { isToken: !1, value: v_(T) };
    if (yc[m])
      return { isToken: !0, value: T };
    if (m.match(y_))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + m + "`"
      );
    return { isToken: !1, value: T };
  });
  a.localize.preprocessor && (i = a.localize.preprocessor(l, i));
  const c = {
    firstWeekContainsDate: s,
    weekStartsOn: o,
    locale: a
  };
  return i.map((T) => {
    if (!T.isToken) return T.value;
    const m = T.value;
    (!(n != null && n.useAdditionalWeekYearTokens) && yp(m) || !(n != null && n.useAdditionalDayOfYearTokens) && hp(m)) && Yl(m, t, String(e));
    const b = yc[m[0]];
    return b(l, m, a.localize, c);
  }).join("");
}
function v_(e) {
  const t = e.match(m_);
  return t ? t[1].replace(h_, "'") : e;
}
function g_(e) {
  return ke(e).getDay();
}
function b_(e) {
  const t = ke(e), n = t.getFullYear(), r = t.getMonth(), a = je(e, 0);
  return a.setFullYear(n, r + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
function w_() {
  return Object.assign({}, Hr());
}
function qn(e) {
  return ke(e).getHours();
}
function __(e) {
  let n = ke(e).getDay();
  return n === 0 && (n = 7), n;
}
function fr(e) {
  return ke(e).getMinutes();
}
function $e(e) {
  return ke(e).getMonth();
}
function oa(e) {
  return ke(e).getSeconds();
}
function Me(e) {
  return ke(e).getFullYear();
}
function la(e, t) {
  const n = ke(e), r = ke(t);
  return n.getTime() > r.getTime();
}
function Za(e, t) {
  const n = ke(e), r = ke(t);
  return +n < +r;
}
function Qr(e, t) {
  const n = ke(e), r = ke(t);
  return +n == +r;
}
function x_(e, t) {
  const n = t instanceof Date ? je(t, 0) : new t(0);
  return n.setFullYear(
    e.getFullYear(),
    e.getMonth(),
    e.getDate()
  ), n.setHours(
    e.getHours(),
    e.getMinutes(),
    e.getSeconds(),
    e.getMilliseconds()
  ), n;
}
const T_ = 10;
class vp {
  constructor() {
    be(this, "subPriority", 0);
  }
  validate(t, n) {
    return !0;
  }
}
class S_ extends vp {
  constructor(t, n, r, a, s) {
    super(), this.value = t, this.validateValue = n, this.setValue = r, this.priority = a, s && (this.subPriority = s);
  }
  validate(t, n) {
    return this.validateValue(t, this.value, n);
  }
  set(t, n, r) {
    return this.setValue(t, n, this.value, r);
  }
}
class k_ extends vp {
  constructor() {
    super(...arguments);
    be(this, "priority", T_);
    be(this, "subPriority", -1);
  }
  set(n, r) {
    return r.timestampIsSet ? n : je(n, x_(n, Date));
  }
}
class Ue {
  run(t, n, r, a) {
    const s = this.parse(t, n, r, a);
    return s ? {
      setter: new S_(
        s.value,
        this.validate,
        this.set,
        this.priority,
        this.subPriority
      ),
      rest: s.rest
    } : null;
  }
  validate(t, n, r) {
    return !0;
  }
}
class O_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 140);
    be(this, "incompatibleTokens", ["R", "u", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "G":
      case "GG":
      case "GGG":
        return a.era(n, { width: "abbreviated" }) || a.era(n, { width: "narrow" });
      case "GGGGG":
        return a.era(n, { width: "narrow" });
      case "GGGG":
      default:
        return a.era(n, { width: "wide" }) || a.era(n, { width: "abbreviated" }) || a.era(n, { width: "narrow" });
    }
  }
  set(n, r, a) {
    return r.era = a, n.setFullYear(a, 0, 1), n.setHours(0, 0, 0, 0), n;
  }
}
const mt = {
  month: /^(1[0-2]|0?\d)/,
  // 0 to 12
  date: /^(3[0-1]|[0-2]?\d)/,
  // 0 to 31
  dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
  // 0 to 366
  week: /^(5[0-3]|[0-4]?\d)/,
  // 0 to 53
  hour23h: /^(2[0-3]|[0-1]?\d)/,
  // 0 to 23
  hour24h: /^(2[0-4]|[0-1]?\d)/,
  // 0 to 24
  hour11h: /^(1[0-1]|0?\d)/,
  // 0 to 11
  hour12h: /^(1[0-2]|0?\d)/,
  // 0 to 12
  minute: /^[0-5]?\d/,
  // 0 to 59
  second: /^[0-5]?\d/,
  // 0 to 59
  singleDigit: /^\d/,
  // 0 to 9
  twoDigits: /^\d{1,2}/,
  // 0 to 99
  threeDigits: /^\d{1,3}/,
  // 0 to 999
  fourDigits: /^\d{1,4}/,
  // 0 to 9999
  anyDigitsSigned: /^-?\d+/,
  singleDigitSigned: /^-?\d/,
  // 0 to 9, -0 to -9
  twoDigitsSigned: /^-?\d{1,2}/,
  // 0 to 99, -0 to -99
  threeDigitsSigned: /^-?\d{1,3}/,
  // 0 to 999, -0 to -999
  fourDigitsSigned: /^-?\d{1,4}/
  // 0 to 9999, -0 to -9999
}, xn = {
  basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
  basic: /^([+-])(\d{2})(\d{2})|Z/,
  basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
  extended: /^([+-])(\d{2}):(\d{2})|Z/,
  extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};
function ht(e, t) {
  return e && {
    value: t(e.value),
    rest: e.rest
  };
}
function ot(e, t) {
  const n = t.match(e);
  return n ? {
    value: parseInt(n[0], 10),
    rest: t.slice(n[0].length)
  } : null;
}
function Tn(e, t) {
  const n = t.match(e);
  if (!n)
    return null;
  if (n[0] === "Z")
    return {
      value: 0,
      rest: t.slice(1)
    };
  const r = n[1] === "+" ? 1 : -1, a = n[2] ? parseInt(n[2], 10) : 0, s = n[3] ? parseInt(n[3], 10) : 0, o = n[5] ? parseInt(n[5], 10) : 0;
  return {
    value: r * (a * op + s * vw + o * gw),
    rest: t.slice(n[0].length)
  };
}
function gp(e) {
  return ot(mt.anyDigitsSigned, e);
}
function dt(e, t) {
  switch (e) {
    case 1:
      return ot(mt.singleDigit, t);
    case 2:
      return ot(mt.twoDigits, t);
    case 3:
      return ot(mt.threeDigits, t);
    case 4:
      return ot(mt.fourDigits, t);
    default:
      return ot(new RegExp("^\\d{1," + e + "}"), t);
  }
}
function ro(e, t) {
  switch (e) {
    case 1:
      return ot(mt.singleDigitSigned, t);
    case 2:
      return ot(mt.twoDigitsSigned, t);
    case 3:
      return ot(mt.threeDigitsSigned, t);
    case 4:
      return ot(mt.fourDigitsSigned, t);
    default:
      return ot(new RegExp("^-?\\d{1," + e + "}"), t);
  }
}
function Pi(e) {
  switch (e) {
    case "morning":
      return 4;
    case "evening":
      return 17;
    case "pm":
    case "noon":
    case "afternoon":
      return 12;
    case "am":
    case "midnight":
    case "night":
    default:
      return 0;
  }
}
function bp(e, t) {
  const n = t > 0, r = n ? t : 1 - t;
  let a;
  if (r <= 50)
    a = e || 100;
  else {
    const s = r + 50, o = Math.trunc(s / 100) * 100, l = e >= s % 100;
    a = e + o - (l ? 100 : 0);
  }
  return n ? a : 1 - a;
}
function wp(e) {
  return e % 400 === 0 || e % 4 === 0 && e % 100 !== 0;
}
class P_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 130);
    be(this, "incompatibleTokens", ["Y", "R", "u", "w", "I", "i", "e", "c", "t", "T"]);
  }
  parse(n, r, a) {
    const s = (o) => ({
      year: o,
      isTwoDigitYear: r === "yy"
    });
    switch (r) {
      case "y":
        return ht(dt(4, n), s);
      case "yo":
        return ht(
          a.ordinalNumber(n, {
            unit: "year"
          }),
          s
        );
      default:
        return ht(dt(r.length, n), s);
    }
  }
  validate(n, r) {
    return r.isTwoDigitYear || r.year > 0;
  }
  set(n, r, a) {
    const s = n.getFullYear();
    if (a.isTwoDigitYear) {
      const l = bp(
        a.year,
        s
      );
      return n.setFullYear(l, 0, 1), n.setHours(0, 0, 0, 0), n;
    }
    const o = !("era" in r) || r.era === 1 ? a.year : 1 - a.year;
    return n.setFullYear(o, 0, 1), n.setHours(0, 0, 0, 0), n;
  }
}
class A_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 130);
    be(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "Q",
      "q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "i",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    const s = (o) => ({
      year: o,
      isTwoDigitYear: r === "YY"
    });
    switch (r) {
      case "Y":
        return ht(dt(4, n), s);
      case "Yo":
        return ht(
          a.ordinalNumber(n, {
            unit: "year"
          }),
          s
        );
      default:
        return ht(dt(r.length, n), s);
    }
  }
  validate(n, r) {
    return r.isTwoDigitYear || r.year > 0;
  }
  set(n, r, a, s) {
    const o = ki(n, s);
    if (a.isTwoDigitYear) {
      const i = bp(
        a.year,
        o
      );
      return n.setFullYear(
        i,
        0,
        s.firstWeekContainsDate
      ), n.setHours(0, 0, 0, 0), yn(n, s);
    }
    const l = !("era" in r) || r.era === 1 ? a.year : 1 - a.year;
    return n.setFullYear(l, 0, s.firstWeekContainsDate), n.setHours(0, 0, 0, 0), yn(n, s);
  }
}
class M_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 130);
    be(this, "incompatibleTokens", [
      "G",
      "y",
      "Y",
      "u",
      "Q",
      "q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r) {
    return ro(r === "R" ? 4 : r.length, n);
  }
  set(n, r, a) {
    const s = je(n, 0);
    return s.setFullYear(a, 0, 4), s.setHours(0, 0, 0, 0), sa(s);
  }
}
class E_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 130);
    be(this, "incompatibleTokens", ["G", "y", "Y", "R", "w", "I", "i", "e", "c", "t", "T"]);
  }
  parse(n, r) {
    return ro(r === "u" ? 4 : r.length, n);
  }
  set(n, r, a) {
    return n.setFullYear(a, 0, 1), n.setHours(0, 0, 0, 0), n;
  }
}
class D_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 120);
    be(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    switch (r) {
      case "Q":
      case "QQ":
        return dt(r.length, n);
      case "Qo":
        return a.ordinalNumber(n, { unit: "quarter" });
      case "QQQ":
        return a.quarter(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.quarter(n, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQQ":
        return a.quarter(n, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return a.quarter(n, {
          width: "wide",
          context: "formatting"
        }) || a.quarter(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.quarter(n, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 4;
  }
  set(n, r, a) {
    return n.setMonth((a - 1) * 3, 1), n.setHours(0, 0, 0, 0), n;
  }
}
class R_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 120);
    be(this, "incompatibleTokens", [
      "Y",
      "R",
      "Q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    switch (r) {
      case "q":
      case "qq":
        return dt(r.length, n);
      case "qo":
        return a.ordinalNumber(n, { unit: "quarter" });
      case "qqq":
        return a.quarter(n, {
          width: "abbreviated",
          context: "standalone"
        }) || a.quarter(n, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqqq":
        return a.quarter(n, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return a.quarter(n, {
          width: "wide",
          context: "standalone"
        }) || a.quarter(n, {
          width: "abbreviated",
          context: "standalone"
        }) || a.quarter(n, {
          width: "narrow",
          context: "standalone"
        });
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 4;
  }
  set(n, r, a) {
    return n.setMonth((a - 1) * 3, 1), n.setHours(0, 0, 0, 0), n;
  }
}
class C_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "L",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
    be(this, "priority", 110);
  }
  parse(n, r, a) {
    const s = (o) => o - 1;
    switch (r) {
      case "M":
        return ht(
          ot(mt.month, n),
          s
        );
      case "MM":
        return ht(dt(2, n), s);
      case "Mo":
        return ht(
          a.ordinalNumber(n, {
            unit: "month"
          }),
          s
        );
      case "MMM":
        return a.month(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.month(n, { width: "narrow", context: "formatting" });
      case "MMMMM":
        return a.month(n, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return a.month(n, { width: "wide", context: "formatting" }) || a.month(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.month(n, { width: "narrow", context: "formatting" });
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 11;
  }
  set(n, r, a) {
    return n.setMonth(a, 1), n.setHours(0, 0, 0, 0), n;
  }
}
class N_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 110);
    be(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "M",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    const s = (o) => o - 1;
    switch (r) {
      case "L":
        return ht(
          ot(mt.month, n),
          s
        );
      case "LL":
        return ht(dt(2, n), s);
      case "Lo":
        return ht(
          a.ordinalNumber(n, {
            unit: "month"
          }),
          s
        );
      case "LLL":
        return a.month(n, {
          width: "abbreviated",
          context: "standalone"
        }) || a.month(n, { width: "narrow", context: "standalone" });
      case "LLLLL":
        return a.month(n, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return a.month(n, { width: "wide", context: "standalone" }) || a.month(n, {
          width: "abbreviated",
          context: "standalone"
        }) || a.month(n, { width: "narrow", context: "standalone" });
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 11;
  }
  set(n, r, a) {
    return n.setMonth(a, 1), n.setHours(0, 0, 0, 0), n;
  }
}
function $_(e, t, n) {
  const r = ke(e), a = Oi(r, n) - t;
  return r.setDate(r.getDate() - a * 7), r;
}
class I_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 100);
    be(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "i",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    switch (r) {
      case "w":
        return ot(mt.week, n);
      case "wo":
        return a.ordinalNumber(n, { unit: "week" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 53;
  }
  set(n, r, a, s) {
    return yn($_(n, a, s), s);
  }
}
function F_(e, t) {
  const n = ke(e), r = Si(n) - t;
  return n.setDate(n.getDate() - r * 7), n;
}
class L_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 100);
    be(this, "incompatibleTokens", [
      "y",
      "Y",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    switch (r) {
      case "I":
        return ot(mt.week, n);
      case "Io":
        return a.ordinalNumber(n, { unit: "week" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 53;
  }
  set(n, r, a) {
    return sa(F_(n, a));
  }
}
const V_ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], B_ = [
  31,
  29,
  31,
  30,
  31,
  30,
  31,
  31,
  30,
  31,
  30,
  31
];
class j_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 90);
    be(this, "subPriority", 1);
    be(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "w",
      "I",
      "D",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    switch (r) {
      case "d":
        return ot(mt.date, n);
      case "do":
        return a.ordinalNumber(n, { unit: "date" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    const a = n.getFullYear(), s = wp(a), o = n.getMonth();
    return s ? r >= 1 && r <= B_[o] : r >= 1 && r <= V_[o];
  }
  set(n, r, a) {
    return n.setDate(a), n.setHours(0, 0, 0, 0), n;
  }
}
class H_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 90);
    be(this, "subpriority", 1);
    be(this, "incompatibleTokens", [
      "Y",
      "R",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "I",
      "d",
      "E",
      "i",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    switch (r) {
      case "D":
      case "DD":
        return ot(mt.dayOfYear, n);
      case "Do":
        return a.ordinalNumber(n, { unit: "date" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    const a = n.getFullYear();
    return wp(a) ? r >= 1 && r <= 366 : r >= 1 && r <= 365;
  }
  set(n, r, a) {
    return n.setMonth(0, a), n.setHours(0, 0, 0, 0), n;
  }
}
function Ai(e, t, n) {
  var d, p, y, w;
  const r = Hr(), a = (n == null ? void 0 : n.weekStartsOn) ?? ((p = (d = n == null ? void 0 : n.locale) == null ? void 0 : d.options) == null ? void 0 : p.weekStartsOn) ?? r.weekStartsOn ?? ((w = (y = r.locale) == null ? void 0 : y.options) == null ? void 0 : w.weekStartsOn) ?? 0, s = ke(e), o = s.getDay(), i = (t % 7 + 7) % 7, c = 7 - a, u = t < 0 || t > 6 ? t - (o + c) % 7 : (i + c) % 7 - (o + c) % 7;
  return dn(s, u);
}
class U_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 90);
    be(this, "incompatibleTokens", ["D", "i", "e", "c", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "E":
      case "EE":
      case "EEE":
        return a.day(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.day(n, { width: "short", context: "formatting" }) || a.day(n, { width: "narrow", context: "formatting" });
      case "EEEEE":
        return a.day(n, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return a.day(n, { width: "short", context: "formatting" }) || a.day(n, { width: "narrow", context: "formatting" });
      case "EEEE":
      default:
        return a.day(n, { width: "wide", context: "formatting" }) || a.day(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.day(n, { width: "short", context: "formatting" }) || a.day(n, { width: "narrow", context: "formatting" });
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 6;
  }
  set(n, r, a, s) {
    return n = Ai(n, a, s), n.setHours(0, 0, 0, 0), n;
  }
}
class Y_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 90);
    be(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "E",
      "i",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a, s) {
    const o = (l) => {
      const i = Math.floor((l - 1) / 7) * 7;
      return (l + s.weekStartsOn + 6) % 7 + i;
    };
    switch (r) {
      case "e":
      case "ee":
        return ht(dt(r.length, n), o);
      case "eo":
        return ht(
          a.ordinalNumber(n, {
            unit: "day"
          }),
          o
        );
      case "eee":
        return a.day(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.day(n, { width: "short", context: "formatting" }) || a.day(n, { width: "narrow", context: "formatting" });
      case "eeeee":
        return a.day(n, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return a.day(n, { width: "short", context: "formatting" }) || a.day(n, { width: "narrow", context: "formatting" });
      case "eeee":
      default:
        return a.day(n, { width: "wide", context: "formatting" }) || a.day(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.day(n, { width: "short", context: "formatting" }) || a.day(n, { width: "narrow", context: "formatting" });
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 6;
  }
  set(n, r, a, s) {
    return n = Ai(n, a, s), n.setHours(0, 0, 0, 0), n;
  }
}
class q_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 90);
    be(this, "incompatibleTokens", [
      "y",
      "R",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "I",
      "d",
      "D",
      "E",
      "i",
      "e",
      "t",
      "T"
    ]);
  }
  parse(n, r, a, s) {
    const o = (l) => {
      const i = Math.floor((l - 1) / 7) * 7;
      return (l + s.weekStartsOn + 6) % 7 + i;
    };
    switch (r) {
      case "c":
      case "cc":
        return ht(dt(r.length, n), o);
      case "co":
        return ht(
          a.ordinalNumber(n, {
            unit: "day"
          }),
          o
        );
      case "ccc":
        return a.day(n, {
          width: "abbreviated",
          context: "standalone"
        }) || a.day(n, { width: "short", context: "standalone" }) || a.day(n, { width: "narrow", context: "standalone" });
      case "ccccc":
        return a.day(n, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return a.day(n, { width: "short", context: "standalone" }) || a.day(n, { width: "narrow", context: "standalone" });
      case "cccc":
      default:
        return a.day(n, { width: "wide", context: "standalone" }) || a.day(n, {
          width: "abbreviated",
          context: "standalone"
        }) || a.day(n, { width: "short", context: "standalone" }) || a.day(n, { width: "narrow", context: "standalone" });
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 6;
  }
  set(n, r, a, s) {
    return n = Ai(n, a, s), n.setHours(0, 0, 0, 0), n;
  }
}
function W_(e, t) {
  const n = ke(e), r = __(n), a = t - r;
  return dn(n, a);
}
class z_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 90);
    be(this, "incompatibleTokens", [
      "y",
      "Y",
      "u",
      "q",
      "Q",
      "M",
      "L",
      "w",
      "d",
      "D",
      "E",
      "e",
      "c",
      "t",
      "T"
    ]);
  }
  parse(n, r, a) {
    const s = (o) => o === 0 ? 7 : o;
    switch (r) {
      case "i":
      case "ii":
        return dt(r.length, n);
      case "io":
        return a.ordinalNumber(n, { unit: "day" });
      case "iii":
        return ht(
          a.day(n, {
            width: "abbreviated",
            context: "formatting"
          }) || a.day(n, {
            width: "short",
            context: "formatting"
          }) || a.day(n, {
            width: "narrow",
            context: "formatting"
          }),
          s
        );
      case "iiiii":
        return ht(
          a.day(n, {
            width: "narrow",
            context: "formatting"
          }),
          s
        );
      case "iiiiii":
        return ht(
          a.day(n, {
            width: "short",
            context: "formatting"
          }) || a.day(n, {
            width: "narrow",
            context: "formatting"
          }),
          s
        );
      case "iiii":
      default:
        return ht(
          a.day(n, {
            width: "wide",
            context: "formatting"
          }) || a.day(n, {
            width: "abbreviated",
            context: "formatting"
          }) || a.day(n, {
            width: "short",
            context: "formatting"
          }) || a.day(n, {
            width: "narrow",
            context: "formatting"
          }),
          s
        );
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 7;
  }
  set(n, r, a) {
    return n = W_(n, a), n.setHours(0, 0, 0, 0), n;
  }
}
class K_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 80);
    be(this, "incompatibleTokens", ["b", "B", "H", "k", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "a":
      case "aa":
      case "aaa":
        return a.dayPeriod(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaaa":
        return a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return a.dayPeriod(n, {
          width: "wide",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(n, r, a) {
    return n.setHours(Pi(a), 0, 0, 0), n;
  }
}
class X_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 80);
    be(this, "incompatibleTokens", ["a", "B", "H", "k", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "b":
      case "bb":
      case "bbb":
        return a.dayPeriod(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbbb":
        return a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return a.dayPeriod(n, {
          width: "wide",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(n, r, a) {
    return n.setHours(Pi(a), 0, 0, 0), n;
  }
}
class J_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 80);
    be(this, "incompatibleTokens", ["a", "b", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "B":
      case "BB":
      case "BBB":
        return a.dayPeriod(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBBB":
        return a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return a.dayPeriod(n, {
          width: "wide",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "abbreviated",
          context: "formatting"
        }) || a.dayPeriod(n, {
          width: "narrow",
          context: "formatting"
        });
    }
  }
  set(n, r, a) {
    return n.setHours(Pi(a), 0, 0, 0), n;
  }
}
class G_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 70);
    be(this, "incompatibleTokens", ["H", "K", "k", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "h":
        return ot(mt.hour12h, n);
      case "ho":
        return a.ordinalNumber(n, { unit: "hour" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 12;
  }
  set(n, r, a) {
    const s = n.getHours() >= 12;
    return s && a < 12 ? n.setHours(a + 12, 0, 0, 0) : !s && a === 12 ? n.setHours(0, 0, 0, 0) : n.setHours(a, 0, 0, 0), n;
  }
}
class Q_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 70);
    be(this, "incompatibleTokens", ["a", "b", "h", "K", "k", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "H":
        return ot(mt.hour23h, n);
      case "Ho":
        return a.ordinalNumber(n, { unit: "hour" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 23;
  }
  set(n, r, a) {
    return n.setHours(a, 0, 0, 0), n;
  }
}
class Z_ extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 70);
    be(this, "incompatibleTokens", ["h", "H", "k", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "K":
        return ot(mt.hour11h, n);
      case "Ko":
        return a.ordinalNumber(n, { unit: "hour" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 11;
  }
  set(n, r, a) {
    return n.getHours() >= 12 && a < 12 ? n.setHours(a + 12, 0, 0, 0) : n.setHours(a, 0, 0, 0), n;
  }
}
class e1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 70);
    be(this, "incompatibleTokens", ["a", "b", "h", "H", "K", "t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "k":
        return ot(mt.hour24h, n);
      case "ko":
        return a.ordinalNumber(n, { unit: "hour" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 1 && r <= 24;
  }
  set(n, r, a) {
    const s = a <= 24 ? a % 24 : a;
    return n.setHours(s, 0, 0, 0), n;
  }
}
class t1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 60);
    be(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "m":
        return ot(mt.minute, n);
      case "mo":
        return a.ordinalNumber(n, { unit: "minute" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 59;
  }
  set(n, r, a) {
    return n.setMinutes(a, 0, 0), n;
  }
}
class n1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 50);
    be(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(n, r, a) {
    switch (r) {
      case "s":
        return ot(mt.second, n);
      case "so":
        return a.ordinalNumber(n, { unit: "second" });
      default:
        return dt(r.length, n);
    }
  }
  validate(n, r) {
    return r >= 0 && r <= 59;
  }
  set(n, r, a) {
    return n.setSeconds(a, 0), n;
  }
}
class r1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 30);
    be(this, "incompatibleTokens", ["t", "T"]);
  }
  parse(n, r) {
    const a = (s) => Math.trunc(s * Math.pow(10, -r.length + 3));
    return ht(dt(r.length, n), a);
  }
  set(n, r, a) {
    return n.setMilliseconds(a), n;
  }
}
class a1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 10);
    be(this, "incompatibleTokens", ["t", "T", "x"]);
  }
  parse(n, r) {
    switch (r) {
      case "X":
        return Tn(
          xn.basicOptionalMinutes,
          n
        );
      case "XX":
        return Tn(xn.basic, n);
      case "XXXX":
        return Tn(
          xn.basicOptionalSeconds,
          n
        );
      case "XXXXX":
        return Tn(
          xn.extendedOptionalSeconds,
          n
        );
      case "XXX":
      default:
        return Tn(xn.extended, n);
    }
  }
  set(n, r, a) {
    return r.timestampIsSet ? n : je(
      n,
      n.getTime() - no(n) - a
    );
  }
}
class s1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 10);
    be(this, "incompatibleTokens", ["t", "T", "X"]);
  }
  parse(n, r) {
    switch (r) {
      case "x":
        return Tn(
          xn.basicOptionalMinutes,
          n
        );
      case "xx":
        return Tn(xn.basic, n);
      case "xxxx":
        return Tn(
          xn.basicOptionalSeconds,
          n
        );
      case "xxxxx":
        return Tn(
          xn.extendedOptionalSeconds,
          n
        );
      case "xxx":
      default:
        return Tn(xn.extended, n);
    }
  }
  set(n, r, a) {
    return r.timestampIsSet ? n : je(
      n,
      n.getTime() - no(n) - a
    );
  }
}
class o1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 40);
    be(this, "incompatibleTokens", "*");
  }
  parse(n) {
    return gp(n);
  }
  set(n, r, a) {
    return [je(n, a * 1e3), { timestampIsSet: !0 }];
  }
}
class l1 extends Ue {
  constructor() {
    super(...arguments);
    be(this, "priority", 20);
    be(this, "incompatibleTokens", "*");
  }
  parse(n) {
    return gp(n);
  }
  set(n, r, a) {
    return [je(n, a), { timestampIsSet: !0 }];
  }
}
const i1 = {
  G: new O_(),
  y: new P_(),
  Y: new A_(),
  R: new M_(),
  u: new E_(),
  Q: new D_(),
  q: new R_(),
  M: new C_(),
  L: new N_(),
  w: new I_(),
  I: new L_(),
  d: new j_(),
  D: new H_(),
  E: new U_(),
  e: new Y_(),
  c: new q_(),
  i: new z_(),
  a: new K_(),
  b: new X_(),
  B: new J_(),
  h: new G_(),
  H: new Q_(),
  K: new Z_(),
  k: new e1(),
  m: new t1(),
  s: new n1(),
  S: new r1(),
  X: new a1(),
  x: new s1(),
  t: new o1(),
  T: new l1()
}, u1 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, c1 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, d1 = /^'([^]*?)'?$/, f1 = /''/g, p1 = /\S/, m1 = /[a-zA-Z]/;
function ql(e, t, n, r) {
  var h, k, D, T, m, b, W, U;
  const a = w_(), s = (r == null ? void 0 : r.locale) ?? a.locale ?? pp, o = (r == null ? void 0 : r.firstWeekContainsDate) ?? ((k = (h = r == null ? void 0 : r.locale) == null ? void 0 : h.options) == null ? void 0 : k.firstWeekContainsDate) ?? a.firstWeekContainsDate ?? ((T = (D = a.locale) == null ? void 0 : D.options) == null ? void 0 : T.firstWeekContainsDate) ?? 1, l = (r == null ? void 0 : r.weekStartsOn) ?? ((b = (m = r == null ? void 0 : r.locale) == null ? void 0 : m.options) == null ? void 0 : b.weekStartsOn) ?? a.weekStartsOn ?? ((U = (W = a.locale) == null ? void 0 : W.options) == null ? void 0 : U.weekStartsOn) ?? 0;
  if (t === "")
    return e === "" ? ke(n) : je(n, NaN);
  const i = {
    firstWeekContainsDate: o,
    weekStartsOn: l,
    locale: s
  }, c = [new k_()], u = t.match(c1).map((A) => {
    const R = A[0];
    if (R in Ul) {
      const L = Ul[R];
      return L(A, s.formatLong);
    }
    return A;
  }).join("").match(u1), d = [];
  for (let A of u) {
    !(r != null && r.useAdditionalWeekYearTokens) && yp(A) && Yl(A, t, e), !(r != null && r.useAdditionalDayOfYearTokens) && hp(A) && Yl(A, t, e);
    const R = A[0], L = i1[R];
    if (L) {
      const { incompatibleTokens: H } = L;
      if (Array.isArray(H)) {
        const M = d.find(
          (X) => H.includes(X.token) || X.token === R
        );
        if (M)
          throw new RangeError(
            `The format string mustn't contain \`${M.fullToken}\` and \`${A}\` at the same time`
          );
      } else if (L.incompatibleTokens === "*" && d.length > 0)
        throw new RangeError(
          `The format string mustn't contain \`${A}\` and any other token at the same time`
        );
      d.push({ token: R, fullToken: A });
      const $ = L.run(
        e,
        A,
        s.match,
        i
      );
      if (!$)
        return je(n, NaN);
      c.push($.setter), e = $.rest;
    } else {
      if (R.match(m1))
        throw new RangeError(
          "Format string contains an unescaped latin alphabet character `" + R + "`"
        );
      if (A === "''" ? A = "'" : R === "'" && (A = h1(A)), e.indexOf(A) === 0)
        e = e.slice(A.length);
      else
        return je(n, NaN);
    }
  }
  if (e.length > 0 && p1.test(e))
    return je(n, NaN);
  const p = c.map((A) => A.priority).sort((A, R) => R - A).filter((A, R, L) => L.indexOf(A) === R).map(
    (A) => c.filter((R) => R.priority === A).sort((R, L) => L.subPriority - R.subPriority)
  ).map((A) => A[0]);
  let y = ke(n);
  if (isNaN(y.getTime()))
    return je(n, NaN);
  const w = {};
  for (const A of p) {
    if (!A.validate(y, i))
      return je(n, NaN);
    const R = A.set(y, w, i);
    Array.isArray(R) ? (y = R[0], Object.assign(w, R[1])) : y = R;
  }
  return je(n, y);
}
function h1(e) {
  return e.match(d1)[1].replace(f1, "'");
}
function wc(e, t) {
  const n = Mr(e), r = Mr(t);
  return +n == +r;
}
function y1(e, t) {
  return dn(e, -t);
}
function _p(e, t) {
  const n = ke(e), r = n.getFullYear(), a = n.getDate(), s = je(e, 0);
  s.setFullYear(r, t, 15), s.setHours(0, 0, 0, 0);
  const o = b_(s);
  return n.setMonth(t, Math.min(a, o)), n;
}
function Xe(e, t) {
  let n = ke(e);
  return isNaN(+n) ? je(e, NaN) : (t.year != null && n.setFullYear(t.year), t.month != null && (n = _p(n, t.month)), t.date != null && n.setDate(t.date), t.hours != null && n.setHours(t.hours), t.minutes != null && n.setMinutes(t.minutes), t.seconds != null && n.setSeconds(t.seconds), t.milliseconds != null && n.setMilliseconds(t.milliseconds), n);
}
function v1(e, t) {
  const n = ke(e);
  return n.setHours(t), n;
}
function xp(e, t) {
  const n = ke(e);
  return n.setMilliseconds(t), n;
}
function g1(e, t) {
  const n = ke(e);
  return n.setMinutes(t), n;
}
function Tp(e, t) {
  const n = ke(e);
  return n.setSeconds(t), n;
}
function Sn(e, t) {
  const n = ke(e);
  return isNaN(+n) ? je(e, NaN) : (n.setFullYear(t), n);
}
function ia(e, t) {
  return pn(e, -t);
}
function b1(e, t) {
  const {
    years: n = 0,
    months: r = 0,
    weeks: a = 0,
    days: s = 0,
    hours: o = 0,
    minutes: l = 0,
    seconds: i = 0
  } = t, c = ia(e, r + n * 12), u = y1(c, s + a * 7), d = l + o * 60, y = (i + d * 60) * 1e3;
  return je(e, u.getTime() - y);
}
function Sp(e, t) {
  return Ti(e, -t);
}
function ma() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M29.333 8c0-2.208-1.792-4-4-4h-18.667c-2.208 0-4 1.792-4 4v18.667c0 2.208 1.792 4 4 4h18.667c2.208 0 4-1.792 4-4v-18.667zM26.667 8v18.667c0 0.736-0.597 1.333-1.333 1.333 0 0-18.667 0-18.667 0-0.736 0-1.333-0.597-1.333-1.333 0 0 0-18.667 0-18.667 0-0.736 0.597-1.333 1.333-1.333 0 0 18.667 0 18.667 0 0.736 0 1.333 0.597 1.333 1.333z"
      }),
      Se("path", {
        d: "M20 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z"
      }),
      Se("path", {
        d: "M9.333 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z"
      }),
      Se("path", {
        d: "M4 14.667h24c0.736 0 1.333-0.597 1.333-1.333s-0.597-1.333-1.333-1.333h-24c-0.736 0-1.333 0.597-1.333 1.333s0.597 1.333 1.333 1.333z"
      })
    ]
  );
}
ma.compatConfig = {
  MODE: 3
};
function kp() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M23.057 7.057l-16 16c-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0l16-16c0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0z"
      }),
      Se("path", {
        d: "M7.057 8.943l16 16c0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885l-16-16c-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885z"
      })
    ]
  );
}
kp.compatConfig = {
  MODE: 3
};
function Mi() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M20.943 23.057l-7.057-7.057c0 0 7.057-7.057 7.057-7.057 0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0l-8 8c-0.521 0.521-0.521 1.365 0 1.885l8 8c0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885z"
      })
    ]
  );
}
Mi.compatConfig = {
  MODE: 3
};
function Ei() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M12.943 24.943l8-8c0.521-0.521 0.521-1.365 0-1.885l-8-8c-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885l7.057 7.057c0 0-7.057 7.057-7.057 7.057-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0z"
      })
    ]
  );
}
Ei.compatConfig = {
  MODE: 3
};
function Di() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M16 1.333c-8.095 0-14.667 6.572-14.667 14.667s6.572 14.667 14.667 14.667c8.095 0 14.667-6.572 14.667-14.667s-6.572-14.667-14.667-14.667zM16 4c6.623 0 12 5.377 12 12s-5.377 12-12 12c-6.623 0-12-5.377-12-12s5.377-12 12-12z"
      }),
      Se("path", {
        d: "M14.667 8v8c0 0.505 0.285 0.967 0.737 1.193l5.333 2.667c0.658 0.329 1.46 0.062 1.789-0.596s0.062-1.46-0.596-1.789l-4.596-2.298c0 0 0-7.176 0-7.176 0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z"
      })
    ]
  );
}
Di.compatConfig = {
  MODE: 3
};
function Ri() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M24.943 19.057l-8-8c-0.521-0.521-1.365-0.521-1.885 0l-8 8c-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0l7.057-7.057c0 0 7.057 7.057 7.057 7.057 0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885z"
      })
    ]
  );
}
Ri.compatConfig = {
  MODE: 3
};
function Ci() {
  return Y(), Z(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      fill: "currentColor",
      "aria-hidden": "true",
      class: "dp__icon"
    },
    [
      Se("path", {
        d: "M7.057 12.943l8 8c0.521 0.521 1.365 0.521 1.885 0l8-8c0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0l-7.057 7.057c0 0-7.057-7.057-7.057-7.057-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885z"
      })
    ]
  );
}
Ci.compatConfig = {
  MODE: 3
};
const Xt = (e, t) => t ? new Date(e.toLocaleString("en-US", { timeZone: t })) : new Date(e), Ni = (e, t, n) => Wl(e, t, n) || ie(), w1 = (e, t, n) => {
  const r = t.dateInTz ? Xt(new Date(e), t.dateInTz) : ie(e);
  return n ? Yt(r, !0) : r;
}, Wl = (e, t, n) => {
  if (!e) return null;
  const r = n ? Yt(ie(e), !0) : ie(e);
  return t ? t.exactMatch ? w1(e, t, n) : Xt(r, t.timezone) : r;
}, _1 = (e) => {
  if (!e) return 0;
  const t = /* @__PURE__ */ new Date(), n = new Date(t.toLocaleString("en-US", { timeZone: "UTC" })), r = new Date(t.toLocaleString("en-US", { timeZone: e })), a = r.getTimezoneOffset() / 60;
  return (+n - +r) / (1e3 * 60 * 60) - a;
};
var un = /* @__PURE__ */ ((e) => (e.month = "month", e.year = "year", e))(un || {}), xr = /* @__PURE__ */ ((e) => (e.top = "top", e.bottom = "bottom", e))(xr || {}), Nr = /* @__PURE__ */ ((e) => (e.header = "header", e.calendar = "calendar", e.timePicker = "timePicker", e))(Nr || {}), Nt = /* @__PURE__ */ ((e) => (e.month = "month", e.year = "year", e.calendar = "calendar", e.time = "time", e.minutes = "minutes", e.hours = "hours", e.seconds = "seconds", e))(Nt || {});
const x1 = ["timestamp", "date", "iso"];
var jt = /* @__PURE__ */ ((e) => (e.up = "up", e.down = "down", e.left = "left", e.right = "right", e))(jt || {}), st = /* @__PURE__ */ ((e) => (e.arrowUp = "ArrowUp", e.arrowDown = "ArrowDown", e.arrowLeft = "ArrowLeft", e.arrowRight = "ArrowRight", e.enter = "Enter", e.space = " ", e.esc = "Escape", e.tab = "Tab", e.home = "Home", e.end = "End", e.pageUp = "PageUp", e.pageDown = "PageDown", e))(st || {});
function _c(e) {
  return (t) => new Intl.DateTimeFormat(e, { weekday: "short", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`2017-01-0${t}T00:00:00+00:00`)).slice(0, 2);
}
function T1(e) {
  return (t) => Pn(Xt(/* @__PURE__ */ new Date(`2017-01-0${t}T00:00:00+00:00`), "UTC"), "EEEEEE", { locale: e });
}
const S1 = (e, t, n) => {
  const r = [1, 2, 3, 4, 5, 6, 7];
  let a;
  if (e !== null)
    try {
      a = r.map(T1(e));
    } catch {
      a = r.map(_c(t));
    }
  else
    a = r.map(_c(t));
  const s = a.slice(0, n), o = a.slice(n + 1, a.length);
  return [a[n]].concat(...o).concat(...s);
}, $i = (e, t, n) => {
  const r = [];
  for (let a = +e[0]; a <= +e[1]; a++)
    r.push({ value: +a, text: Mp(a, t) });
  return n ? r.reverse() : r;
}, Op = (e, t, n) => {
  const r = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => {
    const o = s < 10 ? `0${s}` : s;
    return /* @__PURE__ */ new Date(`2017-${o}-01T00:00:00+00:00`);
  });
  if (e !== null)
    try {
      const s = n === "long" ? "LLLL" : "LLL";
      return r.map((o, l) => {
        const i = Pn(Xt(o, "UTC"), s, { locale: e });
        return {
          text: i.charAt(0).toUpperCase() + i.substring(1),
          value: l
        };
      });
    } catch {
    }
  const a = new Intl.DateTimeFormat(t, { month: n, timeZone: "UTC" });
  return r.map((s, o) => {
    const l = a.format(s);
    return {
      text: l.charAt(0).toUpperCase() + l.substring(1),
      value: o
    };
  });
}, k1 = (e) => [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11][e], gt = (e) => {
  const t = E(e);
  return t != null && t.$el ? t == null ? void 0 : t.$el : t;
}, O1 = (e) => ({ type: "dot", ...e ?? {} }), Pp = (e) => Array.isArray(e) ? !!e[0] && !!e[1] : !1, Ii = {
  prop: (e) => `"${e}" prop must be enabled!`,
  dateArr: (e) => `You need to use array as "model-value" binding in order to support "${e}"`
}, Tt = (e) => e, xc = (e) => e === 0 ? e : !e || isNaN(+e) ? null : +e, Tc = (e) => e === null, Ap = (e) => {
  if (e)
    return [...e.querySelectorAll("input, button, select, textarea, a[href]")][0];
}, P1 = (e) => {
  const t = [], n = (r) => r.filter((a) => a);
  for (let r = 0; r < e.length; r += 3) {
    const a = [e[r], e[r + 1], e[r + 2]];
    t.push(n(a));
  }
  return t;
}, es = (e, t, n) => {
  const r = n != null, a = t != null;
  if (!r && !a) return !1;
  const s = +n, o = +t;
  return r && a ? +e > s || +e < o : r ? +e > s : a ? +e < o : !1;
}, ua = (e, t) => P1(e).map((n) => n.map((r) => {
  const { active: a, disabled: s, isBetween: o, highlighted: l } = t(r);
  return {
    ...r,
    active: a,
    disabled: s,
    className: {
      dp__overlay_cell_active: a,
      dp__overlay_cell: !a,
      dp__overlay_cell_disabled: s,
      dp__overlay_cell_pad: !0,
      dp__overlay_cell_active_disabled: s && a,
      dp__cell_in_between: o,
      "dp--highlighted": l
    }
  };
})), or = (e, t, n = !1) => {
  e && t.allowStopPropagation && (n && e.stopImmediatePropagation(), e.stopPropagation());
}, A1 = () => [
  "a[href]",
  "area[href]",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "button:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
  "[data-datepicker-instance]"
].join(", ");
function M1(e, t) {
  let n = [...document.querySelectorAll(A1())];
  n = n.filter((a) => !e.contains(a) || a.hasAttribute("data-datepicker-instance"));
  const r = n.indexOf(e);
  if (r >= 0 && (t ? r - 1 >= 0 : r + 1 <= n.length))
    return n[r + (t ? -1 : 1)];
}
const E1 = (e, t) => e == null ? void 0 : e.querySelector(`[data-dp-element="${t}"]`), Mp = (e, t) => new Intl.NumberFormat(t, { useGrouping: !1, style: "decimal" }).format(e), Fi = (e) => Pn(e, "dd-MM-yyyy"), dl = (e) => Array.isArray(e), ao = (e, t) => t.get(Fi(e)), D1 = (e, t) => e ? t ? t instanceof Map ? !!ao(e, t) : t(ie(e)) : !1 : !0, zt = (e, t, n = !1) => {
  if (e.key === st.enter || e.key === st.space)
    return n && e.preventDefault(), t();
}, Sc = (e, t, n, r, a, s) => {
  const o = ql(e, t.slice(0, e.length), /* @__PURE__ */ new Date(), { locale: s });
  return Ba(o) && up(o) ? r || a ? o : Xe(o, {
    hours: +n.hours,
    minutes: +(n == null ? void 0 : n.minutes),
    seconds: +(n == null ? void 0 : n.seconds),
    milliseconds: 0
  }) : null;
}, R1 = (e, t, n, r, a, s) => {
  const o = Array.isArray(n) ? n[0] : n;
  if (typeof t == "string")
    return Sc(e, t, o, r, a, s);
  if (Array.isArray(t)) {
    let l = null;
    for (const i of t)
      if (l = Sc(e, i, o, r, a, s), l)
        break;
    return l;
  }
  return typeof t == "function" ? t(e) : null;
}, ie = (e) => e ? new Date(e) : /* @__PURE__ */ new Date(), C1 = (e, t, n) => {
  if (t) {
    const a = (e.getMonth() + 1).toString().padStart(2, "0"), s = e.getDate().toString().padStart(2, "0"), o = e.getHours().toString().padStart(2, "0"), l = e.getMinutes().toString().padStart(2, "0"), i = n ? e.getSeconds().toString().padStart(2, "0") : "00";
    return `${e.getFullYear()}-${a}-${s}T${o}:${l}:${i}.000Z`;
  }
  const r = Date.UTC(
    e.getUTCFullYear(),
    e.getUTCMonth(),
    e.getUTCDate(),
    e.getUTCHours(),
    e.getUTCMinutes(),
    e.getUTCSeconds()
  );
  return new Date(r).toISOString();
}, Yt = (e, t) => {
  const n = ie(JSON.parse(JSON.stringify(e))), r = Xe(n, { hours: 0, minutes: 0, seconds: 0, milliseconds: 0 });
  return t ? Ow(r) : r;
}, lr = (e, t, n, r) => {
  let a = e ? ie(e) : ie();
  return (t || t === 0) && (a = v1(a, +t)), (n || n === 0) && (a = g1(a, +n)), (r || r === 0) && (a = Tp(a, +r)), xp(a, 0);
}, ut = (e, t) => !e || !t ? !1 : Za(Yt(e), Yt(t)), Ie = (e, t) => !e || !t ? !1 : Qr(Yt(e), Yt(t)), pt = (e, t) => !e || !t ? !1 : la(Yt(e), Yt(t)), Eo = (e, t, n) => e != null && e[0] && e != null && e[1] ? pt(n, e[0]) && ut(n, e[1]) : e != null && e[0] && t ? pt(n, e[0]) && ut(n, t) || ut(n, e[0]) && pt(n, t) : !1, fn = (e) => {
  const t = Xe(new Date(e), { date: 1 });
  return Yt(t);
}, fl = (e, t, n) => t && (n || n === 0) ? Object.fromEntries(
  ["hours", "minutes", "seconds"].map((r) => r === t ? [r, n] : [r, isNaN(+e[r]) ? void 0 : +e[r]])
) : {
  hours: isNaN(+e.hours) ? void 0 : +e.hours,
  minutes: isNaN(+e.minutes) ? void 0 : +e.minutes,
  seconds: isNaN(+e.seconds) ? void 0 : +e.seconds
}, $r = (e) => ({
  hours: qn(e),
  minutes: fr(e),
  seconds: oa(e)
}), Ep = (e, t) => {
  if (t) {
    const n = Me(ie(t));
    if (n > e) return 12;
    if (n === e) return $e(ie(t));
  }
}, Dp = (e, t) => {
  if (t) {
    const n = Me(ie(t));
    return n < e ? -1 : n === e ? $e(ie(t)) : void 0;
  }
}, ca = (e) => {
  if (e) return Me(ie(e));
}, Rp = (e, t) => {
  const n = pt(e, t) ? t : e, r = pt(t, e) ? t : e;
  return cp({ start: n, end: r });
}, N1 = (e) => {
  const t = pn(e, 1);
  return { month: $e(t), year: Me(t) };
}, $n = (e, t) => {
  const n = yn(e, { weekStartsOn: +t }), r = fp(e, { weekStartsOn: +t });
  return [n, r];
}, Cp = (e, t) => {
  const n = {
    hours: qn(ie()),
    minutes: fr(ie()),
    seconds: t ? oa(ie()) : 0
  };
  return Object.assign(n, e);
}, rr = (e, t, n) => [Xe(ie(e), { date: 1 }), Xe(ie(), { month: t, year: n, date: 1 })], Ln = (e, t, n) => {
  let r = e ? ie(e) : ie();
  return (t || t === 0) && (r = _p(r, t)), n && (r = Sn(r, n)), r;
}, Np = (e, t, n, r, a) => {
  if (!r || a && !t || !a && !n) return !1;
  const s = a ? pn(e, 1) : ia(e, 1), o = [$e(s), Me(s)];
  return a ? !I1(...o, t) : !$1(...o, n);
}, $1 = (e, t, n) => ut(...rr(n, e, t)) || Ie(...rr(n, e, t)), I1 = (e, t, n) => pt(...rr(n, e, t)) || Ie(...rr(n, e, t)), $p = (e, t, n, r, a, s, o) => {
  if (typeof t == "function" && !o) return t(e);
  const l = n ? { locale: n } : void 0;
  return Array.isArray(e) ? `${Pn(e[0], s, l)}${a && !e[1] ? "" : r}${e[1] ? Pn(e[1], s, l) : ""}` : Pn(e, s, l);
}, Xr = (e) => {
  if (e) return null;
  throw new Error(Ii.prop("partial-range"));
}, Ss = (e, t) => {
  if (t) return e();
  throw new Error(Ii.prop("range"));
}, zl = (e) => Array.isArray(e) ? Ba(e[0]) && (e[1] ? Ba(e[1]) : !0) : e ? Ba(e) : !1, F1 = (e, t) => Xe(t ?? ie(), {
  hours: +e.hours || 0,
  minutes: +e.minutes || 0,
  seconds: +e.seconds || 0
}), pl = (e, t, n, r) => {
  if (!e) return !0;
  if (r) {
    const a = n === "max" ? Za(e, t) : la(e, t), s = { seconds: 0, milliseconds: 0 };
    return a || Qr(Xe(e, s), Xe(t, s));
  }
  return n === "max" ? e.getTime() <= t.getTime() : e.getTime() >= t.getTime();
}, ml = (e, t, n) => e ? F1(e, t) : ie(n ?? t), kc = (e, t, n, r, a) => {
  if (Array.isArray(r)) {
    const o = ml(e, r[0], t), l = ml(e, r[1], t);
    return pl(r[0], o, n, !!t) && pl(r[1], l, n, !!t) && a;
  }
  const s = ml(e, r, t);
  return pl(r, s, n, !!t) && a;
}, hl = (e) => Xe(ie(), $r(e)), L1 = (e, t) => e instanceof Map ? Array.from(e.values()).filter((n) => Me(ie(n)) === t).map((n) => $e(n)) : [], Ip = (e, t, n) => typeof e == "function" ? e({ month: t, year: n }) : !!e.months.find((r) => r.month === t && r.year === n), Li = (e, t) => typeof e == "function" ? e(t) : e.years.includes(t), Fp = (e) => Pn(e, "yyyy-MM-dd"), Pa = /* @__PURE__ */ zn({
  menuFocused: !1,
  shiftKeyInMenu: !1
}), Lp = () => {
  const e = (n) => {
    Pa.menuFocused = n;
  }, t = (n) => {
    Pa.shiftKeyInMenu !== n && (Pa.shiftKeyInMenu = n);
  };
  return {
    control: oe(() => ({ shiftKeyInMenu: Pa.shiftKeyInMenu, menuFocused: Pa.menuFocused })),
    setMenuFocused: e,
    setShiftKey: t
  };
}, Ze = /* @__PURE__ */ zn({
  monthYear: [],
  calendar: [],
  time: [],
  actionRow: [],
  selectionGrid: [],
  timePicker: {
    0: [],
    1: []
  },
  monthPicker: []
}), yl = /* @__PURE__ */ se(null), ks = /* @__PURE__ */ se(!1), vl = /* @__PURE__ */ se(!1), gl = /* @__PURE__ */ se(!1), bl = /* @__PURE__ */ se(!1), Rt = /* @__PURE__ */ se(0), ft = /* @__PURE__ */ se(0), pr = () => {
  const e = oe(() => ks.value ? [...Ze.selectionGrid, Ze.actionRow].filter((d) => d.length) : vl.value ? [
    ...Ze.timePicker[0],
    ...Ze.timePicker[1],
    bl.value ? [] : [yl.value],
    Ze.actionRow
  ].filter((d) => d.length) : gl.value ? [...Ze.monthPicker, Ze.actionRow] : [Ze.monthYear, ...Ze.calendar, Ze.time, Ze.actionRow].filter((d) => d.length)), t = (d) => {
    Rt.value = d ? Rt.value + 1 : Rt.value - 1;
    let p = null;
    e.value[ft.value] && (p = e.value[ft.value][Rt.value]), !p && e.value[ft.value + (d ? 1 : -1)] ? (ft.value = ft.value + (d ? 1 : -1), Rt.value = d ? 0 : e.value[ft.value].length - 1) : p || (Rt.value = d ? Rt.value - 1 : Rt.value + 1);
  }, n = (d) => {
    ft.value === 0 && !d || ft.value === e.value.length && d || (ft.value = d ? ft.value + 1 : ft.value - 1, e.value[ft.value] ? e.value[ft.value] && !e.value[ft.value][Rt.value] && Rt.value !== 0 && (Rt.value = e.value[ft.value].length - 1) : ft.value = d ? ft.value - 1 : ft.value + 1);
  }, r = (d) => {
    let p = null;
    e.value[ft.value] && (p = e.value[ft.value][Rt.value]), p ? p.focus({ preventScroll: !ks.value }) : Rt.value = d ? Rt.value - 1 : Rt.value + 1;
  }, a = () => {
    t(!0), r(!0);
  }, s = () => {
    t(!1), r(!1);
  }, o = () => {
    n(!1), r(!0);
  }, l = () => {
    n(!0), r(!0);
  }, i = (d, p) => {
    Ze[p] = d;
  }, c = (d, p) => {
    Ze[p] = d;
  }, u = () => {
    Rt.value = 0, ft.value = 0;
  };
  return {
    buildMatrix: i,
    buildMultiLevelMatrix: c,
    setTimePickerBackRef: (d) => {
      yl.value = d;
    },
    setSelectionGrid: (d) => {
      ks.value = d, u(), d || (Ze.selectionGrid = []);
    },
    setTimePicker: (d, p = !1) => {
      vl.value = d, bl.value = p, u(), d || (Ze.timePicker[0] = [], Ze.timePicker[1] = []);
    },
    setTimePickerElements: (d, p = 0) => {
      Ze.timePicker[p] = d;
    },
    arrowRight: a,
    arrowLeft: s,
    arrowUp: o,
    arrowDown: l,
    clearArrowNav: () => {
      Ze.monthYear = [], Ze.calendar = [], Ze.time = [], Ze.actionRow = [], Ze.selectionGrid = [], Ze.timePicker[0] = [], Ze.timePicker[1] = [], ks.value = !1, vl.value = !1, bl.value = !1, gl.value = !1, u(), yl.value = null;
    },
    setMonthPicker: (d) => {
      gl.value = d, u();
    },
    refSets: Ze
    // exposed for testing
  };
}, Oc = (e) => ({
  menuAppearTop: "dp-menu-appear-top",
  menuAppearBottom: "dp-menu-appear-bottom",
  open: "dp-slide-down",
  close: "dp-slide-up",
  next: "calendar-next",
  previous: "calendar-prev",
  vNext: "dp-slide-up",
  vPrevious: "dp-slide-down",
  ...e ?? {}
}), V1 = (e) => ({
  toggleOverlay: "Toggle overlay",
  menu: "Datepicker menu",
  input: "Datepicker input",
  calendarWrap: "Calendar wrapper",
  calendarDays: "Calendar days",
  openTimePicker: "Open time picker",
  closeTimePicker: "Close time Picker",
  incrementValue: (t) => `Increment ${t}`,
  decrementValue: (t) => `Decrement ${t}`,
  openTpOverlay: (t) => `Open ${t} overlay`,
  amPmButton: "Switch AM/PM mode",
  openYearsOverlay: "Open years overlay",
  openMonthsOverlay: "Open months overlay",
  nextMonth: "Next month",
  prevMonth: "Previous month",
  nextYear: "Next year",
  prevYear: "Previous year",
  day: void 0,
  weekDay: void 0,
  ...e ?? {}
}), Pc = (e) => e ? typeof e == "boolean" ? e ? 2 : 0 : +e >= 2 ? +e : 2 : 0, B1 = (e) => {
  const t = typeof e == "object" && e, n = {
    static: !0,
    solo: !1
  };
  if (!e) return { ...n, count: Pc(!1) };
  const r = t ? e : {}, a = t ? r.count ?? !0 : e, s = Pc(a);
  return Object.assign(n, r, { count: s });
}, j1 = (e, t, n) => e || (typeof n == "string" ? n : t), H1 = (e) => typeof e == "boolean" ? e ? Oc({}) : !1 : Oc(e), U1 = (e) => {
  const t = {
    enterSubmit: !0,
    tabSubmit: !0,
    openMenu: !0,
    selectOnFocus: !1,
    rangeSeparator: " - "
  };
  return typeof e == "object" ? { ...t, ...e ?? {}, enabled: !0 } : { ...t, enabled: e };
}, Y1 = (e) => ({
  months: [],
  years: [],
  times: { hours: [], minutes: [], seconds: [] },
  ...e ?? {}
}), q1 = (e) => ({
  showSelect: !0,
  showCancel: !0,
  showNow: !1,
  showPreview: !0,
  ...e ?? {}
}), W1 = (e) => {
  const t = { input: !1 };
  return typeof e == "object" ? { ...t, ...e ?? {}, enabled: !0 } : {
    enabled: e,
    ...t
  };
}, z1 = (e) => ({ allowStopPropagation: !0, closeOnScroll: !1, modeHeight: 255, allowPreventDefault: !1, closeOnClearValue: !0, closeOnAutoApply: !0, noSwipe: !1, keepActionRow: !1, onClickOutside: void 0, tabOutClosesMenu: !0, arrowLeft: void 0, keepViewOnOffsetClick: !1, timeArrowHoldThreshold: 0, ...e ?? {} }), K1 = (e) => {
  const t = {
    dates: Array.isArray(e) ? e.map((n) => ie(n)) : [],
    years: [],
    months: [],
    quarters: [],
    weeks: [],
    weekdays: [],
    options: { highlightDisabled: !1 }
  };
  return typeof e == "function" ? e : { ...t, ...e ?? {} };
}, X1 = (e) => typeof e == "object" ? {
  type: (e == null ? void 0 : e.type) ?? "local",
  hideOnOffsetDates: (e == null ? void 0 : e.hideOnOffsetDates) ?? !1
} : {
  type: e,
  hideOnOffsetDates: !1
}, J1 = (e, t) => typeof e == "object" ? { enabled: !0, ...{
  noDisabledRange: !1,
  showLastInRange: !0,
  minMaxRawRange: !1,
  partialRange: !0,
  disableTimeRangeValidation: !1,
  maxRange: void 0,
  minRange: void 0,
  autoRange: void 0,
  fixedStart: !1,
  fixedEnd: !1
}, ...e } : {
  enabled: e,
  noDisabledRange: t.noDisabledRange,
  showLastInRange: t.showLastInRange,
  minMaxRawRange: t.minMaxRawRange,
  partialRange: t.partialRange,
  disableTimeRangeValidation: t.disableTimeRangeValidation,
  maxRange: t.maxRange,
  minRange: t.minRange,
  autoRange: t.autoRange,
  fixedStart: t.fixedStart,
  fixedEnd: t.fixedEnd
}, G1 = (e, t) => e ? typeof e == "string" ? { timezone: e, exactMatch: !1, dateInTz: void 0, emitTimezone: t, convertModel: !0 } : {
  timezone: e.timezone,
  exactMatch: e.exactMatch ?? !1,
  dateInTz: e.dateInTz ?? void 0,
  emitTimezone: t ?? e.emitTimezone,
  convertModel: e.convertModel ?? !0
} : { timezone: void 0, exactMatch: !1, emitTimezone: t }, wl = (e, t, n) => new Map(
  e.map((r) => {
    const a = Ni(r, t, n);
    return [Fi(a), a];
  })
), Q1 = (e, t) => e.length ? new Map(
  e.map((n) => {
    const r = Ni(n.date, t);
    return [Fi(r), n];
  })
) : null, Z1 = (e) => {
  var t;
  return {
    minDate: Wl(e.minDate, e.timezone, e.isSpecific),
    maxDate: Wl(e.maxDate, e.timezone, e.isSpecific),
    disabledDates: dl(e.disabledDates) ? wl(e.disabledDates, e.timezone, e.isSpecific) : e.disabledDates,
    allowedDates: dl(e.allowedDates) ? wl(e.allowedDates, e.timezone, e.isSpecific) : null,
    highlight: typeof e.highlight == "object" && dl((t = e.highlight) == null ? void 0 : t.dates) ? wl(e.highlight.dates, e.timezone) : e.highlight,
    markers: Q1(e.markers, e.timezone)
  };
}, ex = (e, t) => typeof e == "boolean" ? { enabled: e, dragSelect: !0, limit: +t } : {
  enabled: !!e,
  limit: e.limit ? +e.limit : null,
  dragSelect: e.dragSelect ?? !0
}, tx = (e) => ({
  ...Object.fromEntries(
    Object.keys(e).map((t) => {
      const n = t, r = e[n], a = typeof e[n] == "string" ? { [r]: !0 } : Object.fromEntries(r.map((s) => [s, !0]));
      return [t, a];
    })
  )
}), lt = (e) => {
  const t = () => {
    const U = e.enableSeconds ? ":ss" : "", A = e.enableMinutes ? ":mm" : "";
    return e.is24 ? `HH${A}${U}` : `hh${A}${U} aa`;
  }, n = () => {
    var U;
    return e.format ? e.format : e.monthPicker ? "MM/yyyy" : e.timePicker ? t() : e.weekPicker ? `${((U = k.value) == null ? void 0 : U.type) === "iso" ? "RR" : "ww"}-yyyy` : e.yearPicker ? "yyyy" : e.quarterPicker ? "QQQ/yyyy" : e.enableTimePicker ? `MM/dd/yyyy, ${t()}` : "MM/dd/yyyy";
  }, r = (U) => Cp(U, e.enableSeconds), a = () => b.value.enabled ? e.startTime && Array.isArray(e.startTime) ? [r(e.startTime[0]), r(e.startTime[1])] : null : e.startTime && !Array.isArray(e.startTime) ? r(e.startTime) : null, s = oe(() => B1(e.multiCalendars)), o = oe(() => a()), l = oe(() => V1(e.ariaLabels)), i = oe(() => Y1(e.filters)), c = oe(() => H1(e.transitions)), u = oe(() => q1(e.actionRow)), d = oe(
    () => j1(e.previewFormat, e.format, n())
  ), p = oe(() => U1(e.textInput)), y = oe(() => W1(e.inline)), w = oe(() => z1(e.config)), h = oe(() => K1(e.highlight)), k = oe(() => X1(e.weekNumbers)), D = oe(() => G1(e.timezone, e.emitTimezone)), T = oe(() => ex(e.multiDates, e.multiDatesLimit)), m = oe(
    () => Z1({
      minDate: e.minDate,
      maxDate: e.maxDate,
      disabledDates: e.disabledDates,
      allowedDates: e.allowedDates,
      highlight: h.value,
      markers: e.markers,
      timezone: D.value,
      isSpecific: e.monthPicker || e.yearPicker || e.quarterPicker
    })
  ), b = oe(
    () => J1(e.range, {
      minMaxRawRange: !1,
      maxRange: e.maxRange,
      minRange: e.minRange,
      noDisabledRange: e.noDisabledRange,
      showLastInRange: e.showLastInRange,
      partialRange: e.partialRange,
      disableTimeRangeValidation: e.disableTimeRangeValidation,
      autoRange: e.autoRange,
      fixedStart: e.fixedStart,
      fixedEnd: e.fixedEnd
    })
  ), W = oe(() => tx(e.ui));
  return {
    defaultedTransitions: c,
    defaultedMultiCalendars: s,
    defaultedStartTime: o,
    defaultedAriaLabels: l,
    defaultedFilters: i,
    defaultedActionRow: u,
    defaultedPreviewFormat: d,
    defaultedTextInput: p,
    defaultedInline: y,
    defaultedConfig: w,
    defaultedHighlight: h,
    defaultedWeekNumbers: k,
    defaultedRange: b,
    propDates: m,
    defaultedTz: D,
    defaultedMultiDates: T,
    defaultedUI: W,
    getDefaultPattern: n,
    getDefaultStartTime: a
  };
}, nx = (e, t, n) => {
  const r = /* @__PURE__ */ se(), { defaultedTextInput: a, defaultedRange: s, defaultedTz: o, defaultedMultiDates: l, getDefaultPattern: i } = lt(t), c = /* @__PURE__ */ se(""), u = /* @__PURE__ */ Ya(t, "format"), d = /* @__PURE__ */ Ya(t, "formatLocale");
  ze(
    r,
    () => {
      typeof t.onInternalModelChange == "function" && e("internal-model-change", r.value, fe(!0));
    },
    { deep: !0 }
  ), ze(s, (I, ve) => {
    I.enabled !== ve.enabled && (r.value = null);
  }), ze(u, () => {
    J();
  });
  const p = (I) => o.value.timezone && o.value.convertModel ? Xt(I, o.value.timezone) : I, y = (I) => {
    if (o.value.timezone && o.value.convertModel) {
      const ve = _1(o.value.timezone);
      return bw(I, ve);
    }
    return I;
  }, w = (I, ve, Pe = !1) => $p(
    I,
    t.format,
    t.formatLocale,
    a.value.rangeSeparator,
    t.modelAuto,
    ve ?? i(),
    Pe
  ), h = (I) => I ? t.modelType ? me(I) : {
    hours: qn(I),
    minutes: fr(I),
    seconds: t.enableSeconds ? oa(I) : 0
  } : null, k = (I) => t.modelType ? me(I) : { month: $e(I), year: Me(I) }, D = (I) => Array.isArray(I) ? l.value.enabled ? I.map((ve) => T(ve, Sn(ie(), ve))) : Ss(
    () => [
      Sn(ie(), I[0]),
      I[1] ? Sn(ie(), I[1]) : Xr(s.value.partialRange)
    ],
    s.value.enabled
  ) : Sn(ie(), +I), T = (I, ve) => (typeof I == "string" || typeof I == "number") && t.modelType ? le(I) : ve, m = (I) => Array.isArray(I) ? [
    T(
      I[0],
      lr(null, +I[0].hours, +I[0].minutes, I[0].seconds)
    ),
    T(
      I[1],
      lr(null, +I[1].hours, +I[1].minutes, I[1].seconds)
    )
  ] : T(I, lr(null, I.hours, I.minutes, I.seconds)), b = (I) => {
    const ve = Xe(ie(), { date: 1 });
    return Array.isArray(I) ? l.value.enabled ? I.map((Pe) => T(Pe, Ln(ve, +Pe.month, +Pe.year))) : Ss(
      () => [
        T(I[0], Ln(ve, +I[0].month, +I[0].year)),
        T(
          I[1],
          I[1] ? Ln(ve, +I[1].month, +I[1].year) : Xr(s.value.partialRange)
        )
      ],
      s.value.enabled
    ) : T(I, Ln(ve, +I.month, +I.year));
  }, W = (I) => {
    if (Array.isArray(I))
      return I.map((ve) => le(ve));
    throw new Error(Ii.dateArr("multi-dates"));
  }, U = (I) => {
    if (Array.isArray(I) && s.value.enabled) {
      const ve = I[0], Pe = I[1];
      return [
        ie(Array.isArray(ve) ? ve[0] : null),
        ie(Array.isArray(Pe) ? Pe[0] : null)
      ];
    }
    return ie(I[0]);
  }, A = (I) => t.modelAuto ? Array.isArray(I) ? [le(I[0]), le(I[1])] : t.autoApply ? [le(I)] : [le(I), null] : Array.isArray(I) ? Ss(
    () => I[1] ? [
      le(I[0]),
      I[1] ? le(I[1]) : Xr(s.value.partialRange)
    ] : [le(I[0])],
    s.value.enabled
  ) : le(I), R = () => {
    Array.isArray(r.value) && s.value.enabled && r.value.length === 1 && r.value.push(Xr(s.value.partialRange));
  }, L = () => {
    const I = r.value;
    return [
      me(I[0]),
      I[1] ? me(I[1]) : Xr(s.value.partialRange)
    ];
  }, H = () => r.value[1] ? L() : me(Tt(r.value[0])), $ = () => (r.value || []).map((I) => me(I)), M = (I = !1) => (I || R(), t.modelAuto ? H() : l.value.enabled ? $() : Array.isArray(r.value) ? Ss(() => L(), s.value.enabled) : me(Tt(r.value))), X = (I) => !I || Array.isArray(I) && !I.length ? null : t.timePicker ? m(Tt(I)) : t.monthPicker ? b(Tt(I)) : t.yearPicker ? D(Tt(I)) : l.value.enabled ? W(Tt(I)) : t.weekPicker ? U(Tt(I)) : A(Tt(I)), F = (I) => {
    const ve = X(I);
    zl(Tt(ve)) ? (r.value = Tt(ve), J()) : (r.value = null, c.value = "");
  }, x = () => {
    const I = (ve) => Pn(ve, a.value.format);
    return `${I(r.value[0])} ${a.value.rangeSeparator} ${r.value[1] ? I(r.value[1]) : ""}`;
  }, V = () => n.value && r.value ? Array.isArray(r.value) ? x() : Pn(r.value, a.value.format) : w(r.value), v = () => r.value ? l.value.enabled ? r.value.map((I) => w(I)).join("; ") : a.value.enabled && typeof a.value.format == "string" ? V() : w(r.value) : "", J = () => {
    !t.format || typeof t.format == "string" || a.value.enabled && typeof a.value.format == "string" ? c.value = v() : c.value = t.format(r.value);
  }, le = (I) => {
    if (t.utc) {
      const ve = new Date(I);
      return t.utc === "preserve" ? new Date(ve.getTime() + ve.getTimezoneOffset() * 6e4) : ve;
    }
    return t.modelType ? x1.includes(t.modelType) ? p(new Date(I)) : t.modelType === "format" && (typeof t.format == "string" || !t.format) ? p(
      ql(I, i(), /* @__PURE__ */ new Date(), { locale: d.value })
    ) : p(
      ql(I, t.modelType, /* @__PURE__ */ new Date(), { locale: d.value })
    ) : p(new Date(I));
  }, me = (I) => I ? t.utc ? C1(I, t.utc === "preserve", t.enableSeconds) : t.modelType ? t.modelType === "timestamp" ? +y(I) : t.modelType === "iso" ? y(I).toISOString() : t.modelType === "format" && (typeof t.format == "string" || !t.format) ? w(y(I)) : w(y(I), t.modelType, !0) : y(I) : "", _e = (I, ve = !1, Pe = !1) => {
    if (Pe) return I;
    if (e("update:model-value", I), o.value.emitTimezone && ve) {
      const G = Array.isArray(I) ? I.map((g) => Xt(Tt(g), o.value.emitTimezone)) : Xt(Tt(I), o.value.emitTimezone);
      e("update:model-timezone-value", G);
    }
  }, B = (I) => Array.isArray(r.value) ? l.value.enabled ? r.value.map((ve) => I(ve)) : [
    I(r.value[0]),
    r.value[1] ? I(r.value[1]) : Xr(s.value.partialRange)
  ] : I(Tt(r.value)), te = () => {
    if (Array.isArray(r.value)) {
      const I = $n(r.value[0], t.weekStart), ve = r.value[1] ? $n(r.value[1], t.weekStart) : [];
      return [I.map((Pe) => ie(Pe)), ve.map((Pe) => ie(Pe))];
    }
    return $n(r.value, t.weekStart).map((I) => ie(I));
  }, _ = (I, ve) => _e(Tt(B(I)), !1, ve), Q = (I) => {
    const ve = te();
    return I ? ve : e("update:model-value", te());
  }, fe = (I = !1) => (I || J(), t.monthPicker ? _(k, I) : t.timePicker ? _(h, I) : t.yearPicker ? _(Me, I) : t.weekPicker ? Q(I) : _e(M(I), !0, I));
  return {
    inputValue: c,
    internalModelValue: r,
    checkBeforeEmit: () => r.value ? s.value.enabled ? s.value.partialRange ? r.value.length >= 1 : r.value.length === 2 : !!r.value : !1,
    parseExternalModelValue: F,
    formatInputValue: J,
    emitModelValue: fe
  };
}, rx = (e, t) => {
  const { defaultedFilters: n, propDates: r } = lt(e), { validateMonthYearInRange: a } = mr(e), s = (u, d) => {
    let p = u;
    return n.value.months.includes($e(p)) ? (p = d ? pn(u, 1) : ia(u, 1), s(p, d)) : p;
  }, o = (u, d) => {
    let p = u;
    return n.value.years.includes(Me(p)) ? (p = d ? Ti(u, 1) : Sp(u, 1), o(p, d)) : p;
  }, l = (u, d = !1) => {
    const p = Xe(ie(), { month: e.month, year: e.year });
    let y = u ? pn(p, 1) : ia(p, 1);
    e.disableYearSelect && (y = Sn(y, e.year));
    let w = $e(y), h = Me(y);
    n.value.months.includes(w) && (y = s(y, u), w = $e(y), h = Me(y)), n.value.years.includes(h) && (y = o(y, u), h = Me(y)), a(w, h, u, e.preventMinMaxNavigation) && i(w, h, d);
  }, i = (u, d, p) => {
    t("update-month-year", { month: u, year: d, fromNav: p });
  }, c = oe(() => (u) => Np(
    Xe(ie(), { month: e.month, year: e.year }),
    r.value.maxDate,
    r.value.minDate,
    e.preventMinMaxNavigation,
    u
  ));
  return { handleMonthYearChange: l, isDisabled: c, updateMonthYear: i };
}, Do = {
  multiCalendars: { type: [Boolean, Number, String, Object], default: void 0 },
  modelValue: { type: [String, Date, Array, Object, Number], default: null },
  modelType: { type: String, default: null },
  position: { type: String, default: "center" },
  dark: { type: Boolean, default: !1 },
  format: {
    type: [String, Function],
    default: () => null
  },
  autoPosition: { type: Boolean, default: !0 },
  altPosition: { type: Function, default: null },
  transitions: { type: [Boolean, Object], default: !0 },
  formatLocale: { type: Object, default: null },
  utc: { type: [Boolean, String], default: !1 },
  ariaLabels: { type: Object, default: () => ({}) },
  offset: { type: [Number, String], default: 10 },
  hideNavigation: { type: Array, default: () => [] },
  timezone: { type: [String, Object], default: null },
  emitTimezone: { type: String, default: null },
  vertical: { type: Boolean, default: !1 },
  disableMonthYearSelect: { type: Boolean, default: !1 },
  disableYearSelect: { type: Boolean, default: !1 },
  menuClassName: { type: String, default: null },
  dayClass: {
    type: Function,
    default: null
  },
  yearRange: { type: Array, default: () => [1900, 2100] },
  calendarCellClassName: { type: String, default: null },
  enableTimePicker: { type: Boolean, default: !0 },
  autoApply: { type: Boolean, default: !1 },
  disabledDates: { type: [Array, Function], default: () => [] },
  monthNameFormat: { type: String, default: "short" },
  startDate: { type: [Date, String], default: null },
  startTime: { type: [Object, Array], default: null },
  hideOffsetDates: { type: Boolean, default: !1 },
  autoRange: { type: [Number, String], default: null },
  noToday: { type: Boolean, default: !1 },
  disabledWeekDays: { type: Array, default: () => [] },
  allowedDates: { type: Array, default: null },
  nowButtonLabel: { type: String, default: "Now" },
  markers: { type: Array, default: () => [] },
  escClose: { type: Boolean, default: !0 },
  spaceConfirm: { type: Boolean, default: !0 },
  monthChangeOnArrows: { type: Boolean, default: !0 },
  presetDates: { type: Array, default: () => [] },
  flow: { type: Array, default: () => [] },
  partialFlow: { type: Boolean, default: !1 },
  preventMinMaxNavigation: { type: Boolean, default: !1 },
  minRange: { type: [Number, String], default: null },
  maxRange: { type: [Number, String], default: null },
  multiDatesLimit: { type: [Number, String], default: null },
  reverseYears: { type: Boolean, default: !1 },
  weekPicker: { type: Boolean, default: !1 },
  filters: { type: Object, default: () => ({}) },
  arrowNavigation: { type: Boolean, default: !1 },
  disableTimeRangeValidation: { type: Boolean, default: !1 },
  highlight: {
    type: [Function, Object],
    default: null
  },
  teleport: { type: [Boolean, String, Object], default: null },
  teleportCenter: { type: Boolean, default: !1 },
  locale: { type: String, default: "en-Us" },
  weekNumName: { type: String, default: "W" },
  weekStart: { type: [Number, String], default: 1 },
  weekNumbers: {
    type: [String, Function, Object],
    default: null
  },
  calendarClassName: { type: String, default: null },
  monthChangeOnScroll: { type: [Boolean, String], default: !0 },
  dayNames: {
    type: [Function, Array],
    default: null
  },
  monthPicker: { type: Boolean, default: !1 },
  customProps: { type: Object, default: null },
  yearPicker: { type: Boolean, default: !1 },
  modelAuto: { type: Boolean, default: !1 },
  selectText: { type: String, default: "Select" },
  cancelText: { type: String, default: "Cancel" },
  previewFormat: {
    type: [String, Function],
    default: () => ""
  },
  multiDates: { type: [Object, Boolean], default: !1 },
  partialRange: { type: Boolean, default: !0 },
  ignoreTimeValidation: { type: Boolean, default: !1 },
  minDate: { type: [Date, String], default: null },
  maxDate: { type: [Date, String], default: null },
  minTime: { type: Object, default: null },
  maxTime: { type: Object, default: null },
  name: { type: String, default: null },
  placeholder: { type: String, default: "" },
  hideInputIcon: { type: Boolean, default: !1 },
  clearable: { type: Boolean, default: !0 },
  state: { type: Boolean, default: null },
  required: { type: Boolean, default: !1 },
  autocomplete: { type: String, default: "off" },
  inputClassName: { type: String, default: null },
  fixedStart: { type: Boolean, default: !1 },
  fixedEnd: { type: Boolean, default: !1 },
  timePicker: { type: Boolean, default: !1 },
  enableSeconds: { type: Boolean, default: !1 },
  is24: { type: Boolean, default: !0 },
  noHoursOverlay: { type: Boolean, default: !1 },
  noMinutesOverlay: { type: Boolean, default: !1 },
  noSecondsOverlay: { type: Boolean, default: !1 },
  hoursGridIncrement: { type: [String, Number], default: 1 },
  minutesGridIncrement: { type: [String, Number], default: 5 },
  secondsGridIncrement: { type: [String, Number], default: 5 },
  hoursIncrement: { type: [Number, String], default: 1 },
  minutesIncrement: { type: [Number, String], default: 1 },
  secondsIncrement: { type: [Number, String], default: 1 },
  range: { type: [Boolean, Object], default: !1 },
  uid: { type: String, default: null },
  disabled: { type: Boolean, default: !1 },
  readonly: { type: Boolean, default: !1 },
  inline: { type: [Boolean, Object], default: !1 },
  textInput: { type: [Boolean, Object], default: !1 },
  noDisabledRange: { type: Boolean, default: !1 },
  sixWeeks: { type: [Boolean, String], default: !1 },
  actionRow: { type: Object, default: () => ({}) },
  focusStartDate: { type: Boolean, default: !1 },
  disabledTimes: { type: [Function, Array], default: void 0 },
  showLastInRange: { type: Boolean, default: !0 },
  timePickerInline: { type: Boolean, default: !1 },
  calendar: { type: Function, default: null },
  config: { type: Object, default: void 0 },
  quarterPicker: { type: Boolean, default: !1 },
  yearFirst: { type: Boolean, default: !1 },
  loading: { type: Boolean, default: !1 },
  onInternalModelChange: { type: [Function, Object], default: null },
  enableMinutes: { type: Boolean, default: !0 },
  ui: { type: Object, default: () => ({}) }
}, vn = {
  ...Do,
  shadow: { type: Boolean, default: !1 },
  flowStep: { type: Number, default: 0 },
  internalModelValue: { type: [Date, Array], default: null },
  noOverlayFocus: { type: Boolean, default: !1 },
  collapse: { type: Boolean, default: !1 },
  menuWrapRef: { type: Object, default: null },
  getInputRect: { type: Function, default: () => ({}) },
  isTextInputDate: { type: Boolean, default: !1 }
}, ax = ["title"], sx = ["disabled"], ox = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "ActionRow",
  props: {
    menuMount: { type: Boolean, default: !1 },
    calendarWidth: { type: Number, default: 0 },
    ...vn
  },
  emits: ["close-picker", "select-date", "select-now", "invalid-select"],
  setup(e, { emit: t }) {
    const n = t, r = e, {
      defaultedActionRow: a,
      defaultedPreviewFormat: s,
      defaultedMultiCalendars: o,
      defaultedTextInput: l,
      defaultedInline: i,
      defaultedRange: c,
      defaultedMultiDates: u,
      getDefaultPattern: d
    } = lt(r), { isTimeValid: p, isMonthValid: y } = mr(r), { buildMatrix: w } = pr(), h = /* @__PURE__ */ se(null), k = /* @__PURE__ */ se(null), D = /* @__PURE__ */ se(!1), T = /* @__PURE__ */ se({}), m = /* @__PURE__ */ se(null), b = /* @__PURE__ */ se(null);
    _t(() => {
      r.arrowNavigation && w([gt(h), gt(k)], "actionRow"), W(), window.addEventListener("resize", W);
    }), as(() => {
      window.removeEventListener("resize", W);
    });
    const W = () => {
      D.value = !1, setTimeout(() => {
        var x, V;
        const v = (x = m.value) == null ? void 0 : x.getBoundingClientRect(), J = (V = b.value) == null ? void 0 : V.getBoundingClientRect();
        v && J && (T.value.maxWidth = `${J.width - v.width - 20}px`), D.value = !0;
      }, 0);
    }, U = oe(() => c.value.enabled && !c.value.partialRange && r.internalModelValue ? r.internalModelValue.length === 2 : !0), A = oe(
      () => !p.value(r.internalModelValue) || !y.value(r.internalModelValue) || !U.value
    ), R = () => {
      const x = s.value;
      return r.timePicker || r.monthPicker, x(Tt(r.internalModelValue));
    }, L = () => {
      const x = r.internalModelValue;
      return o.value.count > 0 ? `${H(x[0])} - ${H(x[1])}` : [H(x[0]), H(x[1])];
    }, H = (x) => $p(
      x,
      s.value,
      r.formatLocale,
      l.value.rangeSeparator,
      r.modelAuto,
      d()
    ), $ = oe(() => !r.internalModelValue || !r.menuMount ? "" : typeof s.value == "string" ? Array.isArray(r.internalModelValue) ? r.internalModelValue.length === 2 && r.internalModelValue[1] ? L() : u.value.enabled ? r.internalModelValue.map((x) => `${H(x)}`) : r.modelAuto ? `${H(r.internalModelValue[0])}` : `${H(r.internalModelValue[0])} -` : H(r.internalModelValue) : R()), M = () => u.value.enabled ? "; " : " - ", X = oe(
      () => Array.isArray($.value) ? $.value.join(M()) : $.value
    ), F = () => {
      p.value(r.internalModelValue) && y.value(r.internalModelValue) && U.value ? n("select-date") : n("invalid-select");
    };
    return (x, V) => (Y(), Z("div", {
      ref_key: "actionRowRef",
      ref: b,
      class: "dp__action_row"
    }, [
      x.$slots["action-row"] ? we(x.$slots, "action-row", St(bt({ key: 0 }, {
        internalModelValue: x.internalModelValue,
        disabled: A.value,
        selectDate: () => x.$emit("select-date"),
        closePicker: () => x.$emit("close-picker")
      }))) : (Y(), Z(Te, { key: 1 }, [
        E(a).showPreview ? (Y(), Z("div", {
          key: 0,
          class: "dp__selection_preview",
          title: X.value,
          style: Pt(T.value)
        }, [
          x.$slots["action-preview"] && D.value ? we(x.$slots, "action-preview", {
            key: 0,
            value: x.internalModelValue
          }) : ae("", !0),
          !x.$slots["action-preview"] && D.value ? (Y(), Z(Te, { key: 1 }, [
            hn(Fe(X.value), 1)
          ], 64)) : ae("", !0)
        ], 12, ax)) : ae("", !0),
        Se("div", {
          ref_key: "actionBtnContainer",
          ref: m,
          class: "dp__action_buttons",
          "data-dp-element": "action-row"
        }, [
          x.$slots["action-buttons"] ? we(x.$slots, "action-buttons", {
            key: 0,
            value: x.internalModelValue
          }) : ae("", !0),
          x.$slots["action-buttons"] ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
            !E(i).enabled && E(a).showCancel ? (Y(), Z("button", {
              key: 0,
              ref_key: "cancelButtonRef",
              ref: h,
              type: "button",
              class: "dp__action_button dp__action_cancel",
              onClick: V[0] || (V[0] = (v) => x.$emit("close-picker")),
              onKeydown: V[1] || (V[1] = (v) => E(zt)(v, () => x.$emit("close-picker")))
            }, Fe(x.cancelText), 545)) : ae("", !0),
            E(a).showNow ? (Y(), Z("button", {
              key: 1,
              type: "button",
              class: "dp__action_button dp__action_cancel",
              onClick: V[2] || (V[2] = (v) => x.$emit("select-now")),
              onKeydown: V[3] || (V[3] = (v) => E(zt)(v, () => x.$emit("select-now")))
            }, Fe(x.nowButtonLabel), 33)) : ae("", !0),
            E(a).showSelect ? (Y(), Z("button", {
              key: 2,
              ref_key: "selectButtonRef",
              ref: k,
              type: "button",
              class: "dp__action_button dp__action_select",
              disabled: A.value,
              "data-test": "select-button",
              onKeydown: V[4] || (V[4] = (v) => E(zt)(v, () => F())),
              onClick: F
            }, Fe(x.selectText), 41, sx)) : ae("", !0)
          ], 64))
        ], 512)
      ], 64))
    ], 512));
  }
}), lx = { class: "dp__selection_grid_header" }, ix = ["aria-selected", "aria-disabled", "data-test", "onClick", "onKeydown", "onMouseover"], ux = ["aria-label"], ds = /* @__PURE__ */ Dt({
  __name: "SelectionOverlay",
  props: {
    items: {},
    type: {},
    isLast: { type: Boolean },
    arrowNavigation: { type: Boolean },
    skipButtonRef: { type: Boolean },
    headerRefs: {},
    hideNavigation: {},
    escClose: { type: Boolean },
    useRelative: { type: Boolean },
    height: {},
    textInput: { type: [Boolean, Object] },
    config: {},
    noOverlayFocus: { type: Boolean },
    focusValue: {},
    menuWrapRef: {},
    ariaLabels: {}
  },
  emits: ["selected", "toggle", "reset-flow", "hover-value"],
  setup(e, { expose: t, emit: n }) {
    const { setSelectionGrid: r, buildMultiLevelMatrix: a, setMonthPicker: s } = pr(), o = n, l = e, { defaultedAriaLabels: i, defaultedTextInput: c, defaultedConfig: u } = lt(
      l
    ), { hideNavigationButtons: d } = No(), p = /* @__PURE__ */ se(!1), y = /* @__PURE__ */ se(null), w = /* @__PURE__ */ se(null), h = /* @__PURE__ */ se([]), k = /* @__PURE__ */ se(), D = /* @__PURE__ */ se(null), T = /* @__PURE__ */ se(0), m = /* @__PURE__ */ se(null);
    wd(() => {
      y.value = null;
    }), _t(() => {
      Et().then(() => $()), l.noOverlayFocus || W(), b(!0);
    }), as(() => b(!1));
    const b = (B) => {
      var te;
      l.arrowNavigation && ((te = l.headerRefs) != null && te.length ? s(B) : r(B));
    }, W = () => {
      var B;
      const te = gt(w);
      te && (c.value.enabled || (y.value ? (B = y.value) == null || B.focus({ preventScroll: !0 }) : te.focus({ preventScroll: !0 })), p.value = te.clientHeight < te.scrollHeight);
    }, U = oe(
      () => ({
        dp__overlay: !0,
        "dp--overlay-absolute": !l.useRelative,
        "dp--overlay-relative": l.useRelative
      })
    ), A = oe(
      () => l.useRelative ? { height: `${l.height}px`, width: "260px" } : void 0
    ), R = oe(() => ({
      dp__overlay_col: !0
    })), L = oe(
      () => ({
        dp__btn: !0,
        dp__button: !0,
        dp__overlay_action: !0,
        dp__over_action_scroll: p.value,
        dp__button_bottom: l.isLast
      })
    ), H = oe(() => {
      var B, te;
      return {
        dp__overlay_container: !0,
        dp__container_flex: ((B = l.items) == null ? void 0 : B.length) <= 6,
        dp__container_block: ((te = l.items) == null ? void 0 : te.length) > 6
      };
    });
    ze(
      () => l.items,
      () => $(!1),
      { deep: !0 }
    );
    const $ = (B = !0) => {
      Et().then(() => {
        const te = gt(y), _ = gt(w), Q = gt(D), fe = gt(m), I = Q ? Q.getBoundingClientRect().height : 0;
        _ && (_.getBoundingClientRect().height ? T.value = _.getBoundingClientRect().height - I : T.value = u.value.modeHeight - I), te && fe && B && (fe.scrollTop = te.offsetTop - fe.offsetTop - (T.value / 2 - te.getBoundingClientRect().height) - I);
      });
    }, M = (B) => {
      B.disabled || o("selected", B.value);
    }, X = () => {
      o("toggle"), o("reset-flow");
    }, F = () => {
      l.escClose && X();
    }, x = (B, te, _, Q) => {
      B && ((te.active || te.value === l.focusValue) && (y.value = B), l.arrowNavigation && (Array.isArray(h.value[_]) ? h.value[_][Q] = B : h.value[_] = [B], V()));
    }, V = () => {
      var B, te;
      const _ = (B = l.headerRefs) != null && B.length ? [l.headerRefs].concat(h.value) : h.value.concat([l.skipButtonRef ? [] : [D.value]]);
      a(Tt(_), (te = l.headerRefs) != null && te.length ? "monthPicker" : "selectionGrid");
    }, v = (B) => {
      l.arrowNavigation || or(B, u.value, !0);
    }, J = (B) => {
      k.value = B, o("hover-value", B);
    }, le = () => {
      if (X(), !l.isLast) {
        const B = E1(l.menuWrapRef ?? null, "action-row");
        if (B) {
          const te = Ap(B);
          te == null || te.focus();
        }
      }
    }, me = (B) => {
      switch (B.key) {
        case st.esc:
          return F();
        case st.arrowLeft:
          return v(B);
        case st.arrowRight:
          return v(B);
        case st.arrowUp:
          return v(B);
        case st.arrowDown:
          return v(B);
        default:
          return;
      }
    }, _e = (B) => {
      if (B.key === st.enter) return X();
      if (B.key === st.tab) return le();
    };
    return t({ focusGrid: W }), (B, te) => {
      var _;
      return Y(), Z("div", {
        ref_key: "gridWrapRef",
        ref: w,
        class: Re(U.value),
        style: Pt(A.value),
        role: "dialog",
        tabindex: "0",
        onKeydown: me,
        onClick: te[0] || (te[0] = ta(() => {
        }, ["prevent"]))
      }, [
        Se("div", {
          ref_key: "containerRef",
          ref: m,
          class: Re(H.value),
          role: "grid",
          style: Pt({ "--dp-overlay-height": `${T.value}px` })
        }, [
          Se("div", lx, [
            we(B.$slots, "header")
          ]),
          B.$slots.overlay ? we(B.$slots, "overlay", { key: 0 }) : (Y(!0), Z(Te, { key: 1 }, Ye(B.items, (Q, fe) => (Y(), Z("div", {
            key: fe,
            class: Re(["dp__overlay_row", { dp__flex_row: B.items.length >= 3 }]),
            role: "row"
          }, [
            (Y(!0), Z(Te, null, Ye(Q, (I, ve) => (Y(), Z("div", {
              key: I.value,
              ref_for: !0,
              ref: (Pe) => x(Pe, I, fe, ve),
              role: "gridcell",
              class: Re(R.value),
              "aria-selected": I.active || void 0,
              "aria-disabled": I.disabled || void 0,
              tabindex: "0",
              "data-test": I.text,
              onClick: ta((Pe) => M(I), ["prevent"]),
              onKeydown: (Pe) => E(zt)(Pe, () => M(I), !0),
              onMouseover: (Pe) => J(I.value)
            }, [
              Se("div", {
                class: Re(I.className)
              }, [
                B.$slots.item ? we(B.$slots, "item", {
                  key: 0,
                  item: I
                }) : ae("", !0),
                B.$slots.item ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
                  hn(Fe(I.text), 1)
                ], 64))
              ], 2)
            ], 42, ix))), 128))
          ], 2))), 128))
        ], 6),
        B.$slots["button-icon"] ? Vn((Y(), Z("button", {
          key: 0,
          ref_key: "toggleButton",
          ref: D,
          type: "button",
          "aria-label": (_ = E(i)) == null ? void 0 : _.toggleOverlay,
          class: Re(L.value),
          tabindex: "0",
          onClick: X,
          onKeydown: _e
        }, [
          we(B.$slots, "button-icon")
        ], 42, ux)), [
          [As, !E(d)(B.hideNavigation, B.type)]
        ]) : ae("", !0)
      ], 38);
    };
  }
}), Ro = /* @__PURE__ */ Dt({
  __name: "InstanceWrap",
  props: {
    multiCalendars: {},
    stretch: { type: Boolean },
    collapse: { type: Boolean }
  },
  setup(e) {
    const t = e, n = oe(
      () => t.multiCalendars > 0 ? [...Array(t.multiCalendars).keys()] : [0]
    ), r = oe(() => ({
      dp__instance_calendar: t.multiCalendars > 0
    }));
    return (a, s) => (Y(), Z("div", {
      class: Re({
        dp__menu_inner: !a.stretch,
        "dp--menu--inner-stretched": a.stretch,
        dp__flex_display: a.multiCalendars > 0,
        "dp--flex-display-collapsed": a.collapse
      })
    }, [
      (Y(!0), Z(Te, null, Ye(n.value, (o, l) => (Y(), Z("div", {
        key: o,
        class: Re(r.value)
      }, [
        we(a.$slots, "default", {
          instance: o,
          index: l
        })
      ], 2))), 128))
    ], 2));
  }
}), cx = ["aria-label", "aria-disabled"], ja = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "ArrowBtn",
  props: {
    ariaLabel: {},
    disabled: { type: Boolean }
  },
  emits: ["activate", "set-ref"],
  setup(e, { emit: t }) {
    const n = t, r = /* @__PURE__ */ se(null);
    return _t(() => n("set-ref", r)), (a, s) => (Y(), Z("button", {
      ref_key: "elRef",
      ref: r,
      type: "button",
      class: "dp__btn dp--arrow-btn-nav",
      tabindex: "0",
      "aria-label": a.ariaLabel,
      "aria-disabled": a.disabled || void 0,
      onClick: s[0] || (s[0] = (o) => a.$emit("activate")),
      onKeydown: s[1] || (s[1] = (o) => E(zt)(o, () => a.$emit("activate"), !0))
    }, [
      Se("span", {
        class: Re(["dp__inner_nav", { dp__inner_nav_disabled: a.disabled }])
      }, [
        we(a.$slots, "default")
      ], 2)
    ], 40, cx));
  }
}), dx = { class: "dp--year-mode-picker" }, fx = ["aria-label", "data-test"], Vp = /* @__PURE__ */ Dt({
  __name: "YearModePicker",
  props: {
    ...vn,
    showYearPicker: { type: Boolean, default: !1 },
    items: { type: Array, default: () => [] },
    instance: { type: Number, default: 0 },
    year: { type: Number, default: 0 },
    isDisabled: { type: Function, default: () => !1 }
  },
  emits: ["toggle-year-picker", "year-select", "handle-year"],
  setup(e, { emit: t }) {
    const n = t, r = e, { showRightIcon: a, showLeftIcon: s } = No(), { defaultedConfig: o, defaultedMultiCalendars: l, defaultedAriaLabels: i, defaultedTransitions: c, defaultedUI: u } = lt(r), { showTransition: d, transitionName: p } = fs(c), y = (k = !1, D) => {
      n("toggle-year-picker", { flow: k, show: D });
    }, w = (k) => {
      n("year-select", k);
    }, h = (k = !1) => {
      n("handle-year", k);
    };
    return (k, D) => {
      var T, m, b, W, U;
      return Y(), Z("div", dx, [
        E(s)(E(l), e.instance) ? (Y(), Ee(ja, {
          key: 0,
          ref: "mpPrevIconRef",
          "aria-label": (T = E(i)) == null ? void 0 : T.prevYear,
          disabled: e.isDisabled(!1),
          class: Re((m = E(u)) == null ? void 0 : m.navBtnPrev),
          onActivate: D[0] || (D[0] = (A) => h(!1))
        }, {
          default: Ne(() => [
            k.$slots["arrow-left"] ? we(k.$slots, "arrow-left", { key: 0 }) : ae("", !0),
            k.$slots["arrow-left"] ? ae("", !0) : (Y(), Ee(E(Mi), { key: 1 }))
          ]),
          _: 3
        }, 8, ["aria-label", "disabled", "class"])) : ae("", !0),
        Se("button", {
          ref: "mpYearButtonRef",
          class: "dp__btn dp--year-select",
          type: "button",
          "aria-label": (b = E(i)) == null ? void 0 : b.openYearsOverlay,
          "data-test": `year-mode-btn-${e.instance}`,
          onClick: D[1] || (D[1] = () => y(!1)),
          onKeydown: D[2] || (D[2] = ef(() => y(!1), ["enter"]))
        }, [
          k.$slots.year ? we(k.$slots, "year", {
            key: 0,
            year: e.year
          }) : ae("", !0),
          k.$slots.year ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
            hn(Fe(e.year), 1)
          ], 64))
        ], 40, fx),
        E(a)(E(l), e.instance) ? (Y(), Ee(ja, {
          key: 1,
          ref: "mpNextIconRef",
          "aria-label": (W = E(i)) == null ? void 0 : W.nextYear,
          disabled: e.isDisabled(!0),
          class: Re((U = E(u)) == null ? void 0 : U.navBtnNext),
          onActivate: D[3] || (D[3] = (A) => h(!0))
        }, {
          default: Ne(() => [
            k.$slots["arrow-right"] ? we(k.$slots, "arrow-right", { key: 0 }) : ae("", !0),
            k.$slots["arrow-right"] ? ae("", !0) : (Y(), Ee(E(Ei), { key: 1 }))
          ]),
          _: 3
        }, 8, ["aria-label", "disabled", "class"])) : ae("", !0),
        Ke(da, {
          name: E(p)(e.showYearPicker),
          css: E(d)
        }, {
          default: Ne(() => [
            e.showYearPicker ? (Y(), Ee(ds, {
              key: 0,
              items: e.items,
              "text-input": k.textInput,
              "esc-close": k.escClose,
              config: k.config,
              "is-last": k.autoApply && !E(o).keepActionRow,
              "hide-navigation": k.hideNavigation,
              "aria-labels": k.ariaLabels,
              type: "year",
              onToggle: y,
              onSelected: D[4] || (D[4] = (A) => w(A))
            }, Lt({
              "button-icon": Ne(() => [
                k.$slots["calendar-icon"] ? we(k.$slots, "calendar-icon", { key: 0 }) : ae("", !0),
                k.$slots["calendar-icon"] ? ae("", !0) : (Y(), Ee(E(ma), { key: 1 }))
              ]),
              _: 2
            }, [
              k.$slots["year-overlay-value"] ? {
                name: "item",
                fn: Ne(({ item: A }) => [
                  we(k.$slots, "year-overlay-value", {
                    text: A.text,
                    value: A.value
                  })
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["items", "text-input", "esc-close", "config", "is-last", "hide-navigation", "aria-labels"])) : ae("", !0)
          ]),
          _: 3
        }, 8, ["name", "css"])
      ]);
    };
  }
}), Vi = (e, t, n) => {
  if (t.value && Array.isArray(t.value))
    if (t.value.some((r) => Ie(e, r))) {
      const r = t.value.filter((a) => !Ie(a, e));
      t.value = r.length ? r : null;
    } else (n && +n > t.value.length || !n) && t.value.push(e);
  else
    t.value = [e];
}, Bi = (e, t, n) => {
  let r = e.value ? e.value.slice() : [];
  return r.length === 2 && r[1] !== null && (r = []), r.length ? ut(t, r[0]) ? (r.unshift(t), n("range-start", r[0]), n("range-start", r[1])) : (r[1] = t, n("range-end", t)) : (r = [t], n("range-start", t)), r;
}, Co = (e, t, n, r) => {
  e && (e[0] && e[1] && n && t("auto-apply"), e[0] && !e[1] && r && n && t("auto-apply"));
}, Bp = (e) => {
  Array.isArray(e.value) && e.value.length <= 2 && e.range ? e.modelValue.value = e.value.map((t) => Xt(ie(t), e.timezone)) : Array.isArray(e.value) || (e.modelValue.value = Xt(ie(e.value), e.timezone));
}, jp = (e, t, n, r) => Array.isArray(t.value) && (t.value.length === 2 || t.value.length === 1 && r.value.partialRange) ? r.value.fixedStart && (pt(e, t.value[0]) || Ie(e, t.value[0])) ? [t.value[0], e] : r.value.fixedEnd && (ut(e, t.value[1]) || Ie(e, t.value[1])) ? [e, t.value[1]] : (n("invalid-fixed-range", e), t.value) : [], Hp = ({
  multiCalendars: e,
  range: t,
  highlight: n,
  propDates: r,
  calendars: a,
  modelValue: s,
  props: o,
  filters: l,
  year: i,
  month: c,
  emit: u
}) => {
  const d = oe(() => $i(o.yearRange, o.locale, o.reverseYears)), p = /* @__PURE__ */ se([!1]), y = oe(() => (H, $) => {
    const M = Xe(fn(/* @__PURE__ */ new Date()), {
      month: c.value(H),
      year: i.value(H)
    }), X = $ ? dp(M) : Qa(M);
    return Np(
      X,
      r.value.maxDate,
      r.value.minDate,
      o.preventMinMaxNavigation,
      $
    );
  }), w = () => Array.isArray(s.value) && e.value.solo && s.value[1], h = () => {
    for (let H = 0; H < e.value.count; H++)
      if (H === 0)
        a.value[H] = a.value[0];
      else if (H === e.value.count - 1 && w())
        a.value[H] = {
          month: $e(s.value[1]),
          year: Me(s.value[1])
        };
      else {
        const $ = Xe(ie(), a.value[H - 1]);
        a.value[H] = { month: $e($), year: Me(Ti($, 1)) };
      }
  }, k = (H) => {
    if (!H) return h();
    const $ = Xe(ie(), a.value[H]);
    return a.value[0].year = Me(Sp($, e.value.count - 1)), h();
  }, D = (H, $) => {
    const M = Sw($, H);
    return t.value.showLastInRange && M > 1 ? $ : H;
  }, T = (H) => o.focusStartDate || e.value.solo ? H[0] : H[1] ? D(H[0], H[1]) : H[0], m = () => {
    if (s.value) {
      const H = Array.isArray(s.value) ? T(s.value) : s.value;
      a.value[0] = { month: $e(H), year: Me(H) };
    }
  }, b = () => {
    m(), e.value.count && h();
  };
  ze(s, (H, $) => {
    o.isTextInputDate && JSON.stringify(H ?? {}) !== JSON.stringify($ ?? {}) && b();
  }), _t(() => {
    b();
  });
  const W = (H, $) => {
    a.value[$].year = H, u("update-month-year", { instance: $, year: H, month: a.value[$].month }), e.value.count && !e.value.solo && k($);
  }, U = oe(() => (H) => ua(d.value, ($) => {
    var M;
    const X = i.value(H) === $.value, F = es(
      $.value,
      ca(r.value.minDate),
      ca(r.value.maxDate)
    ) || ((M = l.value.years) == null ? void 0 : M.includes(i.value(H))), x = Li(n.value, $.value);
    return { active: X, disabled: F, highlighted: x };
  })), A = (H, $) => {
    W(H, $), L($);
  }, R = (H, $ = !1) => {
    if (!y.value(H, $)) {
      const M = $ ? i.value(H) + 1 : i.value(H) - 1;
      W(M, H);
    }
  }, L = (H, $ = !1, M) => {
    $ || u("reset-flow"), M !== void 0 ? p.value[H] = M : p.value[H] = !p.value[H], p.value[H] ? u("overlay-toggle", { open: !0, overlay: Nt.year }) : (u("overlay-closed"), u("overlay-toggle", { open: !1, overlay: Nt.year }));
  };
  return {
    isDisabled: y,
    groupedYears: U,
    showYearPicker: p,
    selectYear: W,
    toggleYearPicker: L,
    handleYearSelect: A,
    handleYear: R
  };
}, px = (e, t) => {
  const {
    defaultedMultiCalendars: n,
    defaultedAriaLabels: r,
    defaultedTransitions: a,
    defaultedConfig: s,
    defaultedRange: o,
    defaultedHighlight: l,
    propDates: i,
    defaultedTz: c,
    defaultedFilters: u,
    defaultedMultiDates: d
  } = lt(e), p = () => {
    e.isTextInputDate && b(Me(ie(e.startDate)), 0);
  }, { modelValue: y, year: w, month: h, calendars: k } = ps(e, t, p), D = oe(() => Op(e.formatLocale, e.locale, e.monthNameFormat)), T = /* @__PURE__ */ se(null), { checkMinMaxRange: m } = mr(e), {
    selectYear: b,
    groupedYears: W,
    showYearPicker: U,
    toggleYearPicker: A,
    handleYearSelect: R,
    handleYear: L,
    isDisabled: H
  } = Hp({
    modelValue: y,
    multiCalendars: n,
    range: o,
    highlight: l,
    calendars: k,
    year: w,
    propDates: i,
    month: h,
    filters: u,
    props: e,
    emit: t
  });
  _t(() => {
    e.startDate && (y.value && e.focusStartDate || !y.value) && b(Me(ie(e.startDate)), 0);
  });
  const $ = (_) => _ ? { month: $e(_), year: Me(_) } : { month: null, year: null }, M = () => y.value ? Array.isArray(y.value) ? y.value.map((_) => $(_)) : $(y.value) : $(), X = (_, Q) => {
    const fe = k.value[_], I = M();
    return Array.isArray(I) ? I.some((ve) => ve.year === (fe == null ? void 0 : fe.year) && ve.month === Q) : (fe == null ? void 0 : fe.year) === I.year && Q === I.month;
  }, F = (_, Q, fe) => {
    var I, ve;
    const Pe = M();
    return Array.isArray(Pe) ? w.value(Q) === ((I = Pe[fe]) == null ? void 0 : I.year) && _ === ((ve = Pe[fe]) == null ? void 0 : ve.month) : !1;
  }, x = (_, Q) => {
    if (o.value.enabled) {
      const fe = M();
      if (Array.isArray(y.value) && Array.isArray(fe)) {
        const I = F(_, Q, 0) || F(_, Q, 1), ve = Ln(fn(ie()), _, w.value(Q));
        return Eo(y.value, T.value, ve) && !I;
      }
      return !1;
    }
    return !1;
  }, V = oe(() => (_) => ua(D.value, (Q) => {
    var fe;
    const I = X(_, Q.value), ve = es(
      Q.value,
      Ep(w.value(_), i.value.minDate),
      Dp(w.value(_), i.value.maxDate)
    ) || L1(i.value.disabledDates, w.value(_)).includes(Q.value) || ((fe = u.value.months) == null ? void 0 : fe.includes(Q.value)), Pe = x(Q.value, _), G = Ip(l.value, Q.value, w.value(_));
    return { active: I, disabled: ve, isBetween: Pe, highlighted: G };
  })), v = (_, Q) => Ln(fn(ie()), _, w.value(Q)), J = (_, Q) => {
    const fe = y.value ? y.value : fn(/* @__PURE__ */ new Date());
    y.value = Ln(fe, _, w.value(Q)), t("auto-apply"), t("update-flow-step");
  }, le = (_, Q) => {
    const fe = v(_, Q);
    o.value.fixedEnd || o.value.fixedStart ? y.value = jp(fe, y, t, o) : y.value ? m(fe, y.value) && (y.value = Bi(y, v(_, Q), t)) : y.value = [v(_, Q)], Et().then(() => {
      Co(y.value, t, e.autoApply, e.modelAuto);
    });
  }, me = (_, Q) => {
    Vi(v(_, Q), y, d.value.limit), t("auto-apply", !0);
  }, _e = (_, Q) => (k.value[Q].month = _, te(Q, k.value[Q].year, _), d.value.enabled ? me(_, Q) : o.value.enabled ? le(_, Q) : J(_, Q)), B = (_, Q) => {
    b(_, Q), te(Q, _, null);
  }, te = (_, Q, fe) => {
    let I = fe;
    if (!I && I !== 0) {
      const ve = M();
      I = Array.isArray(ve) ? ve[_].month : ve.month;
    }
    t("update-month-year", { instance: _, year: Q, month: I });
  };
  return {
    groupedMonths: V,
    groupedYears: W,
    year: w,
    isDisabled: H,
    defaultedMultiCalendars: n,
    defaultedAriaLabels: r,
    defaultedTransitions: a,
    defaultedConfig: s,
    showYearPicker: U,
    modelValue: y,
    presetDate: (_, Q) => {
      Bp({
        value: _,
        modelValue: y,
        range: o.value.enabled,
        timezone: Q ? void 0 : c.value.timezone
      }), t("auto-apply");
    },
    setHoverDate: (_, Q) => {
      T.value = v(_, Q);
    },
    selectMonth: _e,
    selectYear: B,
    toggleYearPicker: A,
    handleYearSelect: R,
    handleYear: L,
    getModelMonthYear: M
  };
}, mx = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "MonthPicker",
  props: {
    ...vn
  },
  emits: [
    "update:internal-model-value",
    "overlay-closed",
    "reset-flow",
    "range-start",
    "range-end",
    "auto-apply",
    "update-month-year",
    "update-flow-step",
    "mount",
    "invalid-fixed-range",
    "overlay-toggle"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = jr(), s = Qt(a, "yearMode"), o = e;
    _t(() => {
      o.shadow || r("mount", null);
    });
    const {
      groupedMonths: l,
      groupedYears: i,
      year: c,
      isDisabled: u,
      defaultedMultiCalendars: d,
      defaultedConfig: p,
      showYearPicker: y,
      modelValue: w,
      presetDate: h,
      setHoverDate: k,
      selectMonth: D,
      selectYear: T,
      toggleYearPicker: m,
      handleYearSelect: b,
      handleYear: W,
      getModelMonthYear: U
    } = px(o, r);
    return t({ getSidebarProps: () => ({
      modelValue: w,
      year: c,
      getModelMonthYear: U,
      selectMonth: D,
      selectYear: T,
      handleYear: W
    }), presetDate: h, toggleYearPicker: (A) => m(0, A) }), (A, R) => (Y(), Ee(Ro, {
      "multi-calendars": E(d).count,
      collapse: A.collapse,
      stretch: ""
    }, {
      default: Ne(({ instance: L }) => [
        A.$slots["top-extra"] ? we(A.$slots, "top-extra", {
          key: 0,
          value: A.internalModelValue
        }) : ae("", !0),
        A.$slots["month-year"] ? we(A.$slots, "month-year", St(bt({ key: 1 }, {
          year: E(c),
          months: E(l)(L),
          years: E(i)(L),
          selectMonth: E(D),
          selectYear: E(T),
          instance: L
        }))) : (Y(), Ee(ds, {
          key: 2,
          items: E(l)(L),
          "arrow-navigation": A.arrowNavigation,
          "is-last": A.autoApply && !E(p).keepActionRow,
          "esc-close": A.escClose,
          height: E(p).modeHeight,
          config: A.config,
          "no-overlay-focus": !!(A.noOverlayFocus || A.textInput),
          "use-relative": "",
          type: "month",
          onSelected: (H) => E(D)(H, L),
          onHoverValue: (H) => E(k)(H, L)
        }, Lt({
          header: Ne(() => [
            Ke(Vp, bt(A.$props, {
              items: E(i)(L),
              instance: L,
              "show-year-picker": E(y)[L],
              year: E(c)(L),
              "is-disabled": (H) => E(u)(L, H),
              onHandleYear: (H) => E(W)(L, H),
              onYearSelect: (H) => E(b)(H, L),
              onToggleYearPicker: (H) => E(m)(L, H == null ? void 0 : H.flow, H == null ? void 0 : H.show)
            }), Lt({ _: 2 }, [
              Ye(E(s), (H, $) => ({
                name: H,
                fn: Ne((M) => [
                  we(A.$slots, H, St(Ut(M)))
                ])
              }))
            ]), 1040, ["items", "instance", "show-year-picker", "year", "is-disabled", "onHandleYear", "onYearSelect", "onToggleYearPicker"])
          ]),
          _: 2
        }, [
          A.$slots["month-overlay-value"] ? {
            name: "item",
            fn: Ne(({ item: H }) => [
              we(A.$slots, "month-overlay-value", {
                text: H.text,
                value: H.value
              })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["items", "arrow-navigation", "is-last", "esc-close", "height", "config", "no-overlay-focus", "onSelected", "onHoverValue"]))
      ]),
      _: 3
    }, 8, ["multi-calendars", "collapse"]));
  }
}), hx = (e, t) => {
  const n = () => {
    e.isTextInputDate && (u.value = Me(ie(e.startDate)));
  }, { modelValue: r } = ps(e, t, n), a = /* @__PURE__ */ se(null), { defaultedHighlight: s, defaultedMultiDates: o, defaultedFilters: l, defaultedRange: i, propDates: c } = lt(e), u = /* @__PURE__ */ se();
  _t(() => {
    e.startDate && (r.value && e.focusStartDate || !r.value) && (u.value = Me(ie(e.startDate)));
  });
  const d = (h) => Array.isArray(r.value) ? r.value.some((k) => Me(k) === h) : r.value ? Me(r.value) === h : !1, p = (h) => i.value.enabled && Array.isArray(r.value) ? Eo(r.value, a.value, w(h)) : !1, y = oe(() => ua($i(e.yearRange, e.locale, e.reverseYears), (h) => {
    const k = d(h.value), D = es(
      h.value,
      ca(c.value.minDate),
      ca(c.value.maxDate)
    ) || l.value.years.includes(h.value), T = p(h.value) && !k, m = Li(s.value, h.value);
    return { active: k, disabled: D, isBetween: T, highlighted: m };
  })), w = (h) => Sn(fn(Qa(/* @__PURE__ */ new Date())), h);
  return {
    groupedYears: y,
    modelValue: r,
    focusYear: u,
    setHoverValue: (h) => {
      a.value = Sn(fn(/* @__PURE__ */ new Date()), h);
    },
    selectYear: (h) => {
      var k;
      if (t("update-month-year", { instance: 0, year: h }), o.value.enabled)
        return r.value ? Array.isArray(r.value) && (((k = r.value) == null ? void 0 : k.map((D) => Me(D))).includes(h) ? r.value = r.value.filter((D) => Me(D) !== h) : r.value.push(Sn(Yt(ie()), h))) : r.value = [Sn(Yt(Qa(ie())), h)], t("auto-apply", !0);
      i.value.enabled ? (r.value = Bi(r, w(h), t), Et().then(() => {
        Co(r.value, t, e.autoApply, e.modelAuto);
      })) : (r.value = w(h), t("auto-apply"));
    }
  };
}, yx = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "YearPicker",
  props: {
    ...vn
  },
  emits: [
    "update:internal-model-value",
    "reset-flow",
    "range-start",
    "range-end",
    "auto-apply",
    "update-month-year"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, { groupedYears: s, modelValue: o, focusYear: l, selectYear: i, setHoverValue: c } = hx(a, r), { defaultedConfig: u } = lt(a);
    return t({ getSidebarProps: () => ({
      modelValue: o,
      selectYear: i
    }) }), (d, p) => (Y(), Z("div", null, [
      d.$slots["top-extra"] ? we(d.$slots, "top-extra", {
        key: 0,
        value: d.internalModelValue
      }) : ae("", !0),
      d.$slots["month-year"] ? we(d.$slots, "month-year", St(bt({ key: 1 }, {
        years: E(s),
        selectYear: E(i)
      }))) : (Y(), Ee(ds, {
        key: 2,
        items: E(s),
        "is-last": d.autoApply && !E(u).keepActionRow,
        height: E(u).modeHeight,
        config: d.config,
        "no-overlay-focus": !!(d.noOverlayFocus || d.textInput),
        "focus-value": E(l),
        type: "year",
        "use-relative": "",
        onSelected: E(i),
        onHoverValue: E(c)
      }, Lt({ _: 2 }, [
        d.$slots["year-overlay-value"] ? {
          name: "item",
          fn: Ne(({ item: y }) => [
            we(d.$slots, "year-overlay-value", {
              text: y.text,
              value: y.value
            })
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["items", "is-last", "height", "config", "no-overlay-focus", "focus-value", "onSelected", "onHoverValue"]))
    ]));
  }
}), vx = {
  key: 0,
  class: "dp__time_input"
}, gx = ["data-test", "aria-label", "onKeydown", "onClick", "onMousedown"], bx = /* @__PURE__ */ Se("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_l" }, null, -1), wx = /* @__PURE__ */ Se("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_r" }, null, -1), _x = ["aria-label", "disabled", "data-test", "onKeydown", "onClick"], xx = ["data-test", "aria-label", "onKeydown", "onClick", "onMousedown"], Tx = /* @__PURE__ */ Se("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_l" }, null, -1), Sx = /* @__PURE__ */ Se("span", { class: "dp__tp_inline_btn_bar dp__tp_btn_in_r" }, null, -1), kx = { key: 0 }, Ox = ["aria-label"], Px = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "TimeInput",
  props: {
    hours: { type: Number, default: 0 },
    minutes: { type: Number, default: 0 },
    seconds: { type: Number, default: 0 },
    closeTimePickerBtn: { type: Object, default: null },
    order: { type: Number, default: 0 },
    disabledTimesConfig: { type: Function, default: null },
    validateTime: { type: Function, default: () => !1 },
    ...vn
  },
  emits: [
    "set-hours",
    "set-minutes",
    "update:hours",
    "update:minutes",
    "update:seconds",
    "reset-flow",
    "mounted",
    "overlay-closed",
    "overlay-opened",
    "am-pm-change"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, { setTimePickerElements: s, setTimePickerBackRef: o } = pr(), { defaultedAriaLabels: l, defaultedTransitions: i, defaultedFilters: c, defaultedConfig: u, defaultedRange: d } = lt(a), { transitionName: p, showTransition: y } = fs(i), w = /* @__PURE__ */ zn({
      hours: !1,
      minutes: !1,
      seconds: !1
    }), h = /* @__PURE__ */ se("AM"), k = /* @__PURE__ */ se(null), D = /* @__PURE__ */ se([]), T = /* @__PURE__ */ se();
    _t(() => {
      r("mounted");
    });
    const m = (f) => Xe(/* @__PURE__ */ new Date(), {
      hours: f.hours,
      minutes: f.minutes,
      seconds: a.enableSeconds ? f.seconds : 0,
      milliseconds: 0
    }), b = oe(
      () => (f) => V(f, a[f]) || U(f, a[f])
    ), W = oe(() => ({ hours: a.hours, minutes: a.minutes, seconds: a.seconds })), U = (f, S) => d.value.enabled && !d.value.disableTimeRangeValidation ? !a.validateTime(f, S) : !1, A = (f, S) => {
      if (d.value.enabled && !d.value.disableTimeRangeValidation) {
        const j = S ? +a[`${f}Increment`] : -+a[`${f}Increment`], N = a[f] + j;
        return !a.validateTime(f, N);
      }
      return !1;
    }, R = oe(() => (f) => !_e(+a[f] + +a[`${f}Increment`], f) || A(f, !0)), L = oe(() => (f) => !_e(+a[f] - +a[`${f}Increment`], f) || A(f, !1)), H = (f, S) => ap(Xe(ie(), f), S), $ = (f, S) => b1(Xe(ie(), f), S), M = oe(
      () => ({
        dp__time_col: !0,
        dp__time_col_block: !a.timePickerInline,
        dp__time_col_reg_block: !a.enableSeconds && a.is24 && !a.timePickerInline,
        dp__time_col_reg_inline: !a.enableSeconds && a.is24 && a.timePickerInline,
        dp__time_col_reg_with_button: !a.enableSeconds && !a.is24,
        dp__time_col_sec: a.enableSeconds && a.is24,
        dp__time_col_sec_with_button: a.enableSeconds && !a.is24
      })
    ), X = oe(() => {
      const f = [{ type: "hours" }];
      return a.enableMinutes && f.push({ type: "", separator: !0 }, {
        type: "minutes"
      }), a.enableSeconds && f.push({ type: "", separator: !0 }, {
        type: "seconds"
      }), f;
    }), F = oe(() => X.value.filter((f) => !f.separator)), x = oe(() => (f) => {
      if (f === "hours") {
        const S = I(+a.hours);
        return { text: S < 10 ? `0${S}` : `${S}`, value: S };
      }
      return { text: a[f] < 10 ? `0${a[f]}` : `${a[f]}`, value: a[f] };
    }), V = (f, S) => {
      var j;
      if (!a.disabledTimesConfig) return !1;
      const N = a.disabledTimesConfig(a.order, f === "hours" ? S : void 0);
      return N[f] ? !!((j = N[f]) != null && j.includes(S)) : !0;
    }, v = (f, S) => S !== "hours" || h.value === "AM" ? f : f + 12, J = (f) => {
      const S = a.is24 ? 24 : 12, j = f === "hours" ? S : 60, N = +a[`${f}GridIncrement`], C = f === "hours" && !a.is24 ? N : 0, re = [];
      for (let P = C; P < j; P += N)
        re.push({ value: a.is24 ? P : v(P, f), text: P < 10 ? `0${P}` : `${P}` });
      return f === "hours" && !a.is24 && re.unshift({ value: h.value === "PM" ? 12 : 0, text: "12" }), ua(re, (P) => ({ active: !1, disabled: c.value.times[f].includes(P.value) || !_e(P.value, f) || V(f, P.value) || U(f, P.value) }));
    }, le = (f) => f >= 0 ? f : 59, me = (f) => f >= 0 ? f : 23, _e = (f, S) => {
      const j = a.minTime ? m(fl(a.minTime)) : null, N = a.maxTime ? m(fl(a.maxTime)) : null, C = m(
        fl(
          W.value,
          S,
          S === "minutes" || S === "seconds" ? le(f) : me(f)
        )
      );
      return j && N ? (Za(C, N) || Qr(C, N)) && (la(C, j) || Qr(C, j)) : j ? la(C, j) || Qr(C, j) : N ? Za(C, N) || Qr(C, N) : !0;
    }, B = (f) => a[`no${f[0].toUpperCase() + f.slice(1)}Overlay`], te = (f) => {
      B(f) || (w[f] = !w[f], w[f] ? r("overlay-opened", f) : r("overlay-closed", f));
    }, _ = (f) => f === "hours" ? qn : f === "minutes" ? fr : oa, Q = () => {
      T.value && clearTimeout(T.value);
    }, fe = (f, S = !0, j) => {
      const N = S ? H : $, C = S ? +a[`${f}Increment`] : -+a[`${f}Increment`];
      _e(+a[f] + C, f) && r(
        `update:${f}`,
        _(f)(N({ [f]: +a[f] }, { [f]: +a[`${f}Increment`] }))
      ), !(j != null && j.keyboard) && u.value.timeArrowHoldThreshold && (T.value = setTimeout(() => {
        fe(f, S);
      }, u.value.timeArrowHoldThreshold));
    }, I = (f) => a.is24 ? f : (f >= 12 ? h.value = "PM" : h.value = "AM", k1(f)), ve = () => {
      h.value === "PM" ? (h.value = "AM", r("update:hours", a.hours - 12)) : (h.value = "PM", r("update:hours", a.hours + 12)), r("am-pm-change", h.value);
    }, Pe = (f) => {
      w[f] = !0;
    }, G = (f, S, j) => {
      if (f && a.arrowNavigation) {
        Array.isArray(D.value[S]) ? D.value[S][j] = f : D.value[S] = [f];
        const N = D.value.reduce(
          (C, re) => re.map((P, q) => [...C[q] || [], re[q]]),
          []
        );
        o(a.closeTimePickerBtn), k.value && (N[1] = N[1].concat(k.value)), s(N, a.order);
      }
    }, g = (f, S) => (te(f), r(`update:${f}`, S));
    return t({ openChildCmp: Pe }), (f, S) => {
      var j;
      return f.disabled ? ae("", !0) : (Y(), Z("div", vx, [
        (Y(!0), Z(Te, null, Ye(X.value, (N, C) => {
          var re, P, q;
          return Y(), Z("div", {
            key: C,
            class: Re(M.value)
          }, [
            N.separator ? (Y(), Z(Te, { key: 0 }, [
              hn(" : ")
            ], 64)) : (Y(), Z(Te, { key: 1 }, [
              Se("button", {
                ref_for: !0,
                ref: (z) => G(z, C, 0),
                type: "button",
                class: Re({
                  dp__btn: !0,
                  dp__inc_dec_button: !f.timePickerInline,
                  dp__inc_dec_button_inline: f.timePickerInline,
                  dp__tp_inline_btn_top: f.timePickerInline,
                  dp__inc_dec_button_disabled: R.value(N.type)
                }),
                "data-test": `${N.type}-time-inc-btn-${a.order}`,
                "aria-label": (re = E(l)) == null ? void 0 : re.incrementValue(N.type),
                tabindex: "0",
                onKeydown: (z) => E(zt)(z, () => fe(N.type, !0, { keyboard: !0 }), !0),
                onClick: (z) => E(u).timeArrowHoldThreshold ? void 0 : fe(N.type, !0),
                onMousedown: (z) => E(u).timeArrowHoldThreshold ? fe(N.type, !0) : void 0,
                onMouseup: Q
              }, [
                a.timePickerInline ? (Y(), Z(Te, { key: 1 }, [
                  f.$slots["tp-inline-arrow-up"] ? we(f.$slots, "tp-inline-arrow-up", { key: 0 }) : (Y(), Z(Te, { key: 1 }, [
                    bx,
                    wx
                  ], 64))
                ], 64)) : (Y(), Z(Te, { key: 0 }, [
                  f.$slots["arrow-up"] ? we(f.$slots, "arrow-up", { key: 0 }) : ae("", !0),
                  f.$slots["arrow-up"] ? ae("", !0) : (Y(), Ee(E(Ri), { key: 1 }))
                ], 64))
              ], 42, gx),
              Se("button", {
                ref_for: !0,
                ref: (z) => G(z, C, 1),
                type: "button",
                "aria-label": (P = E(l)) == null ? void 0 : P.openTpOverlay(N.type),
                class: Re({
                  dp__time_display: !0,
                  dp__time_display_block: !f.timePickerInline,
                  dp__time_display_inline: f.timePickerInline,
                  "dp--time-invalid": b.value(N.type),
                  "dp--time-overlay-btn": !b.value(N.type)
                }),
                disabled: B(N.type),
                tabindex: "0",
                "data-test": `${N.type}-toggle-overlay-btn-${a.order}`,
                onKeydown: (z) => E(zt)(z, () => te(N.type), !0),
                onClick: (z) => te(N.type)
              }, [
                f.$slots[N.type] ? we(f.$slots, N.type, {
                  key: 0,
                  text: x.value(N.type).text,
                  value: x.value(N.type).value
                }) : ae("", !0),
                f.$slots[N.type] ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
                  hn(Fe(x.value(N.type).text), 1)
                ], 64))
              ], 42, _x),
              Se("button", {
                ref_for: !0,
                ref: (z) => G(z, C, 2),
                type: "button",
                class: Re({
                  dp__btn: !0,
                  dp__inc_dec_button: !f.timePickerInline,
                  dp__inc_dec_button_inline: f.timePickerInline,
                  dp__tp_inline_btn_bottom: f.timePickerInline,
                  dp__inc_dec_button_disabled: L.value(N.type)
                }),
                "data-test": `${N.type}-time-dec-btn-${a.order}`,
                "aria-label": (q = E(l)) == null ? void 0 : q.decrementValue(N.type),
                tabindex: "0",
                onKeydown: (z) => E(zt)(z, () => fe(N.type, !1, { keyboard: !0 }), !0),
                onClick: (z) => E(u).timeArrowHoldThreshold ? void 0 : fe(N.type, !1),
                onMousedown: (z) => E(u).timeArrowHoldThreshold ? fe(N.type, !1) : void 0,
                onMouseup: Q
              }, [
                a.timePickerInline ? (Y(), Z(Te, { key: 1 }, [
                  f.$slots["tp-inline-arrow-down"] ? we(f.$slots, "tp-inline-arrow-down", { key: 0 }) : (Y(), Z(Te, { key: 1 }, [
                    Tx,
                    Sx
                  ], 64))
                ], 64)) : (Y(), Z(Te, { key: 0 }, [
                  f.$slots["arrow-down"] ? we(f.$slots, "arrow-down", { key: 0 }) : ae("", !0),
                  f.$slots["arrow-down"] ? ae("", !0) : (Y(), Ee(E(Ci), { key: 1 }))
                ], 64))
              ], 42, xx)
            ], 64))
          ], 2);
        }), 128)),
        f.is24 ? ae("", !0) : (Y(), Z("div", kx, [
          f.$slots["am-pm-button"] ? we(f.$slots, "am-pm-button", {
            key: 0,
            toggle: ve,
            value: h.value
          }) : ae("", !0),
          f.$slots["am-pm-button"] ? ae("", !0) : (Y(), Z("button", {
            key: 1,
            ref_key: "amPmButton",
            ref: k,
            type: "button",
            class: "dp__pm_am_button",
            role: "button",
            "aria-label": (j = E(l)) == null ? void 0 : j.amPmButton,
            tabindex: "0",
            onClick: ve,
            onKeydown: S[0] || (S[0] = (N) => E(zt)(N, () => ve(), !0))
          }, Fe(h.value), 41, Ox))
        ])),
        (Y(!0), Z(Te, null, Ye(F.value, (N, C) => (Y(), Ee(da, {
          key: C,
          name: E(p)(w[N.type]),
          css: E(y)
        }, {
          default: Ne(() => [
            w[N.type] ? (Y(), Ee(ds, {
              key: 0,
              items: J(N.type),
              "is-last": f.autoApply && !E(u).keepActionRow,
              "esc-close": f.escClose,
              type: N.type,
              "text-input": f.textInput,
              config: f.config,
              "arrow-navigation": f.arrowNavigation,
              "aria-labels": f.ariaLabels,
              onSelected: (re) => g(N.type, re),
              onToggle: (re) => te(N.type),
              onResetFlow: S[1] || (S[1] = (re) => f.$emit("reset-flow"))
            }, Lt({
              "button-icon": Ne(() => [
                f.$slots["clock-icon"] ? we(f.$slots, "clock-icon", { key: 0 }) : ae("", !0),
                f.$slots["clock-icon"] ? ae("", !0) : (Y(), Ee(wo(f.timePickerInline ? E(ma) : E(Di)), { key: 1 }))
              ]),
              _: 2
            }, [
              f.$slots[`${N.type}-overlay-value`] ? {
                name: "item",
                fn: Ne(({ item: re }) => [
                  we(f.$slots, `${N.type}-overlay-value`, {
                    text: re.text,
                    value: re.value
                  })
                ]),
                key: "0"
              } : void 0,
              f.$slots[`${N.type}-overlay-header`] ? {
                name: "header",
                fn: Ne(() => [
                  we(f.$slots, `${N.type}-overlay-header`, {
                    toggle: () => te(N.type)
                  })
                ]),
                key: "1"
              } : void 0
            ]), 1032, ["items", "is-last", "esc-close", "type", "text-input", "config", "arrow-navigation", "aria-labels", "onSelected", "onToggle"])) : ae("", !0)
          ]),
          _: 2
        }, 1032, ["name", "css"]))), 128))
      ]));
    };
  }
}), Ax = { class: "dp--tp-wrap" }, Mx = ["aria-label", "tabindex"], Ex = ["tabindex"], Dx = ["aria-label"], Up = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "TimePicker",
  props: {
    hours: { type: [Number, Array], default: 0 },
    minutes: { type: [Number, Array], default: 0 },
    seconds: { type: [Number, Array], default: 0 },
    disabledTimesConfig: { type: Function, default: null },
    validateTime: {
      type: Function,
      default: () => !1
    },
    ...vn
  },
  emits: [
    "update:hours",
    "update:minutes",
    "update:seconds",
    "mount",
    "reset-flow",
    "overlay-opened",
    "overlay-closed",
    "am-pm-change"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, { buildMatrix: s, setTimePicker: o } = pr(), l = jr(), { defaultedTransitions: i, defaultedAriaLabels: c, defaultedTextInput: u, defaultedConfig: d, defaultedRange: p } = lt(a), { transitionName: y, showTransition: w } = fs(i), { hideNavigationButtons: h } = No(), k = /* @__PURE__ */ se(null), D = /* @__PURE__ */ se(null), T = /* @__PURE__ */ se([]), m = /* @__PURE__ */ se(null);
    _t(() => {
      r("mount"), !a.timePicker && a.arrowNavigation ? s([gt(k.value)], "time") : o(!0, a.timePicker);
    });
    const b = oe(() => p.value.enabled && a.modelAuto ? Pp(a.internalModelValue) : !0), W = /* @__PURE__ */ se(!1), U = (v) => ({
      hours: Array.isArray(a.hours) ? a.hours[v] : a.hours,
      minutes: Array.isArray(a.minutes) ? a.minutes[v] : a.minutes,
      seconds: Array.isArray(a.seconds) ? a.seconds[v] : a.seconds
    }), A = oe(() => {
      const v = [];
      if (p.value.enabled)
        for (let J = 0; J < 2; J++)
          v.push(U(J));
      else
        v.push(U(0));
      return v;
    }), R = (v, J = !1, le = "") => {
      J || r("reset-flow"), W.value = v, r(v ? "overlay-opened" : "overlay-closed", Nt.time), a.arrowNavigation && o(v), Et(() => {
        le !== "" && T.value[0] && T.value[0].openChildCmp(le);
      });
    }, L = oe(() => ({
      dp__btn: !0,
      dp__button: !0,
      dp__button_bottom: a.autoApply && !d.value.keepActionRow
    })), H = Qt(l, "timePicker"), $ = (v, J, le) => p.value.enabled ? J === 0 ? [v, A.value[1][le]] : [A.value[0][le], v] : v, M = (v) => {
      r("update:hours", v);
    }, X = (v) => {
      r("update:minutes", v);
    }, F = (v) => {
      r("update:seconds", v);
    }, x = () => {
      if (m.value && !u.value.enabled && !a.noOverlayFocus) {
        const v = Ap(m.value);
        v && v.focus({ preventScroll: !0 });
      }
    }, V = (v) => {
      r("overlay-closed", v);
    };
    return t({ toggleTimePicker: R }), (v, J) => {
      var le;
      return Y(), Z("div", Ax, [
        !v.timePicker && !v.timePickerInline ? Vn((Y(), Z("button", {
          key: 0,
          ref_key: "openTimePickerBtn",
          ref: k,
          type: "button",
          class: Re(L.value),
          "aria-label": (le = E(c)) == null ? void 0 : le.openTimePicker,
          tabindex: v.noOverlayFocus ? void 0 : 0,
          "data-test": "open-time-picker-btn",
          onKeydown: J[0] || (J[0] = (me) => E(zt)(me, () => R(!0))),
          onClick: J[1] || (J[1] = (me) => R(!0))
        }, [
          v.$slots["clock-icon"] ? we(v.$slots, "clock-icon", { key: 0 }) : ae("", !0),
          v.$slots["clock-icon"] ? ae("", !0) : (Y(), Ee(E(Di), { key: 1 }))
        ], 42, Mx)), [
          [As, !E(h)(v.hideNavigation, "time")]
        ]) : ae("", !0),
        Ke(da, {
          name: E(y)(W.value),
          css: E(w) && !v.timePickerInline
        }, {
          default: Ne(() => {
            var me;
            return [
              W.value || v.timePicker || v.timePickerInline ? (Y(), Z("div", {
                key: 0,
                ref_key: "overlayRef",
                ref: m,
                class: Re({
                  dp__overlay: !v.timePickerInline,
                  "dp--overlay-absolute": !a.timePicker && !v.timePickerInline,
                  "dp--overlay-relative": a.timePicker
                }),
                style: Pt(v.timePicker ? { height: `${E(d).modeHeight}px` } : void 0),
                tabindex: v.timePickerInline ? void 0 : 0
              }, [
                Se("div", {
                  class: Re(
                    v.timePickerInline ? "dp__time_picker_inline_container" : "dp__overlay_container dp__container_flex dp__time_picker_overlay_container"
                  ),
                  style: { display: "flex" }
                }, [
                  v.$slots["time-picker-overlay"] ? we(v.$slots, "time-picker-overlay", {
                    key: 0,
                    hours: e.hours,
                    minutes: e.minutes,
                    seconds: e.seconds,
                    setHours: M,
                    setMinutes: X,
                    setSeconds: F
                  }) : ae("", !0),
                  v.$slots["time-picker-overlay"] ? ae("", !0) : (Y(), Z("div", {
                    key: 1,
                    class: Re(v.timePickerInline ? "dp__flex" : "dp__overlay_row dp__flex_row")
                  }, [
                    (Y(!0), Z(Te, null, Ye(A.value, (_e, B) => Vn((Y(), Ee(Px, bt({
                      key: B,
                      ref_for: !0
                    }, {
                      ...v.$props,
                      order: B,
                      hours: _e.hours,
                      minutes: _e.minutes,
                      seconds: _e.seconds,
                      closeTimePickerBtn: D.value,
                      disabledTimesConfig: e.disabledTimesConfig,
                      disabled: B === 0 ? v.fixedStart : v.fixedEnd
                    }, {
                      ref_for: !0,
                      ref_key: "timeInputRefs",
                      ref: T,
                      "validate-time": (te, _) => e.validateTime(te, $(_, B, te)),
                      "onUpdate:hours": (te) => M($(te, B, "hours")),
                      "onUpdate:minutes": (te) => X($(te, B, "minutes")),
                      "onUpdate:seconds": (te) => F($(te, B, "seconds")),
                      onMounted: x,
                      onOverlayClosed: V,
                      onOverlayOpened: J[2] || (J[2] = (te) => v.$emit("overlay-opened", te)),
                      onAmPmChange: J[3] || (J[3] = (te) => v.$emit("am-pm-change", te))
                    }), Lt({ _: 2 }, [
                      Ye(E(H), (te, _) => ({
                        name: te,
                        fn: Ne((Q) => [
                          we(v.$slots, te, bt({ ref_for: !0 }, Q))
                        ])
                      }))
                    ]), 1040, ["validate-time", "onUpdate:hours", "onUpdate:minutes", "onUpdate:seconds"])), [
                      [As, B === 0 ? !0 : b.value]
                    ])), 128))
                  ], 2)),
                  !v.timePicker && !v.timePickerInline ? Vn((Y(), Z("button", {
                    key: 2,
                    ref_key: "closeTimePickerBtn",
                    ref: D,
                    type: "button",
                    class: Re(L.value),
                    "aria-label": (me = E(c)) == null ? void 0 : me.closeTimePicker,
                    tabindex: "0",
                    onKeydown: J[4] || (J[4] = (_e) => E(zt)(_e, () => R(!1))),
                    onClick: J[5] || (J[5] = (_e) => R(!1))
                  }, [
                    v.$slots["calendar-icon"] ? we(v.$slots, "calendar-icon", { key: 0 }) : ae("", !0),
                    v.$slots["calendar-icon"] ? ae("", !0) : (Y(), Ee(E(ma), { key: 1 }))
                  ], 42, Dx)), [
                    [As, !E(h)(v.hideNavigation, "time")]
                  ]) : ae("", !0)
                ], 2)
              ], 14, Ex)) : ae("", !0)
            ];
          }),
          _: 3
        }, 8, ["name", "css"])
      ]);
    };
  }
}), Yp = (e, t, n, r) => {
  const { defaultedRange: a } = lt(e), s = (m, b) => Array.isArray(t[m]) ? t[m][b] : t[m], o = (m) => e.enableSeconds ? Array.isArray(t.seconds) ? t.seconds[m] : t.seconds : 0, l = (m, b) => m ? b !== void 0 ? lr(m, s("hours", b), s("minutes", b), o(b)) : lr(m, t.hours, t.minutes, o()) : Tp(ie(), o(b)), i = (m, b) => {
    t[m] = b;
  }, c = oe(() => e.modelAuto && a.value.enabled ? Array.isArray(n.value) ? n.value.length > 1 : !1 : a.value.enabled), u = (m, b) => {
    const W = Object.fromEntries(
      Object.keys(t).map((U) => U === m ? [U, b] : [U, t[U]].slice())
    );
    if (c.value && !a.value.disableTimeRangeValidation) {
      const U = (R) => n.value ? lr(
        n.value[R],
        W.hours[R],
        W.minutes[R],
        W.seconds[R]
      ) : null, A = (R) => xp(n.value[R], 0);
      return !(Ie(U(0), U(1)) && (la(U(0), A(1)) || Za(U(1), A(0))));
    }
    return !0;
  }, d = (m, b) => {
    u(m, b) && (i(m, b), r && r());
  }, p = (m) => {
    d("hours", m);
  }, y = (m) => {
    d("minutes", m);
  }, w = (m) => {
    d("seconds", m);
  }, h = (m, b, W, U) => {
    b && p(m), !b && !W && y(m), W && w(m), n.value && U(n.value);
  }, k = (m) => {
    if (m) {
      const b = Array.isArray(m), W = b ? [+m[0].hours, +m[1].hours] : +m.hours, U = b ? [+m[0].minutes, +m[1].minutes] : +m.minutes, A = b ? [+m[0].seconds, +m[1].seconds] : +m.seconds;
      i("hours", W), i("minutes", U), e.enableSeconds && i("seconds", A);
    }
  }, D = (m, b) => {
    const W = {
      hours: Array.isArray(t.hours) ? t.hours[m] : t.hours,
      disabledArr: []
    };
    return (b || b === 0) && (W.hours = b), Array.isArray(e.disabledTimes) && (W.disabledArr = a.value.enabled && Array.isArray(e.disabledTimes[m]) ? e.disabledTimes[m] : e.disabledTimes), W;
  }, T = oe(() => (m, b) => {
    var W;
    if (Array.isArray(e.disabledTimes)) {
      const { disabledArr: U, hours: A } = D(m, b), R = U.filter((L) => +L.hours === A);
      return ((W = R[0]) == null ? void 0 : W.minutes) === "*" ? { hours: [A], minutes: void 0, seconds: void 0 } : {
        hours: [],
        minutes: (R == null ? void 0 : R.map((L) => +L.minutes)) ?? [],
        seconds: (R == null ? void 0 : R.map((L) => L.seconds ? +L.seconds : void 0)) ?? []
      };
    }
    return { hours: [], minutes: [], seconds: [] };
  });
  return {
    setTime: i,
    updateHours: p,
    updateMinutes: y,
    updateSeconds: w,
    getSetDateTime: l,
    updateTimeValues: h,
    getSecondsValue: o,
    assignStartTime: k,
    validateTime: u,
    disabledTimesConfig: T
  };
}, Rx = (e, t) => {
  const n = () => {
    e.isTextInputDate && b();
  }, { modelValue: r, time: a } = ps(e, t, n), { defaultedStartTime: s, defaultedRange: o, defaultedTz: l } = lt(e), { updateTimeValues: i, getSetDateTime: c, setTime: u, assignStartTime: d, disabledTimesConfig: p, validateTime: y } = Yp(e, a, r, w);
  function w() {
    t("update-flow-step");
  }
  const h = (U) => {
    const { hours: A, minutes: R, seconds: L } = U;
    return { hours: +A, minutes: +R, seconds: L ? +L : 0 };
  }, k = () => {
    if (e.startTime) {
      if (Array.isArray(e.startTime)) {
        const A = h(e.startTime[0]), R = h(e.startTime[1]);
        return [Xe(ie(), A), Xe(ie(), R)];
      }
      const U = h(e.startTime);
      return Xe(ie(), U);
    }
    return o.value.enabled ? [null, null] : null;
  }, D = () => {
    if (o.value.enabled) {
      const [U, A] = k();
      r.value = [
        Xt(c(U, 0), l.value.timezone),
        Xt(c(A, 1), l.value.timezone)
      ];
    } else
      r.value = Xt(c(k()), l.value.timezone);
  }, T = (U) => Array.isArray(U) ? [$r(ie(U[0])), $r(ie(U[1]))] : [$r(U ?? ie())], m = (U, A, R) => {
    u("hours", U), u("minutes", A), u("seconds", e.enableSeconds ? R : 0);
  }, b = () => {
    const [U, A] = T(r.value);
    return o.value.enabled ? m(
      [U.hours, A.hours],
      [U.minutes, A.minutes],
      [U.seconds, A.seconds]
    ) : m(U.hours, U.minutes, U.seconds);
  };
  _t(() => {
    if (!e.shadow)
      return d(s.value), r.value ? b() : D();
  });
  const W = () => {
    Array.isArray(r.value) ? r.value = r.value.map((U, A) => U && c(U, A)) : r.value = c(r.value), t("time-update");
  };
  return {
    modelValue: r,
    time: a,
    disabledTimesConfig: p,
    updateTime: (U, A = !0, R = !1) => {
      i(U, A, R, W);
    },
    validateTime: y
  };
}, Cx = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "TimePickerSolo",
  props: {
    ...vn
  },
  emits: [
    "update:internal-model-value",
    "time-update",
    "am-pm-change",
    "mount",
    "reset-flow",
    "update-flow-step",
    "overlay-toggle"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, s = jr(), o = Qt(s, "timePicker"), l = /* @__PURE__ */ se(null), { time: i, modelValue: c, disabledTimesConfig: u, updateTime: d, validateTime: p } = Rx(a, r);
    return _t(() => {
      a.shadow || r("mount", null);
    }), t({ getSidebarProps: () => ({
      modelValue: c,
      time: i,
      updateTime: d
    }), toggleTimePicker: (y, w = !1, h = "") => {
      var k;
      (k = l.value) == null || k.toggleTimePicker(y, w, h);
    } }), (y, w) => (Y(), Ee(Ro, {
      "multi-calendars": 0,
      stretch: ""
    }, {
      default: Ne(() => [
        Ke(Up, bt({
          ref_key: "tpRef",
          ref: l
        }, y.$props, {
          hours: E(i).hours,
          minutes: E(i).minutes,
          seconds: E(i).seconds,
          "internal-model-value": y.internalModelValue,
          "disabled-times-config": E(u),
          "validate-time": E(p),
          "onUpdate:hours": w[0] || (w[0] = (h) => E(d)(h)),
          "onUpdate:minutes": w[1] || (w[1] = (h) => E(d)(h, !1)),
          "onUpdate:seconds": w[2] || (w[2] = (h) => E(d)(h, !1, !0)),
          onAmPmChange: w[3] || (w[3] = (h) => y.$emit("am-pm-change", h)),
          onResetFlow: w[4] || (w[4] = (h) => y.$emit("reset-flow")),
          onOverlayClosed: w[5] || (w[5] = (h) => y.$emit("overlay-toggle", { open: !1, overlay: h })),
          onOverlayOpened: w[6] || (w[6] = (h) => y.$emit("overlay-toggle", { open: !0, overlay: h }))
        }), Lt({ _: 2 }, [
          Ye(E(o), (h, k) => ({
            name: h,
            fn: Ne((D) => [
              we(y.$slots, h, St(Ut(D)))
            ])
          }))
        ]), 1040, ["hours", "minutes", "seconds", "internal-model-value", "disabled-times-config", "validate-time"])
      ]),
      _: 3
    }));
  }
}), Nx = { class: "dp--header-wrap" }, $x = {
  key: 0,
  class: "dp__month_year_wrap"
}, Ix = { key: 0 }, Fx = { class: "dp__month_year_wrap" }, Lx = ["aria-label", "data-test", "onClick", "onKeydown"], Vx = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "DpHeader",
  props: {
    month: { type: Number, default: 0 },
    year: { type: Number, default: 0 },
    instance: { type: Number, default: 0 },
    years: { type: Array, default: () => [] },
    months: { type: Array, default: () => [] },
    ...vn
  },
  emits: ["update-month-year", "mount", "reset-flow", "overlay-closed", "overlay-opened"],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, {
      defaultedTransitions: s,
      defaultedAriaLabels: o,
      defaultedMultiCalendars: l,
      defaultedFilters: i,
      defaultedConfig: c,
      defaultedHighlight: u,
      propDates: d,
      defaultedUI: p
    } = lt(a), { transitionName: y, showTransition: w } = fs(s), { buildMatrix: h } = pr(), { handleMonthYearChange: k, isDisabled: D, updateMonthYear: T } = rx(a, r), { showLeftIcon: m, showRightIcon: b } = No(), W = /* @__PURE__ */ se(!1), U = /* @__PURE__ */ se(!1), A = /* @__PURE__ */ se([null, null, null, null]);
    _t(() => {
      r("mount");
    });
    const R = (B) => ({
      get: () => a[B],
      set: (te) => {
        const _ = B === un.month ? un.year : un.month;
        r("update-month-year", { [B]: te, [_]: a[_] }), B === un.month ? V(!0) : v(!0);
      }
    }), L = oe(R(un.month)), H = oe(R(un.year)), $ = oe(() => (B) => ({
      month: a.month,
      year: a.year,
      items: B === un.month ? a.months : a.years,
      instance: a.instance,
      updateMonthYear: T,
      toggle: B === un.month ? V : v
    })), M = oe(() => a.months.find((te) => te.value === a.month) || { text: "", value: 0 }), X = oe(() => ua(a.months, (B) => {
      const te = a.month === B.value, _ = es(
        B.value,
        Ep(a.year, d.value.minDate),
        Dp(a.year, d.value.maxDate)
      ) || i.value.months.includes(B.value), Q = Ip(u.value, B.value, a.year);
      return { active: te, disabled: _, highlighted: Q };
    })), F = oe(() => ua(a.years, (B) => {
      const te = a.year === B.value, _ = es(
        B.value,
        ca(d.value.minDate),
        ca(d.value.maxDate)
      ) || i.value.years.includes(B.value), Q = Li(u.value, B.value);
      return { active: te, disabled: _, highlighted: Q };
    })), x = (B, te, _) => {
      _ !== void 0 ? B.value = _ : B.value = !B.value, B.value ? r("overlay-opened", te) : r("overlay-closed", te);
    }, V = (B = !1, te) => {
      J(B), x(W, Nt.month, te);
    }, v = (B = !1, te) => {
      J(B), x(U, Nt.year, te);
    }, J = (B) => {
      B || r("reset-flow");
    }, le = (B, te) => {
      a.arrowNavigation && (A.value[te] = gt(B), h(A.value, "monthYear"));
    }, me = oe(() => {
      var B, te;
      return [
        {
          type: un.month,
          index: 1,
          toggle: V,
          modelValue: L.value,
          updateModelValue: (_) => L.value = _,
          text: M.value.text,
          showSelectionGrid: W.value,
          items: X.value,
          ariaLabel: (B = o.value) == null ? void 0 : B.openMonthsOverlay
        },
        {
          type: un.year,
          index: 2,
          toggle: v,
          modelValue: H.value,
          updateModelValue: (_) => H.value = _,
          text: Mp(a.year, a.locale),
          showSelectionGrid: U.value,
          items: F.value,
          ariaLabel: (te = o.value) == null ? void 0 : te.openYearsOverlay
        }
      ];
    }), _e = oe(() => a.disableYearSelect ? [me.value[0]] : a.yearFirst ? [...me.value].reverse() : me.value);
    return t({
      toggleMonthPicker: V,
      toggleYearPicker: v,
      handleMonthYearChange: k
    }), (B, te) => {
      var _, Q, fe, I, ve, Pe;
      return Y(), Z("div", Nx, [
        B.$slots["month-year"] ? (Y(), Z("div", $x, [
          we(B.$slots, "month-year", St(Ut({ month: e.month, year: e.year, months: e.months, years: e.years, updateMonthYear: E(T), handleMonthYearChange: E(k), instance: e.instance })))
        ])) : (Y(), Z(Te, { key: 1 }, [
          B.$slots["top-extra"] ? (Y(), Z("div", Ix, [
            we(B.$slots, "top-extra", { value: B.internalModelValue })
          ])) : ae("", !0),
          Se("div", Fx, [
            E(m)(E(l), e.instance) && !B.vertical ? (Y(), Ee(ja, {
              key: 0,
              "aria-label": (_ = E(o)) == null ? void 0 : _.prevMonth,
              disabled: E(D)(!1),
              class: Re((Q = E(p)) == null ? void 0 : Q.navBtnPrev),
              onActivate: te[0] || (te[0] = (G) => E(k)(!1, !0)),
              onSetRef: te[1] || (te[1] = (G) => le(G, 0))
            }, {
              default: Ne(() => [
                B.$slots["arrow-left"] ? we(B.$slots, "arrow-left", { key: 0 }) : ae("", !0),
                B.$slots["arrow-left"] ? ae("", !0) : (Y(), Ee(E(Mi), { key: 1 }))
              ]),
              _: 3
            }, 8, ["aria-label", "disabled", "class"])) : ae("", !0),
            Se("div", {
              class: Re(["dp__month_year_wrap", {
                dp__year_disable_select: B.disableYearSelect
              }])
            }, [
              (Y(!0), Z(Te, null, Ye(_e.value, (G, g) => (Y(), Z(Te, {
                key: G.type
              }, [
                Se("button", {
                  ref_for: !0,
                  ref: (f) => le(f, g + 1),
                  type: "button",
                  class: "dp__btn dp__month_year_select",
                  tabindex: "0",
                  "aria-label": G.ariaLabel,
                  "data-test": `${G.type}-toggle-overlay-${e.instance}`,
                  onClick: G.toggle,
                  onKeydown: (f) => E(zt)(f, () => G.toggle(), !0)
                }, [
                  B.$slots[G.type] ? we(B.$slots, G.type, {
                    key: 0,
                    text: G.text,
                    value: a[G.type]
                  }) : ae("", !0),
                  B.$slots[G.type] ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
                    hn(Fe(G.text), 1)
                  ], 64))
                ], 40, Lx),
                Ke(da, {
                  name: E(y)(G.showSelectionGrid),
                  css: E(w)
                }, {
                  default: Ne(() => [
                    G.showSelectionGrid ? (Y(), Ee(ds, {
                      key: 0,
                      items: G.items,
                      "arrow-navigation": B.arrowNavigation,
                      "hide-navigation": B.hideNavigation,
                      "is-last": B.autoApply && !E(c).keepActionRow,
                      "skip-button-ref": !1,
                      config: B.config,
                      type: G.type,
                      "header-refs": [],
                      "esc-close": B.escClose,
                      "menu-wrap-ref": B.menuWrapRef,
                      "text-input": B.textInput,
                      "aria-labels": B.ariaLabels,
                      onSelected: G.updateModelValue,
                      onToggle: G.toggle
                    }, Lt({
                      "button-icon": Ne(() => [
                        B.$slots["calendar-icon"] ? we(B.$slots, "calendar-icon", { key: 0 }) : ae("", !0),
                        B.$slots["calendar-icon"] ? ae("", !0) : (Y(), Ee(E(ma), { key: 1 }))
                      ]),
                      _: 2
                    }, [
                      B.$slots[`${G.type}-overlay-value`] ? {
                        name: "item",
                        fn: Ne(({ item: f }) => [
                          we(B.$slots, `${G.type}-overlay-value`, {
                            text: f.text,
                            value: f.value
                          })
                        ]),
                        key: "0"
                      } : void 0,
                      B.$slots[`${G.type}-overlay`] ? {
                        name: "overlay",
                        fn: Ne(() => [
                          we(B.$slots, `${G.type}-overlay`, bt({ ref_for: !0 }, $.value(G.type)))
                        ]),
                        key: "1"
                      } : void 0,
                      B.$slots[`${G.type}-overlay-header`] ? {
                        name: "header",
                        fn: Ne(() => [
                          we(B.$slots, `${G.type}-overlay-header`, {
                            toggle: G.toggle
                          })
                        ]),
                        key: "2"
                      } : void 0
                    ]), 1032, ["items", "arrow-navigation", "hide-navigation", "is-last", "config", "type", "esc-close", "menu-wrap-ref", "text-input", "aria-labels", "onSelected", "onToggle"])) : ae("", !0)
                  ]),
                  _: 2
                }, 1032, ["name", "css"])
              ], 64))), 128))
            ], 2),
            E(m)(E(l), e.instance) && B.vertical ? (Y(), Ee(ja, {
              key: 1,
              "aria-label": (fe = E(o)) == null ? void 0 : fe.prevMonth,
              disabled: E(D)(!1),
              class: Re((I = E(p)) == null ? void 0 : I.navBtnPrev),
              onActivate: te[2] || (te[2] = (G) => E(k)(!1, !0))
            }, {
              default: Ne(() => [
                B.$slots["arrow-up"] ? we(B.$slots, "arrow-up", { key: 0 }) : ae("", !0),
                B.$slots["arrow-up"] ? ae("", !0) : (Y(), Ee(E(Ri), { key: 1 }))
              ]),
              _: 3
            }, 8, ["aria-label", "disabled", "class"])) : ae("", !0),
            E(b)(E(l), e.instance) ? (Y(), Ee(ja, {
              key: 2,
              ref: "rightIcon",
              disabled: E(D)(!0),
              "aria-label": (ve = E(o)) == null ? void 0 : ve.nextMonth,
              class: Re((Pe = E(p)) == null ? void 0 : Pe.navBtnNext),
              onActivate: te[3] || (te[3] = (G) => E(k)(!0, !0)),
              onSetRef: te[4] || (te[4] = (G) => le(G, B.disableYearSelect ? 2 : 3))
            }, {
              default: Ne(() => [
                B.$slots[B.vertical ? "arrow-down" : "arrow-right"] ? we(B.$slots, B.vertical ? "arrow-down" : "arrow-right", { key: 0 }) : ae("", !0),
                B.$slots[B.vertical ? "arrow-down" : "arrow-right"] ? ae("", !0) : (Y(), Ee(wo(B.vertical ? E(Ci) : E(Ei)), { key: 1 }))
              ]),
              _: 3
            }, 8, ["disabled", "aria-label", "class"])) : ae("", !0)
          ])
        ], 64))
      ]);
    };
  }
}), Bx = ["aria-label"], jx = {
  class: "dp__calendar_header",
  role: "row"
}, Hx = {
  key: 0,
  class: "dp__calendar_header_item",
  role: "gridcell"
}, Ux = ["aria-label"], Yx = /* @__PURE__ */ Se("div", { class: "dp__calendar_header_separator" }, null, -1), qx = ["aria-label"], Wx = {
  key: 0,
  role: "gridcell",
  class: "dp__calendar_item dp__week_num"
}, zx = { class: "dp__cell_inner" }, Kx = ["id", "aria-selected", "aria-disabled", "aria-label", "data-test", "onClick", "onKeydown", "onMouseenter", "onMouseleave", "onMousedown"], Xx = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "DpCalendar",
  props: {
    mappedDates: { type: Array, default: () => [] },
    instance: { type: Number, default: 0 },
    month: { type: Number, default: 0 },
    year: { type: Number, default: 0 },
    ...vn
  },
  emits: [
    "select-date",
    "set-hover-date",
    "handle-scroll",
    "mount",
    "handle-swipe",
    "handle-space",
    "tooltip-open",
    "tooltip-close"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, { buildMultiLevelMatrix: s } = pr(), {
      defaultedTransitions: o,
      defaultedConfig: l,
      defaultedAriaLabels: i,
      defaultedMultiCalendars: c,
      defaultedWeekNumbers: u,
      defaultedMultiDates: d,
      defaultedUI: p
    } = lt(a), y = /* @__PURE__ */ se(null), w = /* @__PURE__ */ se({
      bottom: "",
      left: "",
      transform: ""
    }), h = /* @__PURE__ */ se([]), k = /* @__PURE__ */ se(null), D = /* @__PURE__ */ se(!0), T = /* @__PURE__ */ se(""), m = /* @__PURE__ */ se({ startX: 0, endX: 0, startY: 0, endY: 0 }), b = /* @__PURE__ */ se([]), W = /* @__PURE__ */ se({ left: "50%" }), U = /* @__PURE__ */ se(!1), A = oe(() => a.calendar ? a.calendar(a.mappedDates) : a.mappedDates), R = oe(() => a.dayNames ? Array.isArray(a.dayNames) ? a.dayNames : a.dayNames(a.locale, +a.weekStart) : S1(a.formatLocale, a.locale, +a.weekStart));
    _t(() => {
      r("mount", { cmp: "calendar", refs: h }), l.value.noSwipe || k.value && (k.value.addEventListener("touchstart", le, { passive: !1 }), k.value.addEventListener("touchend", me, { passive: !1 }), k.value.addEventListener("touchmove", _e, { passive: !1 })), a.monthChangeOnScroll && k.value && k.value.addEventListener("wheel", _, { passive: !1 });
    });
    const L = (G) => G ? a.vertical ? "vNext" : "next" : a.vertical ? "vPrevious" : "previous", H = (G, g) => {
      if (a.transitions) {
        const f = Yt(Ln(ie(), a.month, a.year));
        T.value = pt(Yt(Ln(ie(), G, g)), f) ? o.value[L(!0)] : o.value[L(!1)], D.value = !1, Et(() => {
          D.value = !0;
        });
      }
    }, $ = oe(
      () => ({
        [a.calendarClassName]: !!a.calendarClassName,
        ...p.value.calendar ?? {}
      })
    ), M = oe(() => (G) => {
      const g = O1(G);
      return {
        dp__marker_dot: g.type === "dot",
        dp__marker_line: g.type === "line"
      };
    }), X = oe(() => (G) => Ie(G, y.value)), F = oe(() => ({
      dp__calendar: !0,
      dp__calendar_next: c.value.count > 0 && a.instance !== 0
    })), x = oe(() => (G) => a.hideOffsetDates ? G.current : !0), V = async (G, g, f) => {
      const S = gt(h.value[g][f]);
      if (S) {
        const { width: j, height: N } = S.getBoundingClientRect();
        y.value = G.value;
        let C = { left: `${j / 2}px` }, re = -50;
        if (await Et(), b.value[0]) {
          const { left: P, width: q } = b.value[0].getBoundingClientRect();
          P < 0 && (C = { left: "0" }, re = 0, W.value.left = `${j / 2}px`), window.innerWidth < P + q && (C = { right: "0" }, re = 0, W.value.left = `${q - j / 2}px`);
        }
        w.value = {
          bottom: `${N}px`,
          ...C,
          transform: `translateX(${re}%)`
        }, r("tooltip-open", G.marker);
      }
    }, v = async (G, g, f) => {
      var S, j;
      if (U.value && d.value.enabled && d.value.dragSelect)
        return r("select-date", G);
      r("set-hover-date", G), (j = (S = G.marker) == null ? void 0 : S.tooltip) != null && j.length && await V(G, g, f);
    }, J = (G) => {
      y.value && (y.value = null, w.value = JSON.parse(JSON.stringify({ bottom: "", left: "", transform: "" })), r("tooltip-close", G.marker));
    }, le = (G) => {
      m.value.startX = G.changedTouches[0].screenX, m.value.startY = G.changedTouches[0].screenY;
    }, me = (G) => {
      m.value.endX = G.changedTouches[0].screenX, m.value.endY = G.changedTouches[0].screenY, B();
    }, _e = (G) => {
      a.vertical && !a.inline && G.preventDefault();
    }, B = () => {
      const G = a.vertical ? "Y" : "X";
      Math.abs(m.value[`start${G}`] - m.value[`end${G}`]) > 10 && r("handle-swipe", m.value[`start${G}`] > m.value[`end${G}`] ? "right" : "left");
    }, te = (G, g, f) => {
      G && (Array.isArray(h.value[g]) ? h.value[g][f] = G : h.value[g] = [G]), a.arrowNavigation && s(h.value, "calendar");
    }, _ = (G) => {
      a.monthChangeOnScroll && (G.preventDefault(), r("handle-scroll", G));
    }, Q = (G) => u.value.type === "local" ? Oi(G.value, { weekStartsOn: +a.weekStart }) : u.value.type === "iso" ? Si(G.value) : typeof u.value.type == "function" ? u.value.type(G.value) : "", fe = (G) => {
      const g = G[0];
      return u.value.hideOnOffsetDates ? G.some((f) => f.current) ? Q(g) : "" : Q(g);
    }, I = (G, g) => {
      d.value.enabled || (or(G, l.value), r("select-date", g));
    }, ve = (G) => {
      or(G, l.value);
    }, Pe = (G) => {
      d.value.enabled && d.value.dragSelect ? (U.value = !0, r("select-date", G)) : d.value.enabled && r("select-date", G);
    };
    return t({ triggerTransition: H }), (G, g) => {
      var f;
      return Y(), Z("div", {
        class: Re(F.value)
      }, [
        Se("div", {
          ref_key: "calendarWrapRef",
          ref: k,
          role: "grid",
          class: Re($.value),
          "aria-label": (f = E(i)) == null ? void 0 : f.calendarWrap
        }, [
          Se("div", jx, [
            G.weekNumbers ? (Y(), Z("div", Hx, Fe(G.weekNumName), 1)) : ae("", !0),
            (Y(!0), Z(Te, null, Ye(R.value, (S, j) => {
              var N, C;
              return Y(), Z("div", {
                key: j,
                class: "dp__calendar_header_item",
                role: "gridcell",
                "data-test": "calendar-header",
                "aria-label": (C = (N = E(i)) == null ? void 0 : N.weekDay) == null ? void 0 : C.call(N, j)
              }, [
                G.$slots["calendar-header"] ? we(G.$slots, "calendar-header", {
                  key: 0,
                  day: S,
                  index: j
                }) : ae("", !0),
                G.$slots["calendar-header"] ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
                  hn(Fe(S), 1)
                ], 64))
              ], 8, Ux);
            }), 128))
          ]),
          Yx,
          Ke(da, {
            name: T.value,
            css: !!G.transitions
          }, {
            default: Ne(() => {
              var S;
              return [
                D.value ? (Y(), Z("div", {
                  key: 0,
                  class: "dp__calendar",
                  role: "rowgroup",
                  "aria-label": ((S = E(i)) == null ? void 0 : S.calendarDays) || void 0,
                  onMouseleave: g[1] || (g[1] = (j) => U.value = !1)
                }, [
                  (Y(!0), Z(Te, null, Ye(A.value, (j, N) => (Y(), Z("div", {
                    key: N,
                    class: "dp__calendar_row",
                    role: "row"
                  }, [
                    G.weekNumbers ? (Y(), Z("div", Wx, [
                      Se("div", zx, Fe(fe(j.days)), 1)
                    ])) : ae("", !0),
                    (Y(!0), Z(Te, null, Ye(j.days, (C, re) => {
                      var P, q, z;
                      return Y(), Z("div", {
                        id: E(Fp)(C.value),
                        ref_for: !0,
                        ref: (ue) => te(ue, N, re),
                        key: re + N,
                        role: "gridcell",
                        class: "dp__calendar_item",
                        "aria-selected": (C.classData.dp__active_date || C.classData.dp__range_start || C.classData.dp__range_start) ?? void 0,
                        "aria-disabled": C.classData.dp__cell_disabled || void 0,
                        "aria-label": (q = (P = E(i)) == null ? void 0 : P.day) == null ? void 0 : q.call(P, C),
                        tabindex: "0",
                        "data-test": C.value,
                        onClick: ta((ue) => I(ue, C), ["prevent"]),
                        onKeydown: (ue) => E(zt)(ue, () => G.$emit("select-date", C)),
                        onMouseenter: (ue) => v(C, N, re),
                        onMouseleave: (ue) => J(C),
                        onMousedown: (ue) => Pe(C),
                        onMouseup: g[0] || (g[0] = (ue) => U.value = !1)
                      }, [
                        Se("div", {
                          class: Re(["dp__cell_inner", C.classData])
                        }, [
                          G.$slots.day && x.value(C) ? we(G.$slots, "day", {
                            key: 0,
                            day: +C.text,
                            date: C.value
                          }) : ae("", !0),
                          G.$slots.day ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
                            hn(Fe(C.text), 1)
                          ], 64)),
                          C.marker && x.value(C) ? (Y(), Z(Te, { key: 2 }, [
                            G.$slots.marker ? we(G.$slots, "marker", {
                              key: 0,
                              marker: C.marker,
                              day: +C.text,
                              date: C.value
                            }) : (Y(), Z("div", {
                              key: 1,
                              class: Re(M.value(C.marker)),
                              style: Pt(C.marker.color ? { backgroundColor: C.marker.color } : {})
                            }, null, 6))
                          ], 64)) : ae("", !0),
                          X.value(C.value) ? (Y(), Z("div", {
                            key: 3,
                            ref_for: !0,
                            ref_key: "activeTooltip",
                            ref: b,
                            class: "dp__marker_tooltip",
                            style: Pt(w.value)
                          }, [
                            (z = C.marker) != null && z.tooltip ? (Y(), Z("div", {
                              key: 0,
                              class: "dp__tooltip_content",
                              onClick: ve
                            }, [
                              (Y(!0), Z(Te, null, Ye(C.marker.tooltip, (ue, de) => (Y(), Z("div", {
                                key: de,
                                class: "dp__tooltip_text"
                              }, [
                                G.$slots["marker-tooltip"] ? we(G.$slots, "marker-tooltip", {
                                  key: 0,
                                  tooltip: ue,
                                  day: C.value
                                }) : ae("", !0),
                                G.$slots["marker-tooltip"] ? ae("", !0) : (Y(), Z(Te, { key: 1 }, [
                                  Se("div", {
                                    class: "dp__tooltip_mark",
                                    style: Pt(ue.color ? { backgroundColor: ue.color } : {})
                                  }, null, 4),
                                  Se("div", null, Fe(ue.text), 1)
                                ], 64))
                              ]))), 128)),
                              Se("div", {
                                class: "dp__arrow_bottom_tp",
                                style: Pt(W.value)
                              }, null, 4)
                            ])) : ae("", !0)
                          ], 4)) : ae("", !0)
                        ], 2)
                      ], 40, Kx);
                    }), 128))
                  ]))), 128))
                ], 40, qx)) : ae("", !0)
              ];
            }),
            _: 3
          }, 8, ["name", "css"])
        ], 10, Bx)
      ], 2);
    };
  }
}), Ac = (e) => Array.isArray(e), Jx = (e, t, n, r) => {
  const a = /* @__PURE__ */ se([]), s = /* @__PURE__ */ se(/* @__PURE__ */ new Date()), o = /* @__PURE__ */ se(), l = () => me(e.isTextInputDate), { modelValue: i, calendars: c, time: u, today: d } = ps(e, t, l), {
    defaultedMultiCalendars: p,
    defaultedStartTime: y,
    defaultedRange: w,
    defaultedConfig: h,
    defaultedTz: k,
    propDates: D,
    defaultedMultiDates: T
  } = lt(e), { validateMonthYearInRange: m, isDisabled: b, isDateRangeAllowed: W, checkMinMaxRange: U } = mr(e), { updateTimeValues: A, getSetDateTime: R, setTime: L, assignStartTime: H, validateTime: $, disabledTimesConfig: M } = Yp(e, u, i, r), X = oe(
    () => (K) => c.value[K] ? c.value[K].month : 0
  ), F = oe(
    () => (K) => c.value[K] ? c.value[K].year : 0
  ), x = (K) => !h.value.keepViewOnOffsetClick || K ? !0 : !o.value, V = (K, he, ee, ye = !1) => {
    var ge, Vt;
    x(ye) && (c.value[K] || (c.value[K] = { month: 0, year: 0 }), c.value[K].month = Tc(he) ? (ge = c.value[K]) == null ? void 0 : ge.month : he, c.value[K].year = Tc(ee) ? (Vt = c.value[K]) == null ? void 0 : Vt.year : ee);
  }, v = () => {
    e.autoApply && t("select-date");
  };
  _t(() => {
    e.shadow || (i.value || (g(), y.value && H(y.value)), me(!0), e.focusStartDate && e.startDate && g());
  });
  const J = oe(() => {
    var K;
    return (K = e.flow) != null && K.length && !e.partialFlow ? e.flowStep === e.flow.length : !0;
  }), le = () => {
    e.autoApply && J.value && t("auto-apply");
  }, me = (K = !1) => {
    if (i.value)
      return Array.isArray(i.value) ? (a.value = i.value, I(K)) : te(i.value, K);
    if (p.value.count && K && !e.startDate)
      return B(ie(), K);
  }, _e = () => Array.isArray(i.value) && w.value.enabled ? $e(i.value[0]) === $e(i.value[1] ?? i.value[0]) : !1, B = (K = /* @__PURE__ */ new Date(), he = !1) => {
    if ((!p.value.count || !p.value.static || he) && V(0, $e(K), Me(K)), p.value.count && (!p.value.solo || !i.value || _e()))
      for (let ee = 1; ee < p.value.count; ee++) {
        const ye = Xe(ie(), { month: X.value(ee - 1), year: F.value(ee - 1) }), ge = ap(ye, { months: 1 });
        c.value[ee] = { month: $e(ge), year: Me(ge) };
      }
  }, te = (K, he) => {
    B(K), L("hours", qn(K)), L("minutes", fr(K)), L("seconds", oa(K)), p.value.count && he && G();
  }, _ = (K) => {
    if (p.value.count) {
      if (p.value.solo) return 0;
      const he = $e(K[0]), ee = $e(K[1]);
      return Math.abs(ee - he) < p.value.count ? 0 : 1;
    }
    return 1;
  }, Q = (K, he) => {
    K[1] && w.value.showLastInRange ? B(K[_(K)], he) : B(K[0], he);
    const ee = (ye, ge) => [
      ye(K[0]),
      K[1] ? ye(K[1]) : u[ge][1]
    ];
    L("hours", ee(qn, "hours")), L("minutes", ee(fr, "minutes")), L("seconds", ee(oa, "seconds"));
  }, fe = (K, he) => {
    if ((w.value.enabled || e.weekPicker) && !T.value.enabled)
      return Q(K, he);
    if (T.value.enabled && he) {
      const ee = K[K.length - 1];
      return te(ee, he);
    }
  }, I = (K) => {
    const he = i.value;
    fe(he, K), p.value.count && p.value.solo && G();
  }, ve = (K, he) => {
    const ee = Xe(ie(), { month: X.value(he), year: F.value(he) }), ye = K < 0 ? pn(ee, 1) : ia(ee, 1);
    m($e(ye), Me(ye), K < 0, e.preventMinMaxNavigation) && (V(he, $e(ye), Me(ye)), t("update-month-year", { instance: he, month: $e(ye), year: Me(ye) }), p.value.count && !p.value.solo && Pe(he), n());
  }, Pe = (K) => {
    for (let he = K - 1; he >= 0; he--) {
      const ee = ia(Xe(ie(), { month: X.value(he + 1), year: F.value(he + 1) }), 1);
      V(he, $e(ee), Me(ee));
    }
    for (let he = K + 1; he <= p.value.count - 1; he++) {
      const ee = pn(Xe(ie(), { month: X.value(he - 1), year: F.value(he - 1) }), 1);
      V(he, $e(ee), Me(ee));
    }
  }, G = () => {
    if (Array.isArray(i.value) && i.value.length === 2) {
      const K = ie(
        ie(i.value[1] ? i.value[1] : pn(i.value[0], 1))
      ), [he, ee] = [$e(i.value[0]), Me(i.value[0])], [ye, ge] = [$e(i.value[1]), Me(i.value[1])];
      (he !== ye || he === ye && ee !== ge) && p.value.solo && V(1, $e(K), Me(K));
    } else i.value && !Array.isArray(i.value) && (V(0, $e(i.value), Me(i.value)), B(ie()));
  }, g = () => {
    e.startDate && (V(0, $e(ie(e.startDate)), Me(ie(e.startDate))), p.value.count && Pe(0));
  }, f = (K, he) => {
    if (e.monthChangeOnScroll) {
      const ee = (/* @__PURE__ */ new Date()).getTime() - s.value.getTime(), ye = Math.abs(K.deltaY);
      let ge = 500;
      ye > 1 && (ge = 100), ye > 100 && (ge = 0), ee > ge && (s.value = /* @__PURE__ */ new Date(), ve(e.monthChangeOnScroll !== "inverse" ? -K.deltaY : K.deltaY, he));
    }
  }, S = (K, he, ee = !1) => {
    e.monthChangeOnArrows && e.vertical === ee && j(K, he);
  }, j = (K, he) => {
    ve(K === "right" ? -1 : 1, he);
  }, N = (K) => {
    if (D.value.markers)
      return ao(K.value, D.value.markers);
  }, C = (K, he) => {
    switch (e.sixWeeks === !0 ? "append" : e.sixWeeks) {
      case "prepend":
        return [!0, !1];
      case "center":
        return [K == 0, !0];
      case "fair":
        return [K == 0 || he > K, !0];
      case "append":
        return [!1, !1];
      default:
        return [!1, !1];
    }
  }, re = (K, he, ee, ye) => {
    if (e.sixWeeks && K.length < 6) {
      const ge = 6 - K.length, Vt = (he.getDay() + 7 - ye) % 7, nn = 6 - (ee.getDay() + 7 - ye) % 7, [hr, ms] = C(Vt, nn);
      for (let ha = 1; ha <= ge; ha++)
        if (ms ? !!(ha % 2) == hr : hr) {
          const Xn = K[0].days[0], Io = P(dn(Xn.value, -7), $e(he));
          K.unshift({ days: Io });
        } else {
          const Xn = K[K.length - 1], Io = Xn.days[Xn.days.length - 1], qp = P(dn(Io.value, 1), $e(he));
          K.push({ days: qp });
        }
    }
    return K;
  }, P = (K, he) => {
    const ee = ie(K), ye = [];
    for (let ge = 0; ge < 7; ge++) {
      const Vt = dn(ee, ge), nn = $e(Vt) !== he;
      ye.push({
        text: e.hideOffsetDates && nn ? "" : Vt.getDate(),
        value: Vt,
        current: !nn,
        classData: {}
      });
    }
    return ye;
  }, q = (K, he) => {
    const ee = [], ye = new Date(he, K), ge = new Date(he, K + 1, 0), Vt = e.weekStart, nn = yn(ye, { weekStartsOn: Vt }), hr = (ms) => {
      const ha = P(ms, K);
      if (ee.push({ days: ha }), !ee[ee.length - 1].days.some(
        (Xn) => Ie(Yt(Xn.value), Yt(ge))
      )) {
        const Xn = dn(ms, 7);
        hr(Xn);
      }
    };
    return hr(nn), re(ee, ye, ge, Vt);
  }, z = (K) => {
    const he = lr(ie(K.value), u.hours, u.minutes, Ae());
    t("date-update", he), T.value.enabled ? Vi(he, i, T.value.limit) : i.value = he, r(), Et().then(() => {
      le();
    });
  }, ue = (K) => w.value.noDisabledRange ? Rp(a.value[0], K).some((he) => b(he)) : !1, de = () => {
    a.value = i.value ? i.value.slice() : [], a.value.length === 2 && !(w.value.fixedStart || w.value.fixedEnd) && (a.value = []);
  }, ne = (K, he) => {
    const ee = [
      ie(K.value),
      dn(ie(K.value), +w.value.autoRange)
    ];
    W(ee) ? (he && ce(K.value), a.value = ee) : t("invalid-date", K.value);
  }, ce = (K) => {
    const he = $e(ie(K)), ee = Me(ie(K));
    if (V(0, he, ee), p.value.count > 0)
      for (let ye = 1; ye < p.value.count; ye++) {
        const ge = N1(
          Xe(ie(K), { year: X.value(ye - 1), month: F.value(ye - 1) })
        );
        V(ye, ge.month, ge.year);
      }
  }, xe = (K) => {
    if (ue(K.value) || !U(K.value, i.value, w.value.fixedStart ? 0 : 1))
      return t("invalid-date", K.value);
    a.value = jp(ie(K.value), i, t, w);
  }, Ce = (K, he) => {
    if (de(), w.value.autoRange) return ne(K, he);
    if (w.value.fixedStart || w.value.fixedEnd) return xe(K);
    a.value[0] ? U(ie(K.value), i.value) && !ue(K.value) ? ut(ie(K.value), ie(a.value[0])) ? (a.value.unshift(ie(K.value)), t("range-end", a.value[0])) : (a.value[1] = ie(K.value), t("range-end", a.value[1])) : (e.autoApply && t("auto-apply-invalid", K.value), t("invalid-date", K.value)) : (a.value[0] = ie(K.value), t("range-start", a.value[0]));
  }, Ae = (K = !0) => e.enableSeconds ? Array.isArray(u.seconds) ? K ? u.seconds[0] : u.seconds[1] : u.seconds : 0, qe = (K) => {
    a.value[K] = lr(
      a.value[K],
      u.hours[K],
      u.minutes[K],
      Ae(K !== 1)
    );
  }, at = () => {
    var K, he;
    a.value[0] && a.value[1] && +((K = a.value) == null ? void 0 : K[0]) > +((he = a.value) == null ? void 0 : he[1]) && (a.value.reverse(), t("range-start", a.value[0]), t("range-end", a.value[1]));
  }, it = () => {
    a.value.length && (a.value[0] && !a.value[1] ? qe(0) : (qe(0), qe(1), r()), at(), i.value = a.value.slice(), Co(a.value, t, e.autoApply, e.modelAuto));
  }, qt = (K, he = !1) => {
    if (b(K.value) || !K.current && e.hideOffsetDates) return t("invalid-date", K.value);
    if (o.value = JSON.parse(JSON.stringify(K)), !w.value.enabled) return z(K);
    Ac(u.hours) && Ac(u.minutes) && !T.value.enabled && (Ce(K, he), it());
  }, Jt = (K, he) => {
    var ee;
    V(K, he.month, he.year, !0), p.value.count && !p.value.solo && Pe(K), t("update-month-year", { instance: K, month: he.month, year: he.year }), n(p.value.solo ? K : void 0);
    const ye = (ee = e.flow) != null && ee.length ? e.flow[e.flowStep] : void 0;
    !he.fromNav && (ye === Nt.month || ye === Nt.year) && r();
  }, Ur = (K, he) => {
    Bp({
      value: K,
      modelValue: i,
      range: w.value.enabled,
      timezone: he ? void 0 : k.value.timezone
    }), v(), e.multiCalendars && Et().then(() => me(!0));
  }, kt = () => {
    const K = Ni(ie(), k.value);
    w.value.enabled ? i.value && Array.isArray(i.value) && i.value[0] ? i.value = ut(K, i.value[0]) ? [K, i.value[0]] : [i.value[0], K] : i.value = [K] : i.value = K, v();
  }, Wt = () => {
    if (Array.isArray(i.value))
      if (T.value.enabled) {
        const K = Yr();
        i.value[i.value.length - 1] = R(K);
      } else
        i.value = i.value.map((K, he) => K && R(K, he));
    else
      i.value = R(i.value);
    t("time-update");
  }, Yr = () => Array.isArray(i.value) && i.value.length ? i.value[i.value.length - 1] : null;
  return {
    calendars: c,
    modelValue: i,
    month: X,
    year: F,
    time: u,
    disabledTimesConfig: M,
    today: d,
    validateTime: $,
    getCalendarDays: q,
    getMarker: N,
    handleScroll: f,
    handleSwipe: j,
    handleArrow: S,
    selectDate: qt,
    updateMonthYear: Jt,
    presetDate: Ur,
    selectCurrentDate: kt,
    updateTime: (K, he = !0, ee = !1) => {
      A(K, he, ee, Wt);
    },
    assignMonthAndYear: B
  };
}, Gx = { key: 0 }, Qx = /* @__PURE__ */ Dt({
  __name: "DatePicker",
  props: {
    ...vn
  },
  emits: [
    "tooltip-open",
    "tooltip-close",
    "mount",
    "update:internal-model-value",
    "update-flow-step",
    "reset-flow",
    "auto-apply",
    "focus-menu",
    "select-date",
    "range-start",
    "range-end",
    "invalid-fixed-range",
    "time-update",
    "am-pm-change",
    "time-picker-open",
    "time-picker-close",
    "recalculate-position",
    "update-month-year",
    "auto-apply-invalid",
    "date-update",
    "invalid-date",
    "overlay-toggle"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, {
      calendars: s,
      month: o,
      year: l,
      modelValue: i,
      time: c,
      disabledTimesConfig: u,
      today: d,
      validateTime: p,
      getCalendarDays: y,
      getMarker: w,
      handleArrow: h,
      handleScroll: k,
      handleSwipe: D,
      selectDate: T,
      updateMonthYear: m,
      presetDate: b,
      selectCurrentDate: W,
      updateTime: U,
      assignMonthAndYear: A
    } = Jx(a, r, _e, B), R = jr(), { setHoverDate: L, getDayClassData: H, clearHoverDate: $ } = mT(i, a), { defaultedMultiCalendars: M } = lt(a), X = /* @__PURE__ */ se([]), F = /* @__PURE__ */ se([]), x = /* @__PURE__ */ se(null), V = Qt(R, "calendar"), v = Qt(R, "monthYear"), J = Qt(R, "timePicker"), le = (f) => {
      a.shadow || r("mount", f);
    };
    ze(
      s,
      () => {
        a.shadow || setTimeout(() => {
          r("recalculate-position");
        }, 0);
      },
      { deep: !0 }
    ), ze(
      M,
      (f, S) => {
        f.count - S.count > 0 && A();
      },
      { deep: !0 }
    );
    const me = oe(() => (f) => y(o.value(f), l.value(f)).map((S) => ({
      ...S,
      days: S.days.map((j) => (j.marker = w(j), j.classData = H(j), j))
    })));
    function _e(f) {
      var S;
      f || f === 0 ? (S = F.value[f]) == null || S.triggerTransition(o.value(f), l.value(f)) : F.value.forEach((j, N) => j.triggerTransition(o.value(N), l.value(N)));
    }
    function B() {
      r("update-flow-step");
    }
    const te = (f, S = !1) => {
      T(f, S), a.spaceConfirm && r("select-date");
    }, _ = (f, S, j = 0) => {
      var N;
      (N = X.value[j]) == null || N.toggleMonthPicker(f, S);
    }, Q = (f, S, j = 0) => {
      var N;
      (N = X.value[j]) == null || N.toggleYearPicker(f, S);
    }, fe = (f, S, j) => {
      var N;
      (N = x.value) == null || N.toggleTimePicker(f, S, j);
    }, I = (f, S) => {
      var j;
      if (!a.range) {
        const N = i.value ? i.value : d, C = S ? new Date(S) : N, re = f ? yn(C, { weekStartsOn: 1 }) : fp(C, { weekStartsOn: 1 });
        T({
          value: re,
          current: $e(C) === o.value(0),
          text: "",
          classData: {}
        }), (j = document.getElementById(Fp(re))) == null || j.focus();
      }
    }, ve = (f) => {
      var S;
      (S = X.value[0]) == null || S.handleMonthYearChange(f, !0);
    }, Pe = (f) => {
      m(0, { month: o.value(0), year: l.value(0) + (f ? 1 : -1), fromNav: !0 });
    }, G = (f, S) => {
      f === Nt.time && r(`time-picker-${S ? "open" : "close"}`), r("overlay-toggle", { open: S, overlay: f });
    }, g = (f) => {
      r("overlay-toggle", { open: !1, overlay: f }), r("focus-menu");
    };
    return t({
      clearHoverDate: $,
      presetDate: b,
      selectCurrentDate: W,
      toggleMonthPicker: _,
      toggleYearPicker: Q,
      toggleTimePicker: fe,
      handleArrow: h,
      updateMonthYear: m,
      getSidebarProps: () => ({
        modelValue: i,
        month: o,
        year: l,
        time: c,
        updateTime: U,
        updateMonthYear: m,
        selectDate: T,
        presetDate: b
      }),
      changeMonth: ve,
      changeYear: Pe,
      selectWeekDate: I
    }), (f, S) => (Y(), Z(Te, null, [
      Ke(Ro, {
        "multi-calendars": E(M).count,
        collapse: f.collapse
      }, {
        default: Ne(({ instance: j, index: N }) => [
          f.disableMonthYearSelect ? ae("", !0) : (Y(), Ee(Vx, bt({
            key: 0,
            ref: (C) => {
              C && (X.value[N] = C);
            },
            months: E(Op)(f.formatLocale, f.locale, f.monthNameFormat),
            years: E($i)(f.yearRange, f.locale, f.reverseYears),
            month: E(o)(j),
            year: E(l)(j),
            instance: j
          }, f.$props, {
            onMount: S[0] || (S[0] = (C) => le(E(Nr).header)),
            onResetFlow: S[1] || (S[1] = (C) => f.$emit("reset-flow")),
            onUpdateMonthYear: (C) => E(m)(j, C),
            onOverlayClosed: g,
            onOverlayOpened: S[2] || (S[2] = (C) => f.$emit("overlay-toggle", { open: !0, overlay: C }))
          }), Lt({ _: 2 }, [
            Ye(E(v), (C, re) => ({
              name: C,
              fn: Ne((P) => [
                we(f.$slots, C, St(Ut(P)))
              ])
            }))
          ]), 1040, ["months", "years", "month", "year", "instance", "onUpdateMonthYear"])),
          Ke(Xx, bt({
            ref: (C) => {
              C && (F.value[N] = C);
            },
            "mapped-dates": me.value(j),
            month: E(o)(j),
            year: E(l)(j),
            instance: j
          }, f.$props, {
            onSelectDate: (C) => E(T)(C, j !== 1),
            onHandleSpace: (C) => te(C, j !== 1),
            onSetHoverDate: S[3] || (S[3] = (C) => E(L)(C)),
            onHandleScroll: (C) => E(k)(C, j),
            onHandleSwipe: (C) => E(D)(C, j),
            onMount: S[4] || (S[4] = (C) => le(E(Nr).calendar)),
            onResetFlow: S[5] || (S[5] = (C) => f.$emit("reset-flow")),
            onTooltipOpen: S[6] || (S[6] = (C) => f.$emit("tooltip-open", C)),
            onTooltipClose: S[7] || (S[7] = (C) => f.$emit("tooltip-close", C))
          }), Lt({ _: 2 }, [
            Ye(E(V), (C, re) => ({
              name: C,
              fn: Ne((P) => [
                we(f.$slots, C, St(Ut({ ...P })))
              ])
            }))
          ]), 1040, ["mapped-dates", "month", "year", "instance", "onSelectDate", "onHandleSpace", "onHandleScroll", "onHandleSwipe"])
        ]),
        _: 3
      }, 8, ["multi-calendars", "collapse"]),
      f.enableTimePicker ? (Y(), Z("div", Gx, [
        f.$slots["time-picker"] ? we(f.$slots, "time-picker", St(bt({ key: 0 }, { time: E(c), updateTime: E(U) }))) : (Y(), Ee(Up, bt({
          key: 1,
          ref_key: "timePickerRef",
          ref: x
        }, f.$props, {
          hours: E(c).hours,
          minutes: E(c).minutes,
          seconds: E(c).seconds,
          "internal-model-value": f.internalModelValue,
          "disabled-times-config": E(u),
          "validate-time": E(p),
          onMount: S[8] || (S[8] = (j) => le(E(Nr).timePicker)),
          "onUpdate:hours": S[9] || (S[9] = (j) => E(U)(j)),
          "onUpdate:minutes": S[10] || (S[10] = (j) => E(U)(j, !1)),
          "onUpdate:seconds": S[11] || (S[11] = (j) => E(U)(j, !1, !0)),
          onResetFlow: S[12] || (S[12] = (j) => f.$emit("reset-flow")),
          onOverlayClosed: S[13] || (S[13] = (j) => G(j, !1)),
          onOverlayOpened: S[14] || (S[14] = (j) => G(j, !0)),
          onAmPmChange: S[15] || (S[15] = (j) => f.$emit("am-pm-change", j))
        }), Lt({ _: 2 }, [
          Ye(E(J), (j, N) => ({
            name: j,
            fn: Ne((C) => [
              we(f.$slots, j, St(Ut(C)))
            ])
          }))
        ]), 1040, ["hours", "minutes", "seconds", "internal-model-value", "disabled-times-config", "validate-time"]))
      ])) : ae("", !0)
    ], 64));
  }
}), Zx = (e, t) => {
  const n = /* @__PURE__ */ se(), {
    defaultedMultiCalendars: r,
    defaultedConfig: a,
    defaultedHighlight: s,
    defaultedRange: o,
    propDates: l,
    defaultedFilters: i,
    defaultedMultiDates: c
  } = lt(e), { modelValue: u, year: d, month: p, calendars: y } = ps(e, t), { isDisabled: w } = mr(e), { selectYear: h, groupedYears: k, showYearPicker: D, isDisabled: T, toggleYearPicker: m, handleYearSelect: b, handleYear: W } = Hp({
    modelValue: u,
    multiCalendars: r,
    range: o,
    highlight: s,
    calendars: y,
    propDates: l,
    month: p,
    year: d,
    filters: i,
    props: e,
    emit: t
  }), U = (x, V) => [x, V].map((v) => Pn(v, "MMMM", { locale: e.formatLocale })).join("-"), A = oe(() => (x) => u.value ? Array.isArray(u.value) ? u.value.some((V) => wc(x, V)) : wc(u.value, x) : !1), R = (x) => {
    if (o.value.enabled) {
      if (Array.isArray(u.value)) {
        const V = Ie(x, u.value[0]) || Ie(x, u.value[1]);
        return Eo(u.value, n.value, x) && !V;
      }
      return !1;
    }
    return !1;
  }, L = (x, V) => x.quarter === mc(V) && x.year === Me(V), H = (x) => typeof s.value == "function" ? s.value({ quarter: mc(x), year: Me(x) }) : !!s.value.quarters.find((V) => L(V, x)), $ = oe(() => (x) => {
    const V = Xe(/* @__PURE__ */ new Date(), { year: d.value(x) });
    return kw({
      start: Qa(V),
      end: dp(V)
    }).map((v) => {
      const J = Mr(v), le = hc(v), me = w(v), _e = R(J), B = H(J);
      return {
        text: U(J, le),
        value: J,
        active: A.value(J),
        highlighted: B,
        disabled: me,
        isBetween: _e
      };
    });
  }), M = (x) => {
    Vi(x, u, c.value.limit), t("auto-apply", !0);
  }, X = (x) => {
    u.value = Bi(u, x, t), Co(u.value, t, e.autoApply, e.modelAuto);
  }, F = (x) => {
    u.value = x, t("auto-apply");
  };
  return {
    defaultedConfig: a,
    defaultedMultiCalendars: r,
    groupedYears: k,
    year: d,
    isDisabled: T,
    quarters: $,
    showYearPicker: D,
    modelValue: u,
    setHoverDate: (x) => {
      n.value = x;
    },
    selectYear: h,
    selectQuarter: (x, V, v) => {
      if (!v)
        return y.value[V].month = $e(hc(x)), c.value.enabled ? M(x) : o.value.enabled ? X(x) : F(x);
    },
    toggleYearPicker: m,
    handleYearSelect: b,
    handleYear: W
  };
}, eT = { class: "dp--quarter-items" }, tT = ["data-test", "disabled", "onClick", "onMouseover"], nT = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "QuarterPicker",
  props: {
    ...vn
  },
  emits: [
    "update:internal-model-value",
    "reset-flow",
    "overlay-closed",
    "auto-apply",
    "range-start",
    "range-end",
    "overlay-toggle",
    "update-month-year"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, s = jr(), o = Qt(s, "yearMode"), {
      defaultedMultiCalendars: l,
      defaultedConfig: i,
      groupedYears: c,
      year: u,
      isDisabled: d,
      quarters: p,
      modelValue: y,
      showYearPicker: w,
      setHoverDate: h,
      selectQuarter: k,
      toggleYearPicker: D,
      handleYearSelect: T,
      handleYear: m
    } = Zx(a, r);
    return t({ getSidebarProps: () => ({
      modelValue: y,
      year: u,
      selectQuarter: k,
      handleYearSelect: T,
      handleYear: m
    }) }), (b, W) => (Y(), Ee(Ro, {
      "multi-calendars": E(l).count,
      collapse: b.collapse,
      stretch: ""
    }, {
      default: Ne(({ instance: U }) => [
        Se("div", {
          class: "dp-quarter-picker-wrap",
          style: Pt({ minHeight: `${E(i).modeHeight}px` })
        }, [
          b.$slots["top-extra"] ? we(b.$slots, "top-extra", {
            key: 0,
            value: b.internalModelValue
          }) : ae("", !0),
          Se("div", null, [
            Ke(Vp, bt(b.$props, {
              items: E(c)(U),
              instance: U,
              "show-year-picker": E(w)[U],
              year: E(u)(U),
              "is-disabled": (A) => E(d)(U, A),
              onHandleYear: (A) => E(m)(U, A),
              onYearSelect: (A) => E(T)(A, U),
              onToggleYearPicker: (A) => E(D)(U, A == null ? void 0 : A.flow, A == null ? void 0 : A.show)
            }), Lt({ _: 2 }, [
              Ye(E(o), (A, R) => ({
                name: A,
                fn: Ne((L) => [
                  we(b.$slots, A, St(Ut(L)))
                ])
              }))
            ]), 1040, ["items", "instance", "show-year-picker", "year", "is-disabled", "onHandleYear", "onYearSelect", "onToggleYearPicker"])
          ]),
          Se("div", eT, [
            (Y(!0), Z(Te, null, Ye(E(p)(U), (A, R) => (Y(), Z("div", { key: R }, [
              Se("button", {
                type: "button",
                class: Re(["dp--qr-btn", {
                  "dp--qr-btn-active": A.active,
                  "dp--qr-btn-between": A.isBetween,
                  "dp--qr-btn-disabled": A.disabled,
                  "dp--highlighted": A.highlighted
                }]),
                "data-test": A.value,
                disabled: A.disabled,
                onClick: (L) => E(k)(A.value, U, A.disabled),
                onMouseover: (L) => E(h)(A.value)
              }, [
                b.$slots.quarter ? we(b.$slots, "quarter", {
                  key: 0,
                  value: A.value,
                  text: A.text
                }) : (Y(), Z(Te, { key: 1 }, [
                  hn(Fe(A.text), 1)
                ], 64))
              ], 42, tT)
            ]))), 128))
          ])
        ], 4)
      ]),
      _: 3
    }, 8, ["multi-calendars", "collapse"]));
  }
}), rT = ["id", "aria-label"], aT = {
  key: 0,
  class: "dp--menu-load-container"
}, sT = /* @__PURE__ */ Se("span", { class: "dp--menu-loader" }, null, -1), oT = [
  sT
], lT = {
  key: 0,
  class: "dp__sidebar_left"
}, iT = ["data-test", "onClick", "onKeydown"], uT = {
  key: 2,
  class: "dp__sidebar_right"
}, cT = {
  key: 3,
  class: "dp__action_extra"
}, Mc = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "DatepickerMenu",
  props: {
    ...Do,
    shadow: { type: Boolean, default: !1 },
    openOnTop: { type: Boolean, default: !1 },
    internalModelValue: { type: [Date, Array], default: null },
    noOverlayFocus: { type: Boolean, default: !1 },
    collapse: { type: Boolean, default: !1 },
    getInputRect: { type: Function, default: () => ({}) },
    isTextInputDate: { type: Boolean, default: !1 }
  },
  emits: [
    "close-picker",
    "select-date",
    "auto-apply",
    "time-update",
    "flow-step",
    "update-month-year",
    "invalid-select",
    "update:internal-model-value",
    "recalculate-position",
    "invalid-fixed-range",
    "tooltip-open",
    "tooltip-close",
    "time-picker-open",
    "time-picker-close",
    "am-pm-change",
    "range-start",
    "range-end",
    "auto-apply-invalid",
    "date-update",
    "invalid-date",
    "overlay-toggle"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, s = /* @__PURE__ */ se(null), o = oe(() => {
      const { openOnTop: P, ...q } = a;
      return {
        ...q,
        flowStep: L.value,
        collapse: a.collapse,
        noOverlayFocus: a.noOverlayFocus,
        menuWrapRef: s.value
      };
    }), { setMenuFocused: l, setShiftKey: i, control: c } = Lp(), u = jr(), { defaultedTextInput: d, defaultedInline: p, defaultedConfig: y, defaultedUI: w } = lt(a), h = /* @__PURE__ */ se(null), k = /* @__PURE__ */ se(0), D = /* @__PURE__ */ se(null), T = /* @__PURE__ */ se(!1), m = /* @__PURE__ */ se(null);
    _t(() => {
      if (!a.shadow) {
        T.value = !0, b(), window.addEventListener("resize", b);
        const P = gt(s);
        if (P && !d.value.enabled && !p.value.enabled && (l(!0), V()), P) {
          const q = (z) => {
            y.value.allowPreventDefault && z.preventDefault(), or(z, y.value, !0);
          };
          P.addEventListener("pointerdown", q), P.addEventListener("mousedown", q);
        }
      }
    }), as(() => {
      window.removeEventListener("resize", b);
    });
    const b = () => {
      const P = gt(D);
      P && (k.value = P.getBoundingClientRect().width);
    }, { arrowRight: W, arrowLeft: U, arrowDown: A, arrowUp: R } = pr(), { flowStep: L, updateFlowStep: H, childMount: $, resetFlow: M, handleFlow: X } = hT(a, r, m), F = oe(() => a.monthPicker ? mx : a.yearPicker ? yx : a.timePicker ? Cx : a.quarterPicker ? nT : Qx), x = oe(() => {
      var P;
      if (y.value.arrowLeft) return y.value.arrowLeft;
      const q = (P = s.value) == null ? void 0 : P.getBoundingClientRect(), z = a.getInputRect();
      return (z == null ? void 0 : z.width) < (k == null ? void 0 : k.value) && (z == null ? void 0 : z.left) <= ((q == null ? void 0 : q.left) ?? 0) ? `${(z == null ? void 0 : z.width) / 2}px` : (z == null ? void 0 : z.right) >= ((q == null ? void 0 : q.right) ?? 0) && (z == null ? void 0 : z.width) < (k == null ? void 0 : k.value) ? `${(k == null ? void 0 : k.value) - (z == null ? void 0 : z.width) / 2}px` : "50%";
    }), V = () => {
      const P = gt(s);
      P && P.focus({ preventScroll: !0 });
    }, v = oe(() => {
      var P;
      return ((P = m.value) == null ? void 0 : P.getSidebarProps()) || {};
    }), J = () => {
      a.openOnTop && r("recalculate-position");
    }, le = Qt(u, "action"), me = oe(() => a.monthPicker || a.yearPicker ? Qt(u, "monthYear") : a.timePicker ? Qt(u, "timePicker") : Qt(u, "shared")), _e = oe(() => a.openOnTop ? "dp__arrow_bottom" : "dp__arrow_top"), B = oe(() => ({
      dp__menu_disabled: a.disabled,
      dp__menu_readonly: a.readonly,
      "dp-menu-loading": a.loading
    })), te = oe(
      () => ({
        dp__menu: !0,
        dp__menu_index: !p.value.enabled,
        dp__relative: p.value.enabled,
        [a.menuClassName]: !!a.menuClassName,
        ...w.value.menu ?? {}
      })
    ), _ = (P) => {
      or(P, y.value, !0);
    }, Q = () => {
      a.escClose && r("close-picker");
    }, fe = (P) => {
      if (a.arrowNavigation) {
        if (P === jt.up) return R();
        if (P === jt.down) return A();
        if (P === jt.left) return U();
        if (P === jt.right) return W();
      } else P === jt.left || P === jt.up ? g("handleArrow", jt.left, 0, P === jt.up) : g("handleArrow", jt.right, 0, P === jt.down);
    }, I = (P) => {
      i(P.shiftKey), !a.disableMonthYearSelect && P.code === st.tab && P.target.classList.contains("dp__menu") && c.value.shiftKeyInMenu && (P.preventDefault(), or(P, y.value, !0), r("close-picker"));
    }, ve = () => {
      V(), r("time-picker-close");
    }, Pe = (P) => {
      var q, z, ue;
      (q = m.value) == null || q.toggleTimePicker(!1, !1), (z = m.value) == null || z.toggleMonthPicker(!1, !1, P), (ue = m.value) == null || ue.toggleYearPicker(!1, !1, P);
    }, G = (P, q = 0) => {
      var z, ue, de;
      return P === "month" ? (z = m.value) == null ? void 0 : z.toggleMonthPicker(!1, !0, q) : P === "year" ? (ue = m.value) == null ? void 0 : ue.toggleYearPicker(!1, !0, q) : P === "time" ? (de = m.value) == null ? void 0 : de.toggleTimePicker(!0, !1) : Pe(q);
    }, g = (P, ...q) => {
      var z, ue;
      (z = m.value) != null && z[P] && ((ue = m.value) == null || ue[P](...q));
    }, f = () => {
      g("selectCurrentDate");
    }, S = (P, q) => {
      g("presetDate", P, q);
    }, j = () => {
      g("clearHoverDate");
    }, N = (P, q) => {
      g("updateMonthYear", P, q);
    }, C = (P, q) => {
      P.preventDefault(), fe(q);
    }, re = (P) => {
      var q;
      if (I(P), P.key === st.home || P.key === st.end)
        return g(
          "selectWeekDate",
          P.key === st.home,
          P.target.getAttribute("id")
        );
      switch ((P.key === st.pageUp || P.key === st.pageDown) && (P.shiftKey ? g("changeYear", P.key === st.pageUp) : g("changeMonth", P.key === st.pageUp), P.target.getAttribute("id") && ((q = s.value) == null || q.focus({ preventScroll: !0 }))), P.key) {
        case st.esc:
          return Q();
        case st.arrowLeft:
          return C(P, jt.left);
        case st.arrowRight:
          return C(P, jt.right);
        case st.arrowUp:
          return C(P, jt.up);
        case st.arrowDown:
          return C(P, jt.down);
        default:
          return;
      }
    };
    return t({
      updateMonthYear: N,
      switchView: G,
      handleFlow: X
    }), (P, q) => {
      var z, ue, de;
      return Y(), Z("div", {
        id: P.uid ? `dp-menu-${P.uid}` : void 0,
        ref_key: "dpMenuRef",
        ref: s,
        tabindex: "0",
        role: "dialog",
        "aria-label": (z = P.ariaLabels) == null ? void 0 : z.menu,
        class: Re(te.value),
        style: Pt({ "--dp-arrow-left": x.value }),
        onMouseleave: j,
        onClick: _,
        onKeydown: re
      }, [
        (P.disabled || P.readonly) && E(p).enabled || P.loading ? (Y(), Z("div", {
          key: 0,
          class: Re(B.value)
        }, [
          P.loading ? (Y(), Z("div", aT, oT)) : ae("", !0)
        ], 2)) : ae("", !0),
        !E(p).enabled && !P.teleportCenter ? (Y(), Z("div", {
          key: 1,
          class: Re(_e.value)
        }, null, 2)) : ae("", !0),
        Se("div", {
          ref_key: "innerMenuRef",
          ref: D,
          class: Re({
            dp__menu_content_wrapper: ((ue = P.presetDates) == null ? void 0 : ue.length) || !!P.$slots["left-sidebar"] || !!P.$slots["right-sidebar"],
            "dp--menu-content-wrapper-collapsed": e.collapse && (((de = P.presetDates) == null ? void 0 : de.length) || !!P.$slots["left-sidebar"] || !!P.$slots["right-sidebar"])
          }),
          style: Pt({ "--dp-menu-width": `${k.value}px` })
        }, [
          P.$slots["left-sidebar"] ? (Y(), Z("div", lT, [
            we(P.$slots, "left-sidebar", St(Ut(v.value)))
          ])) : ae("", !0),
          P.presetDates.length ? (Y(), Z("div", {
            key: 1,
            class: Re({ "dp--preset-dates-collapsed": e.collapse, "dp--preset-dates": !0 })
          }, [
            (Y(!0), Z(Te, null, Ye(P.presetDates, (ne, ce) => (Y(), Z(Te, { key: ce }, [
              ne.slot ? we(P.$slots, ne.slot, {
                key: 0,
                presetDate: S,
                label: ne.label,
                value: ne.value
              }) : (Y(), Z("button", {
                key: 1,
                type: "button",
                style: Pt(ne.style || {}),
                class: Re(["dp__btn dp--preset-range", { "dp--preset-range-collapsed": e.collapse }]),
                "data-test": ne.testId ?? void 0,
                onClick: ta((xe) => S(ne.value, ne.noTz), ["prevent"]),
                onKeydown: (xe) => E(zt)(xe, () => S(ne.value, ne.noTz), !0)
              }, Fe(ne.label), 47, iT))
            ], 64))), 128))
          ], 2)) : ae("", !0),
          Se("div", {
            ref_key: "calendarWrapperRef",
            ref: h,
            class: "dp__instance_calendar",
            role: "document"
          }, [
            (Y(), Ee(wo(F.value), bt({
              ref_key: "dynCmpRef",
              ref: m
            }, o.value, {
              "flow-step": E(L),
              onMount: E($),
              onUpdateFlowStep: E(H),
              onResetFlow: E(M),
              onFocusMenu: V,
              onSelectDate: q[0] || (q[0] = (ne) => P.$emit("select-date")),
              onDateUpdate: q[1] || (q[1] = (ne) => P.$emit("date-update", ne)),
              onTooltipOpen: q[2] || (q[2] = (ne) => P.$emit("tooltip-open", ne)),
              onTooltipClose: q[3] || (q[3] = (ne) => P.$emit("tooltip-close", ne)),
              onAutoApply: q[4] || (q[4] = (ne) => P.$emit("auto-apply", ne)),
              onRangeStart: q[5] || (q[5] = (ne) => P.$emit("range-start", ne)),
              onRangeEnd: q[6] || (q[6] = (ne) => P.$emit("range-end", ne)),
              onInvalidFixedRange: q[7] || (q[7] = (ne) => P.$emit("invalid-fixed-range", ne)),
              onTimeUpdate: q[8] || (q[8] = (ne) => P.$emit("time-update")),
              onAmPmChange: q[9] || (q[9] = (ne) => P.$emit("am-pm-change", ne)),
              onTimePickerOpen: q[10] || (q[10] = (ne) => P.$emit("time-picker-open", ne)),
              onTimePickerClose: ve,
              onRecalculatePosition: J,
              onUpdateMonthYear: q[11] || (q[11] = (ne) => P.$emit("update-month-year", ne)),
              onAutoApplyInvalid: q[12] || (q[12] = (ne) => P.$emit("auto-apply-invalid", ne)),
              onInvalidDate: q[13] || (q[13] = (ne) => P.$emit("invalid-date", ne)),
              onOverlayToggle: q[14] || (q[14] = (ne) => P.$emit("overlay-toggle", ne)),
              "onUpdate:internalModelValue": q[15] || (q[15] = (ne) => P.$emit("update:internal-model-value", ne))
            }), Lt({ _: 2 }, [
              Ye(me.value, (ne, ce) => ({
                name: ne,
                fn: Ne((xe) => [
                  we(P.$slots, ne, St(Ut({ ...xe })))
                ])
              }))
            ]), 1040, ["flow-step", "onMount", "onUpdateFlowStep", "onResetFlow"]))
          ], 512),
          P.$slots["right-sidebar"] ? (Y(), Z("div", uT, [
            we(P.$slots, "right-sidebar", St(Ut(v.value)))
          ])) : ae("", !0),
          P.$slots["action-extra"] ? (Y(), Z("div", cT, [
            P.$slots["action-extra"] ? we(P.$slots, "action-extra", {
              key: 0,
              selectCurrentDate: f
            }) : ae("", !0)
          ])) : ae("", !0)
        ], 6),
        !P.autoApply || E(y).keepActionRow ? (Y(), Ee(ox, bt({
          key: 2,
          "menu-mount": T.value
        }, o.value, {
          "calendar-width": k.value,
          onClosePicker: q[16] || (q[16] = (ne) => P.$emit("close-picker")),
          onSelectDate: q[17] || (q[17] = (ne) => P.$emit("select-date")),
          onInvalidSelect: q[18] || (q[18] = (ne) => P.$emit("invalid-select")),
          onSelectNow: f
        }), Lt({ _: 2 }, [
          Ye(E(le), (ne, ce) => ({
            name: ne,
            fn: Ne((xe) => [
              we(P.$slots, ne, St(Ut({ ...xe })))
            ])
          }))
        ]), 1040, ["menu-mount", "calendar-width"])) : ae("", !0)
      ], 46, rT);
    };
  }
});
var Gr = /* @__PURE__ */ ((e) => (e.center = "center", e.left = "left", e.right = "right", e))(Gr || {});
const dT = ({
  menuRef: e,
  menuRefInner: t,
  inputRef: n,
  pickerWrapperRef: r,
  inline: a,
  emit: s,
  props: o,
  slots: l
}) => {
  const i = /* @__PURE__ */ se({}), c = /* @__PURE__ */ se(!1), u = /* @__PURE__ */ se({
    top: "0",
    left: "0"
  }), d = /* @__PURE__ */ se(!1), p = /* @__PURE__ */ Ya(o, "teleportCenter");
  ze(p, () => {
    u.value = JSON.parse(JSON.stringify({})), b();
  });
  const y = (x) => {
    if (o.teleport) {
      const V = x.getBoundingClientRect();
      return {
        left: V.left + window.scrollX,
        top: V.top + window.scrollY
      };
    }
    return { top: 0, left: 0 };
  }, w = (x, V) => {
    u.value.left = `${x + V - i.value.width}px`;
  }, h = (x) => {
    u.value.left = `${x}px`;
  }, k = (x, V) => {
    o.position === Gr.left && h(x), o.position === Gr.right && w(x, V), o.position === Gr.center && (u.value.left = `${x + V / 2 - i.value.width / 2}px`);
  }, D = (x) => {
    const { width: V, height: v } = x.getBoundingClientRect(), { top: J, left: le } = o.altPosition ? o.altPosition(x) : y(x);
    return { top: +J, left: +le, width: V, height: v };
  }, T = () => {
    u.value.left = "50%", u.value.top = "50%", u.value.transform = "translate(-50%, -50%)", u.value.position = "fixed", delete u.value.opacity;
  }, m = () => {
    const x = gt(n), { top: V, left: v, transform: J } = o.altPosition(x);
    u.value = { top: `${V}px`, left: `${v}px`, transform: J ?? "" };
  }, b = (x = !0) => {
    var V;
    if (!a.value.enabled) {
      if (p.value) return T();
      if (o.altPosition !== null) return m();
      if (x) {
        const v = o.teleport ? (V = t.value) == null ? void 0 : V.$el : e.value;
        v && (i.value = v.getBoundingClientRect()), s("recalculate-position");
      }
      return $();
    }
  }, W = ({ inputEl: x, left: V, width: v }) => {
    window.screen.width > 768 && !c.value && k(V, v), R(x);
  }, U = (x) => {
    const { top: V, left: v, height: J, width: le } = D(x);
    u.value.top = `${J + V + +o.offset}px`, d.value = !1, c.value || (u.value.left = `${v + le / 2 - i.value.width / 2}px`), W({ inputEl: x, left: v, width: le });
  }, A = (x) => {
    const { top: V, left: v, width: J } = D(x);
    u.value.top = `${V - +o.offset - i.value.height}px`, d.value = !0, W({ inputEl: x, left: v, width: J });
  }, R = (x) => {
    if (o.autoPosition) {
      const { left: V, width: v } = D(x), { left: J, right: le } = i.value;
      if (!c.value) {
        if (Math.abs(J) !== Math.abs(le)) {
          if (J <= 0)
            return c.value = !0, h(V);
          if (le >= document.documentElement.clientWidth)
            return c.value = !0, w(V, v);
        }
        return k(V, v);
      }
    }
  }, L = () => {
    const x = gt(n);
    if (x) {
      const { height: V } = i.value, { top: v, height: J } = x.getBoundingClientRect(), le = window.innerHeight - v - J, me = v;
      return V <= le ? xr.bottom : V > le && V <= me ? xr.top : le >= me ? xr.bottom : xr.top;
    }
    return xr.bottom;
  }, H = (x) => L() === xr.bottom ? U(x) : A(x), $ = () => {
    const x = gt(n);
    if (x)
      return o.autoPosition ? H(x) : U(x);
  }, M = function(x) {
    if (x) {
      const V = x.scrollHeight > x.clientHeight, v = window.getComputedStyle(x).overflowY.indexOf("hidden") !== -1;
      return V && !v;
    }
    return !0;
  }, X = function(x) {
    return !x || x === document.body || x.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? window : M(x) ? x : X(x.assignedSlot ? x.assignedSlot.parentNode : x.parentNode);
  }, F = (x) => {
    if (x)
      switch (o.position) {
        case Gr.left:
          return { left: 0, transform: "translateX(0)" };
        case Gr.right:
          return { left: `${x.width}px`, transform: "translateX(-100%)" };
        default:
          return { left: `${x.width / 2}px`, transform: "translateX(-50%)" };
      }
    return {};
  };
  return {
    openOnTop: d,
    menuStyle: u,
    xCorrect: c,
    setMenuPosition: b,
    getScrollableParent: X,
    shadowRender: (x, V) => {
      var v, J, le;
      const me = document.createElement("div"), _e = (v = gt(n)) == null ? void 0 : v.getBoundingClientRect();
      me.setAttribute("id", "dp--temp-container");
      const B = (J = r.value) != null && J.clientWidth ? r.value : document.body;
      B.append(me);
      const te = F(_e), _ = Xd(
        x,
        {
          ...V,
          shadow: !0,
          style: { opacity: 0, position: "absolute", ...te }
        },
        Object.fromEntries(
          Object.keys(l).filter((Q) => ["right-sidebar", "left-sidebar", "top-extra", "action-extra"].includes(Q)).map((Q) => [Q, l[Q]])
        )
      );
      Pu(_, me), i.value = (le = _.el) == null ? void 0 : le.getBoundingClientRect(), Pu(null, me), B.removeChild(me);
    }
  };
}, Qn = [
  { name: "clock-icon", use: ["time", "calendar", "shared"] },
  { name: "arrow-left", use: ["month-year", "calendar", "shared", "year-mode"] },
  { name: "arrow-right", use: ["month-year", "calendar", "shared", "year-mode"] },
  { name: "arrow-up", use: ["time", "calendar", "month-year", "shared"] },
  { name: "arrow-down", use: ["time", "calendar", "month-year", "shared"] },
  { name: "calendar-icon", use: ["month-year", "time", "calendar", "shared", "year-mode"] },
  { name: "day", use: ["calendar", "shared"] },
  { name: "month-overlay-value", use: ["calendar", "month-year", "shared"] },
  { name: "year-overlay-value", use: ["calendar", "month-year", "shared", "year-mode"] },
  { name: "year-overlay", use: ["month-year", "shared"] },
  { name: "month-overlay", use: ["month-year", "shared"] },
  { name: "month-overlay-header", use: ["month-year", "shared"] },
  { name: "year-overlay-header", use: ["month-year", "shared"] },
  { name: "hours-overlay-value", use: ["calendar", "time", "shared"] },
  { name: "hours-overlay-header", use: ["calendar", "time", "shared"] },
  { name: "minutes-overlay-value", use: ["calendar", "time", "shared"] },
  { name: "minutes-overlay-header", use: ["calendar", "time", "shared"] },
  { name: "seconds-overlay-value", use: ["calendar", "time", "shared"] },
  { name: "seconds-overlay-header", use: ["calendar", "time", "shared"] },
  { name: "hours", use: ["calendar", "time", "shared"] },
  { name: "minutes", use: ["calendar", "time", "shared"] },
  { name: "month", use: ["calendar", "month-year", "shared"] },
  { name: "year", use: ["calendar", "month-year", "shared", "year-mode"] },
  { name: "action-buttons", use: ["action"] },
  { name: "action-preview", use: ["action"] },
  { name: "calendar-header", use: ["calendar", "shared"] },
  { name: "marker-tooltip", use: ["calendar", "shared"] },
  { name: "action-extra", use: ["menu"] },
  { name: "time-picker-overlay", use: ["calendar", "time", "shared"] },
  { name: "am-pm-button", use: ["calendar", "time", "shared"] },
  { name: "left-sidebar", use: ["menu"] },
  { name: "right-sidebar", use: ["menu"] },
  { name: "month-year", use: ["month-year", "shared"] },
  { name: "time-picker", use: ["menu", "shared"] },
  { name: "action-row", use: ["action"] },
  { name: "marker", use: ["calendar", "shared"] },
  { name: "quarter", use: ["shared"] },
  { name: "top-extra", use: ["shared", "month-year"] },
  { name: "tp-inline-arrow-up", use: ["shared", "time"] },
  { name: "tp-inline-arrow-down", use: ["shared", "time"] }
], fT = [{ name: "trigger" }, { name: "input-icon" }, { name: "clear-icon" }, { name: "dp-input" }], pT = {
  all: () => Qn,
  monthYear: () => Qn.filter((e) => e.use.includes("month-year")),
  input: () => fT,
  timePicker: () => Qn.filter((e) => e.use.includes("time")),
  action: () => Qn.filter((e) => e.use.includes("action")),
  calendar: () => Qn.filter((e) => e.use.includes("calendar")),
  menu: () => Qn.filter((e) => e.use.includes("menu")),
  shared: () => Qn.filter((e) => e.use.includes("shared")),
  yearMode: () => Qn.filter((e) => e.use.includes("year-mode"))
}, Qt = (e, t, n) => {
  const r = [];
  return pT[t]().forEach((a) => {
    e[a.name] && r.push(a.name);
  }), n != null && n.length && n.forEach((a) => {
    a.slot && r.push(a.slot);
  }), r;
}, fs = (e) => {
  const t = oe(() => (r) => e.value ? r ? e.value.open : e.value.close : ""), n = oe(() => (r) => e.value ? r ? e.value.menuAppearTop : e.value.menuAppearBottom : "");
  return { transitionName: t, showTransition: !!e.value, menuTransition: n };
}, ps = (e, t, n) => {
  const { defaultedRange: r, defaultedTz: a } = lt(e), s = ie(Xt(ie(), a.value.timezone)), o = /* @__PURE__ */ se([{ month: $e(s), year: Me(s) }]), l = (p) => {
    const y = {
      hours: qn(s),
      minutes: fr(s),
      seconds: 0
    };
    return r.value.enabled ? [y[p], y[p]] : y[p];
  }, i = /* @__PURE__ */ zn({
    hours: l("hours"),
    minutes: l("minutes"),
    seconds: l("seconds")
  });
  ze(
    r,
    (p, y) => {
      p.enabled !== y.enabled && (i.hours = l("hours"), i.minutes = l("minutes"), i.seconds = l("seconds"));
    },
    { deep: !0 }
  );
  const c = oe({
    get: () => e.internalModelValue,
    set: (p) => {
      !e.readonly && !e.disabled && t("update:internal-model-value", p);
    }
  }), u = oe(
    () => (p) => o.value[p] ? o.value[p].month : 0
  ), d = oe(
    () => (p) => o.value[p] ? o.value[p].year : 0
  );
  return ze(
    c,
    (p, y) => {
      n && JSON.stringify(p ?? {}) !== JSON.stringify(y ?? {}) && n();
    },
    { deep: !0 }
  ), {
    calendars: o,
    time: i,
    modelValue: c,
    month: u,
    year: d,
    today: s
  };
}, mT = (e, t) => {
  const {
    defaultedMultiCalendars: n,
    defaultedMultiDates: r,
    defaultedUI: a,
    defaultedHighlight: s,
    defaultedTz: o,
    propDates: l,
    defaultedRange: i
  } = lt(t), { isDisabled: c } = mr(t), u = /* @__PURE__ */ se(null), d = /* @__PURE__ */ se(Xt(/* @__PURE__ */ new Date(), o.value.timezone)), p = (_) => {
    !_.current && t.hideOffsetDates || (u.value = _.value);
  }, y = () => {
    u.value = null;
  }, w = (_) => Array.isArray(e.value) && i.value.enabled && e.value[0] && u.value ? _ ? pt(u.value, e.value[0]) : ut(u.value, e.value[0]) : !0, h = (_, Q) => {
    const fe = () => e.value ? Q ? e.value[0] || null : e.value[1] : null, I = e.value && Array.isArray(e.value) ? fe() : null;
    return Ie(ie(_.value), I);
  }, k = (_) => {
    const Q = Array.isArray(e.value) ? e.value[0] : null;
    return _ ? !ut(u.value ?? null, Q) : !0;
  }, D = (_, Q = !0) => (i.value.enabled || t.weekPicker) && Array.isArray(e.value) && e.value.length === 2 ? t.hideOffsetDates && !_.current ? !1 : Ie(ie(_.value), e.value[Q ? 0 : 1]) : i.value.enabled ? h(_, Q) && k(Q) || Ie(_.value, Array.isArray(e.value) ? e.value[0] : null) && w(Q) : !1, T = (_, Q) => {
    if (Array.isArray(e.value) && e.value[0] && e.value.length === 1) {
      const fe = Ie(_.value, u.value);
      return Q ? pt(e.value[0], _.value) && fe : ut(e.value[0], _.value) && fe;
    }
    return !1;
  }, m = (_) => !e.value || t.hideOffsetDates && !_.current ? !1 : i.value.enabled ? t.modelAuto && Array.isArray(e.value) ? Ie(_.value, e.value[0] ? e.value[0] : d.value) : !1 : r.value.enabled && Array.isArray(e.value) ? e.value.some((Q) => Ie(Q, _.value)) : Ie(_.value, e.value ? e.value : d.value), b = (_) => {
    if (i.value.autoRange || t.weekPicker) {
      if (u.value) {
        if (t.hideOffsetDates && !_.current) return !1;
        const Q = dn(u.value, +i.value.autoRange), fe = $n(ie(u.value), t.weekStart);
        return t.weekPicker ? Ie(fe[1], ie(_.value)) : Ie(Q, ie(_.value));
      }
      return !1;
    }
    return !1;
  }, W = (_) => {
    if (i.value.autoRange || t.weekPicker) {
      if (u.value) {
        const Q = dn(u.value, +i.value.autoRange);
        if (t.hideOffsetDates && !_.current) return !1;
        const fe = $n(ie(u.value), t.weekStart);
        return t.weekPicker ? pt(_.value, fe[0]) && ut(_.value, fe[1]) : pt(_.value, u.value) && ut(_.value, Q);
      }
      return !1;
    }
    return !1;
  }, U = (_) => {
    if (i.value.autoRange || t.weekPicker) {
      if (u.value) {
        if (t.hideOffsetDates && !_.current) return !1;
        const Q = $n(ie(u.value), t.weekStart);
        return t.weekPicker ? Ie(Q[0], _.value) : Ie(u.value, _.value);
      }
      return !1;
    }
    return !1;
  }, A = (_) => Eo(e.value, u.value, _.value), R = () => t.modelAuto && Array.isArray(t.internalModelValue) ? !!t.internalModelValue[0] : !1, L = () => t.modelAuto ? Pp(t.internalModelValue) : !0, H = (_) => {
    if (t.weekPicker) return !1;
    const Q = i.value.enabled ? !D(_) && !D(_, !1) : !0;
    return !c(_.value) && !m(_) && !(!_.current && t.hideOffsetDates) && Q;
  }, $ = (_) => i.value.enabled ? t.modelAuto ? R() && m(_) : !1 : m(_), M = (_) => s.value ? D1(_.value, l.value.highlight) : !1, X = (_) => {
    const Q = c(_.value);
    return Q && (typeof s.value == "function" ? !s.value(_.value, Q) : !s.value.options.highlightDisabled);
  }, F = (_) => {
    var Q;
    return typeof s.value == "function" ? s.value(_.value) : (Q = s.value.weekdays) == null ? void 0 : Q.includes(_.value.getDay());
  }, x = (_) => (i.value.enabled || t.weekPicker) && (!(n.value.count > 0) || _.current) && L() && !(!_.current && t.hideOffsetDates) && !m(_) ? A(_) : !1, V = (_) => {
    const { isRangeStart: Q, isRangeEnd: fe } = me(_), I = i.value.enabled ? Q || fe : !1;
    return {
      dp__cell_offset: !_.current,
      dp__pointer: !t.disabled && !(!_.current && t.hideOffsetDates) && !c(_.value),
      dp__cell_disabled: c(_.value),
      dp__cell_highlight: !X(_) && (M(_) || F(_)) && !$(_) && !I && !U(_) && !(x(_) && t.weekPicker) && !fe,
      dp__cell_highlight_active: !X(_) && (M(_) || F(_)) && $(_),
      dp__today: !t.noToday && Ie(_.value, d.value) && _.current,
      "dp--past": ut(_.value, d.value),
      "dp--future": pt(_.value, d.value)
    };
  }, v = (_) => ({
    dp__active_date: $(_),
    dp__date_hover: H(_)
  }), J = (_) => {
    if (e.value && !Array.isArray(e.value)) {
      const Q = $n(e.value, t.weekStart);
      return {
        ...B(_),
        dp__range_start: Ie(Q[0], _.value),
        dp__range_end: Ie(Q[1], _.value),
        dp__range_between_week: pt(_.value, Q[0]) && ut(_.value, Q[1])
      };
    }
    return {
      ...B(_)
    };
  }, le = (_) => {
    if (e.value && Array.isArray(e.value)) {
      const Q = $n(e.value[0], t.weekStart), fe = e.value[1] ? $n(e.value[1], t.weekStart) : [];
      return {
        ...B(_),
        dp__range_start: Ie(Q[0], _.value) || Ie(fe[0], _.value),
        dp__range_end: Ie(Q[1], _.value) || Ie(fe[1], _.value),
        dp__range_between_week: pt(_.value, Q[0]) && ut(_.value, Q[1]) || pt(_.value, fe[0]) && ut(_.value, fe[1]),
        dp__range_between: pt(_.value, Q[1]) && ut(_.value, fe[0])
      };
    }
    return {
      ...B(_)
    };
  }, me = (_) => {
    const Q = n.value.count > 0 ? _.current && D(_) && L() : D(_) && L(), fe = n.value.count > 0 ? _.current && D(_, !1) && L() : D(_, !1) && L();
    return { isRangeStart: Q, isRangeEnd: fe };
  }, _e = (_) => {
    const { isRangeStart: Q, isRangeEnd: fe } = me(_);
    return {
      dp__range_start: Q,
      dp__range_end: fe,
      dp__range_between: x(_),
      dp__date_hover: Ie(_.value, u.value) && !Q && !fe && !t.weekPicker,
      dp__date_hover_start: T(_, !0),
      dp__date_hover_end: T(_, !1)
    };
  }, B = (_) => ({
    ..._e(_),
    dp__cell_auto_range: W(_),
    dp__cell_auto_range_start: U(_),
    dp__cell_auto_range_end: b(_)
  }), te = (_) => i.value.enabled ? i.value.autoRange ? B(_) : t.modelAuto ? { ...v(_), ..._e(_) } : t.weekPicker ? le(_) : _e(_) : t.weekPicker ? J(_) : v(_);
  return {
    setHoverDate: p,
    clearHoverDate: y,
    getDayClassData: (_) => t.hideOffsetDates && !_.current ? {} : {
      ...V(_),
      ...te(_),
      [t.dayClass ? t.dayClass(_.value, t.internalModelValue) : ""]: !0,
      [t.calendarCellClassName]: !!t.calendarCellClassName,
      ...a.value.calendarCell ?? {}
    }
  };
}, mr = (e) => {
  const { defaultedFilters: t, defaultedRange: n, propDates: r, defaultedMultiDates: a } = lt(e), s = (F) => r.value.disabledDates ? typeof r.value.disabledDates == "function" ? r.value.disabledDates(ie(F)) : !!ao(F, r.value.disabledDates) : !1, o = (F) => r.value.maxDate ? e.yearPicker ? Me(F) > Me(r.value.maxDate) : pt(F, r.value.maxDate) : !1, l = (F) => r.value.minDate ? e.yearPicker ? Me(F) < Me(r.value.minDate) : ut(F, r.value.minDate) : !1, i = (F) => {
    const x = o(F), V = l(F), v = s(F), J = t.value.months.map((te) => +te).includes($e(F)), le = e.disabledWeekDays.length ? e.disabledWeekDays.some((te) => +te === g_(F)) : !1, me = y(F), _e = Me(F), B = _e < +e.yearRange[0] || _e > +e.yearRange[1];
    return !(x || V || v || J || B || le || me);
  }, c = (F, x) => ut(...rr(r.value.minDate, F, x)) || Ie(...rr(r.value.minDate, F, x)), u = (F, x) => pt(...rr(r.value.maxDate, F, x)) || Ie(...rr(r.value.maxDate, F, x)), d = (F, x, V) => {
    let v = !1;
    return r.value.maxDate && V && u(F, x) && (v = !0), r.value.minDate && !V && c(F, x) && (v = !0), v;
  }, p = (F, x, V, v) => {
    let J = !1;
    return v ? r.value.minDate && r.value.maxDate ? J = d(F, x, V) : (r.value.minDate && c(F, x) || r.value.maxDate && u(F, x)) && (J = !0) : J = !0, J;
  }, y = (F) => Array.isArray(r.value.allowedDates) && !r.value.allowedDates.length ? !0 : r.value.allowedDates ? !ao(F, r.value.allowedDates) : !1, w = (F) => !i(F), h = (F) => n.value.noDisabledRange ? !cp({ start: F[0], end: F[1] }).some((x) => w(x)) : !0, k = (F) => {
    if (F) {
      const x = Me(F);
      return x >= +e.yearRange[0] && x <= e.yearRange[1];
    }
    return !0;
  }, D = (F, x) => !!(Array.isArray(F) && F[x] && (n.value.maxRange || n.value.minRange) && k(F[x])), T = (F, x, V = 0) => {
    if (D(x, V) && k(F)) {
      const v = ip(F, x[V]), J = Rp(x[V], F), le = J.length === 1 ? 0 : J.filter((_e) => w(_e)).length, me = Math.abs(v) - (n.value.minMaxRawRange ? 0 : le);
      if (n.value.minRange && n.value.maxRange)
        return me >= +n.value.minRange && me <= +n.value.maxRange;
      if (n.value.minRange) return me >= +n.value.minRange;
      if (n.value.maxRange) return me <= +n.value.maxRange;
    }
    return !0;
  }, m = () => !e.enableTimePicker || e.monthPicker || e.yearPicker || e.ignoreTimeValidation, b = (F) => Array.isArray(F) ? [F[0] ? hl(F[0]) : null, F[1] ? hl(F[1]) : null] : hl(F), W = (F, x, V) => F.find(
    (v) => +v.hours === qn(x) && v.minutes === "*" ? !0 : +v.minutes === fr(x) && +v.hours === qn(x)
  ) && V, U = (F, x, V) => {
    const [v, J] = F, [le, me] = x;
    return !W(v, le, V) && !W(J, me, V) && V;
  }, A = (F, x) => {
    const V = Array.isArray(x) ? x : [x];
    return Array.isArray(e.disabledTimes) ? Array.isArray(e.disabledTimes[0]) ? U(e.disabledTimes, V, F) : !V.some((v) => W(e.disabledTimes, v, F)) : F;
  }, R = (F, x) => {
    const V = Array.isArray(x) ? [$r(x[0]), x[1] ? $r(x[1]) : void 0] : $r(x), v = !e.disabledTimes(V);
    return F && v;
  }, L = (F, x) => e.disabledTimes ? Array.isArray(e.disabledTimes) ? A(x, F) : R(x, F) : x, H = (F) => {
    let x = !0;
    if (!F || m()) return !0;
    const V = !r.value.minDate && !r.value.maxDate ? b(F) : F;
    return (e.maxTime || r.value.maxDate) && (x = kc(
      e.maxTime,
      r.value.maxDate,
      "max",
      Tt(V),
      x
    )), (e.minTime || r.value.minDate) && (x = kc(
      e.minTime,
      r.value.minDate,
      "min",
      Tt(V),
      x
    )), L(F, x);
  }, $ = (F) => {
    if (!e.monthPicker) return !0;
    let x = !0;
    const V = ie(fn(F));
    if (r.value.minDate && r.value.maxDate) {
      const v = ie(fn(r.value.minDate)), J = ie(fn(r.value.maxDate));
      return pt(V, v) && ut(V, J) || Ie(V, v) || Ie(V, J);
    }
    if (r.value.minDate) {
      const v = ie(fn(r.value.minDate));
      x = pt(V, v) || Ie(V, v);
    }
    if (r.value.maxDate) {
      const v = ie(fn(r.value.maxDate));
      x = ut(V, v) || Ie(V, v);
    }
    return x;
  }, M = oe(() => (F) => !e.enableTimePicker || e.ignoreTimeValidation ? !0 : H(F)), X = oe(() => (F) => e.monthPicker ? Array.isArray(F) && (n.value.enabled || a.value.enabled) ? !F.filter((x) => !$(x)).length : $(F) : !0);
  return {
    isDisabled: w,
    validateDate: i,
    validateMonthYearInRange: p,
    isDateRangeAllowed: h,
    checkMinMaxRange: T,
    isValidTime: H,
    isTimeValid: M,
    isMonthValid: X
  };
}, No = () => {
  const e = oe(() => (r, a) => r == null ? void 0 : r.includes(a)), t = oe(() => (r, a) => r.count ? r.solo ? !0 : a === 0 : !0), n = oe(() => (r, a) => r.count ? r.solo ? !0 : a === r.count - 1 : !0);
  return { hideNavigationButtons: e, showLeftIcon: t, showRightIcon: n };
}, hT = (e, t, n) => {
  const r = /* @__PURE__ */ se(0), a = /* @__PURE__ */ zn({
    [Nr.timePicker]: !e.enableTimePicker || e.timePicker || e.monthPicker,
    [Nr.calendar]: !1,
    [Nr.header]: !1
  }), s = oe(() => e.monthPicker || e.timePicker), o = (d) => {
    var p;
    if ((p = e.flow) != null && p.length) {
      if (!d && s.value) return u();
      a[d] = !0, Object.keys(a).filter((y) => !a[y]).length || u();
    }
  }, l = () => {
    var d, p;
    (d = e.flow) != null && d.length && r.value !== -1 && (r.value += 1, t("flow-step", r.value), u()), ((p = e.flow) == null ? void 0 : p.length) === r.value && Et().then(() => i());
  }, i = () => {
    r.value = -1;
  }, c = (d, p, ...y) => {
    var w, h;
    e.flow[r.value] === d && n.value && ((h = (w = n.value)[p]) == null || h.call(w, ...y));
  }, u = (d = 0) => {
    d && (r.value += d), c(Nt.month, "toggleMonthPicker", !0), c(Nt.year, "toggleYearPicker", !0), c(Nt.calendar, "toggleTimePicker", !1, !0), c(Nt.time, "toggleTimePicker", !0, !0);
    const p = e.flow[r.value];
    (p === Nt.hours || p === Nt.minutes || p === Nt.seconds) && c(p, "toggleTimePicker", !0, !0, p);
  };
  return { childMount: o, updateFlowStep: l, resetFlow: i, handleFlow: u, flowStep: r };
}, yT = {
  key: 1,
  class: "dp__input_wrap"
}, vT = ["id", "name", "inputmode", "placeholder", "disabled", "readonly", "required", "value", "autocomplete", "aria-label", "aria-disabled", "aria-invalid"], gT = {
  key: 2,
  class: "dp__clear_icon"
}, bT = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "DatepickerInput",
  props: {
    isMenuOpen: { type: Boolean, default: !1 },
    inputValue: { type: String, default: "" },
    ...Do
  },
  emits: [
    "clear",
    "open",
    "update:input-value",
    "set-input-date",
    "close",
    "select-date",
    "set-empty-date",
    "toggle",
    "focus-prev",
    "focus",
    "blur",
    "real-blur"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, {
      defaultedTextInput: s,
      defaultedAriaLabels: o,
      defaultedInline: l,
      defaultedConfig: i,
      defaultedRange: c,
      defaultedMultiDates: u,
      defaultedUI: d,
      getDefaultPattern: p,
      getDefaultStartTime: y
    } = lt(a), { checkMinMaxRange: w } = mr(a), h = /* @__PURE__ */ se(), k = /* @__PURE__ */ se(null), D = /* @__PURE__ */ se(!1), T = /* @__PURE__ */ se(!1), m = oe(
      () => ({
        dp__pointer: !a.disabled && !a.readonly && !s.value.enabled,
        dp__disabled: a.disabled,
        dp__input_readonly: !s.value.enabled,
        dp__input: !0,
        dp__input_icon_pad: !a.hideInputIcon,
        dp__input_valid: !!a.state,
        dp__input_invalid: a.state === !1,
        dp__input_focus: D.value || a.isMenuOpen,
        dp__input_reg: !s.value.enabled,
        [a.inputClassName]: !!a.inputClassName,
        ...d.value.input ?? {}
      })
    ), b = () => {
      r("set-input-date", null), a.clearable && a.autoApply && (r("set-empty-date"), h.value = null);
    }, W = (v) => {
      const J = y();
      return R1(
        v,
        s.value.format ?? p(),
        J ?? Cp({}, a.enableSeconds),
        a.inputValue,
        T.value,
        a.formatLocale
      );
    }, U = (v) => {
      const { rangeSeparator: J } = s.value, [le, me] = v.split(`${J}`);
      if (le) {
        const _e = W(le.trim()), B = me ? W(me.trim()) : null;
        if (la(_e, B)) return;
        const te = _e && B ? [_e, B] : [_e];
        w(B, te, 0) && (h.value = _e ? te : null);
      }
    }, A = () => {
      T.value = !0;
    }, R = (v) => {
      if (c.value.enabled)
        U(v);
      else if (u.value.enabled) {
        const J = v.split(";");
        h.value = J.map((le) => W(le.trim())).filter((le) => le);
      } else
        h.value = W(v);
    }, L = (v) => {
      var J;
      const le = typeof v == "string" ? v : (J = v.target) == null ? void 0 : J.value;
      le !== "" ? (s.value.openMenu && !a.isMenuOpen && r("open"), R(le), r("set-input-date", h.value)) : b(), T.value = !1, r("update:input-value", le);
    }, H = (v) => {
      s.value.enabled ? (R(v.target.value), s.value.enterSubmit && zl(h.value) && a.inputValue !== "" ? (r("set-input-date", h.value, !0), h.value = null) : s.value.enterSubmit && a.inputValue === "" && (h.value = null, r("clear"))) : X(v);
    }, $ = (v) => {
      s.value.enabled && s.value.tabSubmit && R(v.target.value), s.value.tabSubmit && zl(h.value) && a.inputValue !== "" ? (r("set-input-date", h.value, !0, !0), h.value = null) : s.value.tabSubmit && a.inputValue === "" && (h.value = null, r("clear", !0));
    }, M = () => {
      D.value = !0, r("focus"), Et().then(() => {
        var v;
        s.value.enabled && s.value.selectOnFocus && ((v = k.value) == null || v.select());
      });
    }, X = (v) => {
      v.preventDefault(), or(v, i.value, !0), s.value.enabled && s.value.openMenu && !l.value.input && !a.isMenuOpen ? r("open") : s.value.enabled || r("toggle");
    }, F = () => {
      r("real-blur"), D.value = !1, (!a.isMenuOpen || l.value.enabled && l.value.input) && r("blur"), a.autoApply && s.value.enabled && h.value && !a.isMenuOpen && (r("set-input-date", h.value), r("select-date"), h.value = null);
    }, x = (v) => {
      or(v, i.value, !0), r("clear");
    }, V = (v) => {
      if (v.key === "Tab" && $(v), v.key === "Enter" && H(v), !s.value.enabled) {
        if (v.code === "Tab") return;
        v.preventDefault();
      }
    };
    return t({
      focusInput: () => {
        var v;
        (v = k.value) == null || v.focus({ preventScroll: !0 });
      },
      setParsedDate: (v) => {
        h.value = v;
      }
    }), (v, J) => {
      var le;
      return Y(), Z("div", { onClick: X }, [
        v.$slots.trigger && !v.$slots["dp-input"] && !E(l).enabled ? we(v.$slots, "trigger", { key: 0 }) : ae("", !0),
        !v.$slots.trigger && (!E(l).enabled || E(l).input) ? (Y(), Z("div", yT, [
          v.$slots["dp-input"] && !v.$slots.trigger && (!E(l).enabled || E(l).enabled && E(l).input) ? we(v.$slots, "dp-input", {
            key: 0,
            value: e.inputValue,
            isMenuOpen: e.isMenuOpen,
            onInput: L,
            onEnter: H,
            onTab: $,
            onClear: x,
            onBlur: F,
            onKeypress: V,
            onPaste: A,
            onFocus: M,
            openMenu: () => v.$emit("open"),
            closeMenu: () => v.$emit("close"),
            toggleMenu: () => v.$emit("toggle")
          }) : ae("", !0),
          v.$slots["dp-input"] ? ae("", !0) : (Y(), Z("input", {
            key: 1,
            id: v.uid ? `dp-input-${v.uid}` : void 0,
            ref_key: "inputRef",
            ref: k,
            "data-test": "dp-input",
            name: v.name,
            class: Re(m.value),
            inputmode: E(s).enabled ? "text" : "none",
            placeholder: v.placeholder,
            disabled: v.disabled,
            readonly: v.readonly,
            required: v.required,
            value: e.inputValue,
            autocomplete: v.autocomplete,
            "aria-label": (le = E(o)) == null ? void 0 : le.input,
            "aria-disabled": v.disabled || void 0,
            "aria-invalid": v.state === !1 ? !0 : void 0,
            onInput: L,
            onBlur: F,
            onFocus: M,
            onKeypress: V,
            onKeydown: V,
            onPaste: A
          }, null, 42, vT)),
          Se("div", {
            onClick: J[2] || (J[2] = (me) => r("toggle"))
          }, [
            v.$slots["input-icon"] && !v.hideInputIcon ? (Y(), Z("span", {
              key: 0,
              class: "dp__input_icon",
              onClick: J[0] || (J[0] = (me) => r("toggle"))
            }, [
              we(v.$slots, "input-icon")
            ])) : ae("", !0),
            !v.$slots["input-icon"] && !v.hideInputIcon && !v.$slots["dp-input"] ? (Y(), Ee(E(ma), {
              key: 1,
              class: "dp__input_icon dp__input_icons",
              onClick: J[1] || (J[1] = (me) => r("toggle"))
            })) : ae("", !0)
          ]),
          v.$slots["clear-icon"] && e.inputValue && v.clearable && !v.disabled && !v.readonly ? (Y(), Z("span", gT, [
            we(v.$slots, "clear-icon", { clear: x })
          ])) : ae("", !0),
          v.clearable && !v.$slots["clear-icon"] && e.inputValue && !v.disabled && !v.readonly ? (Y(), Ee(E(kp), {
            key: 3,
            class: "dp__clear_icon dp__input_icons",
            "data-test": "clear-icon",
            onClick: J[3] || (J[3] = ta((me) => x(me), ["prevent"]))
          })) : ae("", !0)
        ])) : ae("", !0)
      ]);
    };
  }
}), wT = typeof window < "u" ? window : void 0, _l = () => {
}, _T = (e) => Jl() ? (Hc(e), !0) : !1, xT = (e, t, n, r) => {
  if (!e) return _l;
  let a = _l;
  const s = ze(
    () => E(e),
    (l) => {
      a(), l && (l.addEventListener(t, n, r), a = () => {
        l.removeEventListener(t, n, r), a = _l;
      });
    },
    { immediate: !0, flush: "post" }
  ), o = () => {
    s(), a();
  };
  return _T(o), o;
}, TT = (e, t, n, r = {}) => {
  const { window: a = wT, event: s = "pointerdown" } = r;
  return a ? xT(a, s, (o) => {
    const l = gt(e), i = gt(t);
    !l || !i || l === o.target || o.composedPath().includes(l) || o.composedPath().includes(i) || n(o);
  }, { passive: !0 }) : void 0;
}, ST = /* @__PURE__ */ Dt({
  compatConfig: {
    MODE: 3
  },
  __name: "VueDatePicker",
  props: {
    ...Do
  },
  emits: [
    "update:model-value",
    "update:model-timezone-value",
    "text-submit",
    "closed",
    "cleared",
    "open",
    "focus",
    "blur",
    "internal-model-change",
    "recalculate-position",
    "flow-step",
    "update-month-year",
    "invalid-select",
    "invalid-fixed-range",
    "tooltip-open",
    "tooltip-close",
    "time-picker-open",
    "time-picker-close",
    "am-pm-change",
    "range-start",
    "range-end",
    "date-update",
    "invalid-date",
    "overlay-toggle"
  ],
  setup(e, { expose: t, emit: n }) {
    const r = n, a = e, s = jr(), o = /* @__PURE__ */ se(!1), l = /* @__PURE__ */ Ya(a, "modelValue"), i = /* @__PURE__ */ Ya(a, "timezone"), c = /* @__PURE__ */ se(null), u = /* @__PURE__ */ se(null), d = /* @__PURE__ */ se(null), p = /* @__PURE__ */ se(!1), y = /* @__PURE__ */ se(null), w = /* @__PURE__ */ se(!1), h = /* @__PURE__ */ se(!1), k = /* @__PURE__ */ se(!1), D = /* @__PURE__ */ se(!1), { setMenuFocused: T, setShiftKey: m } = Lp(), { clearArrowNav: b } = pr(), { validateDate: W, isValidTime: U } = mr(a), {
      defaultedTransitions: A,
      defaultedTextInput: R,
      defaultedInline: L,
      defaultedConfig: H,
      defaultedRange: $,
      defaultedMultiDates: M
    } = lt(a), { menuTransition: X, showTransition: F } = fs(A);
    _t(() => {
      Q(a.modelValue), Et().then(() => {
        if (!L.value.enabled) {
          const ee = _e(y.value);
          ee == null || ee.addEventListener("scroll", N), window == null || window.addEventListener("resize", C);
        }
      }), L.value.enabled && (o.value = !0), window == null || window.addEventListener("keyup", re), window == null || window.addEventListener("keydown", P);
    }), as(() => {
      if (!L.value.enabled) {
        const ee = _e(y.value);
        ee == null || ee.removeEventListener("scroll", N), window == null || window.removeEventListener("resize", C);
      }
      window == null || window.removeEventListener("keyup", re), window == null || window.removeEventListener("keydown", P);
    });
    const x = Qt(s, "all", a.presetDates), V = Qt(s, "input");
    ze(
      [l, i],
      () => {
        Q(l.value);
      },
      { deep: !0 }
    );
    const { openOnTop: v, menuStyle: J, xCorrect: le, setMenuPosition: me, getScrollableParent: _e, shadowRender: B } = dT({
      menuRef: c,
      menuRefInner: u,
      inputRef: d,
      pickerWrapperRef: y,
      inline: L,
      emit: r,
      props: a,
      slots: s
    }), {
      inputValue: te,
      internalModelValue: _,
      parseExternalModelValue: Q,
      emitModelValue: fe,
      formatInputValue: I,
      checkBeforeEmit: ve
    } = nx(r, a, p), Pe = oe(
      () => ({
        dp__main: !0,
        dp__theme_dark: a.dark,
        dp__theme_light: !a.dark,
        dp__flex_display: L.value.enabled,
        "dp--flex-display-collapsed": k.value,
        dp__flex_display_with_input: L.value.input
      })
    ), G = oe(() => a.dark ? "dp__theme_dark" : "dp__theme_light"), g = oe(() => a.teleport ? {
      to: typeof a.teleport == "boolean" ? "body" : a.teleport,
      disabled: !a.teleport || L.value.enabled
    } : {}), f = oe(() => ({ class: "dp__outer_menu_wrap" })), S = oe(() => L.value.enabled && (a.timePicker || a.monthPicker || a.yearPicker || a.quarterPicker)), j = () => {
      var ee, ye;
      return (ye = (ee = d.value) == null ? void 0 : ee.$el) == null ? void 0 : ye.getBoundingClientRect();
    }, N = () => {
      o.value && (H.value.closeOnScroll ? Ae() : me());
    }, C = () => {
      var ee;
      o.value && me();
      const ye = (ee = u.value) == null ? void 0 : ee.$el.getBoundingClientRect().width;
      k.value = document.body.offsetWidth <= ye;
    }, re = (ee) => {
      ee.key === "Tab" && !L.value.enabled && !a.teleport && H.value.tabOutClosesMenu && (y.value.contains(document.activeElement) || Ae()), h.value = ee.shiftKey;
    }, P = (ee) => {
      h.value = ee.shiftKey;
    }, q = () => {
      !a.disabled && !a.readonly && (B(Mc, a), me(!1), o.value = !0, o.value && r("open"), o.value || Ce(), Q(a.modelValue));
    }, z = () => {
      var ee;
      te.value = "", Ce(), (ee = d.value) == null || ee.setParsedDate(null), r("update:model-value", null), r("update:model-timezone-value", null), r("cleared"), H.value.closeOnClearValue && Ae();
    }, ue = () => {
      const ee = _.value;
      return !ee || !Array.isArray(ee) && W(ee) ? !0 : Array.isArray(ee) ? M.value.enabled || ee.length === 2 && W(ee[0]) && W(ee[1]) ? !0 : $.value.partialRange && !a.timePicker ? W(ee[0]) : !1 : !1;
    }, de = () => {
      ve() && ue() ? (fe(), Ae()) : r("invalid-select", _.value);
    }, ne = (ee) => {
      ce(), fe(), H.value.closeOnAutoApply && !ee && Ae();
    }, ce = () => {
      d.value && R.value.enabled && d.value.setParsedDate(_.value);
    }, xe = (ee = !1) => {
      a.autoApply && U(_.value) && ue() && ($.value.enabled && Array.isArray(_.value) ? ($.value.partialRange || _.value.length === 2) && ne(ee) : ne(ee));
    }, Ce = () => {
      R.value.enabled || (_.value = null);
    }, Ae = () => {
      L.value.enabled || (o.value && (o.value = !1, le.value = !1, T(!1), m(!1), b(), r("closed"), te.value && Q(l.value)), Ce(), r("blur"));
    }, qe = (ee, ye, ge = !1) => {
      if (!ee) {
        _.value = null;
        return;
      }
      const Vt = Array.isArray(ee) ? !ee.some((hr) => !W(hr)) : W(ee), nn = U(ee);
      Vt && nn && (D.value = !0, _.value = ee, ye && (w.value = ge, de(), r("text-submit")), Et().then(() => {
        D.value = !1;
      }));
    }, at = () => {
      a.autoApply && U(_.value) && fe(), ce();
    }, it = () => o.value ? Ae() : q(), qt = (ee) => {
      _.value = ee;
    }, Jt = () => {
      R.value.enabled && (p.value = !0, I()), r("focus");
    }, Ur = () => {
      if (R.value.enabled && (p.value = !1, Q(a.modelValue), w.value)) {
        const ee = M1(y.value, h.value);
        ee == null || ee.focus();
      }
      r("blur");
    }, kt = (ee) => {
      u.value && u.value.updateMonthYear(0, {
        month: xc(ee.month),
        year: xc(ee.year)
      });
    }, Wt = (ee) => {
      Q(ee ?? a.modelValue);
    }, Yr = (ee, ye) => {
      var ge;
      (ge = u.value) == null || ge.switchView(ee, ye);
    }, K = (ee) => H.value.onClickOutside ? H.value.onClickOutside(ee) : Ae(), he = (ee = 0) => {
      var ye;
      (ye = u.value) == null || ye.handleFlow(ee);
    };
    return TT(c, d, () => K(ue)), t({
      closeMenu: Ae,
      selectDate: de,
      clearValue: z,
      openMenu: q,
      onScroll: N,
      formatInputValue: I,
      // exposed for testing purposes
      updateInternalModelValue: qt,
      // modify internal modelValue
      setMonthYear: kt,
      parseModel: Wt,
      switchView: Yr,
      toggleMenu: it,
      handleFlow: he
    }), (ee, ye) => (Y(), Z("div", {
      ref_key: "pickerWrapperRef",
      ref: y,
      class: Re(Pe.value),
      "data-datepicker-instance": ""
    }, [
      Ke(bT, bt({
        ref_key: "inputRef",
        ref: d,
        "input-value": E(te),
        "onUpdate:inputValue": ye[0] || (ye[0] = (ge) => /* @__PURE__ */ nt(te) ? te.value = ge : null),
        "is-menu-open": o.value
      }, ee.$props, {
        onClear: z,
        onOpen: q,
        onSetInputDate: qe,
        onSetEmptyDate: E(fe),
        onSelectDate: de,
        onToggle: it,
        onClose: Ae,
        onFocus: Jt,
        onBlur: Ur,
        onRealBlur: ye[1] || (ye[1] = (ge) => p.value = !1)
      }), Lt({ _: 2 }, [
        Ye(E(V), (ge, Vt) => ({
          name: ge,
          fn: Ne((nn) => [
            we(ee.$slots, ge, St(Ut(nn)))
          ])
        }))
      ]), 1040, ["input-value", "is-menu-open", "onSetEmptyDate"]),
      (Y(), Ee(wo(ee.teleport ? pd : "div"), St(Ut(g.value)), {
        default: Ne(() => [
          Ke(da, {
            name: E(X)(E(v)),
            css: E(F) && !E(L).enabled
          }, {
            default: Ne(() => [
              o.value ? (Y(), Z("div", bt({
                key: 0,
                ref_key: "dpWrapMenuRef",
                ref: c
              }, f.value, {
                class: { "dp--menu-wrapper": !E(L).enabled },
                style: E(L).enabled ? void 0 : E(J)
              }), [
                Ke(Mc, bt({
                  ref_key: "dpMenuRef",
                  ref: u
                }, ee.$props, {
                  "internal-model-value": E(_),
                  "onUpdate:internalModelValue": ye[2] || (ye[2] = (ge) => /* @__PURE__ */ nt(_) ? _.value = ge : null),
                  class: { [G.value]: !0, "dp--menu-wrapper": ee.teleport },
                  "open-on-top": E(v),
                  "no-overlay-focus": S.value,
                  collapse: k.value,
                  "get-input-rect": j,
                  "is-text-input-date": D.value,
                  onClosePicker: Ae,
                  onSelectDate: de,
                  onAutoApply: xe,
                  onTimeUpdate: at,
                  onFlowStep: ye[3] || (ye[3] = (ge) => ee.$emit("flow-step", ge)),
                  onUpdateMonthYear: ye[4] || (ye[4] = (ge) => ee.$emit("update-month-year", ge)),
                  onInvalidSelect: ye[5] || (ye[5] = (ge) => ee.$emit("invalid-select", E(_))),
                  onAutoApplyInvalid: ye[6] || (ye[6] = (ge) => ee.$emit("invalid-select", ge)),
                  onInvalidFixedRange: ye[7] || (ye[7] = (ge) => ee.$emit("invalid-fixed-range", ge)),
                  onRecalculatePosition: E(me),
                  onTooltipOpen: ye[8] || (ye[8] = (ge) => ee.$emit("tooltip-open", ge)),
                  onTooltipClose: ye[9] || (ye[9] = (ge) => ee.$emit("tooltip-close", ge)),
                  onTimePickerOpen: ye[10] || (ye[10] = (ge) => ee.$emit("time-picker-open", ge)),
                  onTimePickerClose: ye[11] || (ye[11] = (ge) => ee.$emit("time-picker-close", ge)),
                  onAmPmChange: ye[12] || (ye[12] = (ge) => ee.$emit("am-pm-change", ge)),
                  onRangeStart: ye[13] || (ye[13] = (ge) => ee.$emit("range-start", ge)),
                  onRangeEnd: ye[14] || (ye[14] = (ge) => ee.$emit("range-end", ge)),
                  onDateUpdate: ye[15] || (ye[15] = (ge) => ee.$emit("date-update", ge)),
                  onInvalidDate: ye[16] || (ye[16] = (ge) => ee.$emit("invalid-date", ge)),
                  onOverlayToggle: ye[17] || (ye[17] = (ge) => ee.$emit("overlay-toggle", ge))
                }), Lt({ _: 2 }, [
                  Ye(E(x), (ge, Vt) => ({
                    name: ge,
                    fn: Ne((nn) => [
                      we(ee.$slots, ge, St(Ut({ ...nn })))
                    ])
                  }))
                ]), 1040, ["internal-model-value", "class", "open-on-top", "no-overlay-focus", "collapse", "is-text-input-date", "onRecalculatePosition"])
              ], 16)) : ae("", !0)
            ]),
            _: 3
          }, 8, ["name", "css"])
        ]),
        _: 3
      }, 16))
    ], 2));
  }
}), ji = /* @__PURE__ */ (() => {
  const e = ST;
  return e.install = (t) => {
    t.component("Vue3DatePicker", e);
  }, e;
})(), kT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ji
}, Symbol.toStringTag, { value: "Module" }));
Object.entries(kT).forEach(([e, t]) => {
  e !== "default" && (ji[e] = t);
});
const OT = { class: "input" }, PT = ["value"], AT = ["accept"], MT = { key: 5 }, ET = { key: 6 }, DT = {
  __name: "ValueSelector",
  props: /* @__PURE__ */ js({
    mode: {
      type: Object,
      required: !0
    }
  }, {
    selectedValue: {},
    selectedValueModifiers: {},
    dataValue: {},
    dataValueModifiers: {}
  }),
  emits: ["update:selectedValue", "update:dataValue"],
  setup(e) {
    const t = e, n = Us(e, "selectedValue"), r = Us(e, "dataValue"), a = /* @__PURE__ */ se(null);
    function s(D, T = d.value) {
      if (D == null || D === "") return !1;
      const m = Number(D);
      return Number.isFinite(m) && m >= T.rangemin && m <= T.rangemax;
    }
    function o() {
      a.value = r.value;
    }
    function l(D) {
      if (D.key !== "ArrowUp" && D.key !== "ArrowDown") return;
      const T = Number(r.value);
      if (!Number.isFinite(T)) return;
      const m = d.value, b = Number(D.currentTarget.step) || 1, W = T + (D.key === "ArrowUp" ? b : -b);
      s(W, m) || D.preventDefault();
    }
    function i(D) {
      var U, A;
      const T = d.value;
      if (s(r.value, T)) return;
      const m = a.value, b = s(m, T) ? m : Number(T.defaultFloat), W = (A = (U = D.relatedTarget) == null ? void 0 : U.closest) == null ? void 0 : A.call(U, "[data-poris-command]");
      W ? window.confirm(
        "This value is outside the active range. Restore the previous value and continue with the command? Choose Cancel to cancel the command."
      ) || (W.dataset.porisCommandCancelled = "true") : window.alert("This value is outside the active range. The previous value will be restored."), r.value = b;
    }
    const c = /* @__PURE__ */ se(t.mode), u = oe(() => c.value.hasValues ? c.value.valuesNodes : []), d = oe(
      () => n.value || c.value.defaultValue || u.value[0]
    ), p = () => {
      var D;
      return ((D = d.value) == null ? void 0 : D.type) === na;
    }, y = () => {
      var D;
      return ((D = d.value) == null ? void 0 : D.type) === sr;
    }, w = () => {
      var D;
      return ((D = d.value) == null ? void 0 : D.type) === aa;
    }, h = () => {
      var D;
      return ((D = d.value) == null ? void 0 : D.type) === ra;
    }, k = () => {
      var D;
      return ((D = d.value) == null ? void 0 : D.type) === Qs;
    };
    return ze(
      () => t.mode,
      (D) => {
        console.log("watch.mode", D), c.value = D;
      }
    ), ze(u, (D, T) => {
      console.log(`values mode: ${c.value.id}, changed/oldVal:`, D, T);
    }), (D, T) => (Y(), Z("div", OT, [
      u.value.length > 1 ? Vn((Y(), Z("select", {
        key: 0,
        "onUpdate:modelValue": T[0] || (T[0] = (m) => n.value = m),
        class: "active-value-selector"
      }, [
        (Y(!0), Z(Te, null, Ye(u.value, (m) => (Y(), Z("option", {
          key: m.id,
          value: m
        }, Fe(m.name), 9, PT))), 128))
      ], 512)), [
        [Zd, n.value]
      ]) : ae("", !0),
      p() ? Vn((Y(), Z("input", {
        key: 1,
        "onUpdate:modelValue": T[1] || (T[1] = (m) => r.value = m),
        type: "text"
      }, null, 512)), [
        [Nl, r.value]
      ]) : y() ? (Y(), Ee(mw, {
        modelValue: r.value,
        "onUpdate:modelValue": T[2] || (T[2] = (m) => r.value = m),
        step: ".01",
        min: d.value.rangemin,
        max: d.value.rangemax,
        label: d.value.name,
        key: d.value.id,
        onFocus: o,
        onKeydown: l,
        onBlur: i
      }, null, 8, ["modelValue", "min", "max", "label"])) : h() ? (Y(), Ee(E(ji), {
        key: 3,
        modelValue: r.value,
        "onUpdate:modelValue": T[3] || (T[3] = (m) => r.value = m),
        min: d.value.datemin,
        max: d.value.datemax,
        "enable-seconds": "",
        "is-24": ""
      }, null, 8, ["modelValue", "min", "max"])) : w() ? (Y(), Z("input", {
        key: 4,
        type: "file",
        accept: d.value.fileExtension
      }, null, 8, AT)) : k() && u.value.length === 1 ? (Y(), Z("span", MT, Fe(d.value.name), 1)) : d.value ? ae("", !0) : (Y(), Z("span", ET, "No values!")),
      T[4] || (T[4] = hn(" " + Fe(" "), -1))
    ]));
  }
}, RT = /* @__PURE__ */ Mo(DT, [["__scopeId", "data-v-a363cf88"]]), CT = { class: "input-mode-panel" }, NT = { class: "title" }, $T = {
  key: 0,
  class: "command-buttons"
}, IT = ["onClick"], FT = { class: "value-selector" }, LT = {
  __name: "InputSystemPanel",
  props: {
    subsystem: {
      type: Object,
      required: !0
    },
    modes: {
      type: Array,
      required: !0
    },
    mode: {
      type: Object,
      required: !0
    }
  },
  emits: ["command-launched"],
  setup(e, { emit: t }) {
    function n(w) {
      return !w.hasSubsystems && !w.hasRealValues && w.hasValues && w.currentMode.hasValues;
    }
    function r(w) {
      return !w.hasRealValues && !w.currentMode.hasValues && !w.currentMode.hasModes;
    }
    function a(w) {
      return !n(w) && !r(w);
    }
    function s(w, h) {
      return h.length > 1 || n(w) || r(w);
    }
    const o = xi(), l = e, i = t;
    function c(w, h) {
      if (h.currentTarget.dataset.porisCommandCancelled === "true") {
        delete h.currentTarget.dataset.porisCommandCancelled;
        return;
      }
      i("command-launched", {
        systemId: l.subsystem.id,
        systemName: l.subsystem.name,
        commandId: w.id,
        commandName: w.name
      });
    }
    const u = /* @__PURE__ */ se(l.mode), d = /* @__PURE__ */ se(null), p = /* @__PURE__ */ se(null);
    function y(w = null) {
      const h = o.getSystemValue(l.subsystem, u.value, w);
      d.value = h.value, p.value = h.data;
    }
    return y(), ze(
      d,
      (w) => {
        if (w) {
          const h = o.getSystemValue(l.subsystem, u.value, w);
          p.value !== h.data && (p.value = h.data);
        }
      },
      { flush: "sync" }
    ), ze(
      p,
      (w) => {
        d.value && o.setSystemValue(l.subsystem, d.value, w);
      },
      { flush: "sync" }
    ), ze(
      () => o.systemValues[`${l.subsystem.id}`],
      (w) => {
        var h, k;
        w && (((h = d.value) == null ? void 0 : h.id) !== ((k = w.value) == null ? void 0 : k.id) && (d.value = w.value), p.value !== w.data && (p.value = w.data));
      },
      { flush: "sync" }
    ), ze(u, (w) => {
      console.log("watch_input: currentMode.set() mode:", w), y();
    }), ze(
      () => l.mode,
      (w) => {
        console.log("new props.mode:", w), u.value = w;
      }
    ), (w, h) => {
      var k, D;
      return Y(), Z("div", {
        class: Re(["inputsystem-panel", { "has-commands": (k = e.subsystem.commandsNodes) == null ? void 0 : k.length }])
      }, [
        Se("div", CT, [
          Se("span", NT, Fe(e.subsystem.label || e.subsystem.name), 1),
          (D = e.subsystem.commandsNodes) != null && D.length ? (Y(), Z("span", $T, [
            (Y(!0), Z(Te, null, Ye(e.subsystem.commandsNodes, (T) => (Y(), Z("button", {
              key: T.id,
              type: "button",
              "data-poris-command": "",
              onClick: (m) => c(T, m)
            }, Fe(T.label || T.name), 9, IT))), 128))
          ])) : ae("", !0),
          Se("span", FT, [
            s(e.subsystem, e.modes) ? (Y(), Ee(rp, {
              key: 0,
              class: "mode-selector",
              modelValue: u.value,
              "onUpdate:modelValue": h[0] || (h[0] = (T) => u.value = T),
              modes: e.modes
            }, null, 8, ["modelValue", "modes"])) : ae("", !0),
            a(e.subsystem) ? (Y(), Ee(RT, {
              key: 1,
              mode: u.value,
              "selected-value": d.value,
              "onUpdate:selectedValue": h[1] || (h[1] = (T) => d.value = T),
              "data-value": p.value,
              "onUpdate:dataValue": h[2] || (h[2] = (T) => p.value = T)
            }, null, 8, ["mode", "selected-value", "data-value"])) : ae("", !0)
          ])
        ])
      ], 2);
    };
  }
}, Ec = /* @__PURE__ */ Mo(LT, [["__scopeId", "data-v-f082c68b"]]), VT = {
  key: 0,
  class: "subsystem-panel"
}, BT = { class: "subsystem-heading" }, jT = {
  key: 0,
  class: "title"
}, HT = {
  key: 1,
  class: "command-buttons"
}, UT = ["onClick"], YT = {
  key: 0,
  class: "mode-selector"
}, qT = {
  __name: "SubSystemPanel",
  props: {
    system: {
      type: Object,
      required: !1
    }
  },
  emits: ["command-launched"],
  setup(e, { emit: t }) {
    function n(h) {
      return !h.hasRealValues && h.hasValues && h.currentMode.hasValues;
    }
    function r(h) {
      return !h.hasRealValues && !h.currentMode.hasValues && !h.currentMode.hasModes && !h.hasSubsystems;
    }
    function a(h) {
      return !s(h);
      //!s0.hasRealValues && !(s1.hasRealValues || fakeParam(s1)) && !fakeParamWithNoValue(s0)
    }
    function s(h) {
      var k;
      return h.hasRealValues || n(h) || r(h) || !h.hasSubsystems && ((k = h.currentMode) == null ? void 0 : k.hasValues);
    }
    function o(h) {
      return !h.currentMode.hasValues && !h.currentMode.hasModes || h.getValidModes().length > 1;
    }
    function l(h) {
      return h.getValidModes().length > 0 && !h.hasRealValues;
    }
    const i = xi(), c = e, u = t, p = (/* @__PURE__ */ se(c.system)).value;
    p.candidateMode = p.currentMode;
    const y = oe(() => {
      const h = p.currentMode, k = new Set(((h == null ? void 0 : h.modesNodes) || []).map((D) => D.id));
      return (p.subsystemsNodes || []).filter(
        (D) => (D.modesNodes || []).some((T) => k.has(T.id))
      );
    });
    function w(h, k) {
      if (k.currentTarget.dataset.porisCommandCancelled === "true") {
        delete k.currentTarget.dataset.porisCommandCancelled;
        return;
      }
      u("command-launched", {
        systemId: p.id,
        systemName: p.name,
        commandId: h.id,
        commandName: h.name
      });
    }
    return ze(
      () => p.candidateMode,
      () => {
        var h, k;
        Cn(
          `watch.mode. mode ${(h = p.currentMode) == null ? void 0 : h.name}, newMode :${(k = p.candidateMode) == null ? void 0 : k.name}`
        ), p.candidateMode != null && p.candidateMode != p.currentMode && (i.setValidMode(p, p.candidateMode), Cn(`watch result >> ${p.currentMode.name}`));
      }
    ), (h, k) => {
      var T;
      const D = ch("SubSystemPanel", !0);
      return Y(), Z(Te, null, [
        l(E(p)) ? (Y(), Z("div", VT, [
          Se("div", BT, [
            E(p).label != "-" ? (Y(), Z("h3", jT, Fe(E(p).label || E(p).name), 1)) : ae("", !0),
            (T = E(p).commandsNodes) != null && T.length ? (Y(), Z("div", HT, [
              (Y(!0), Z(Te, null, Ye(E(p).commandsNodes, (m) => (Y(), Z("button", {
                key: m.id,
                type: "button",
                "data-poris-command": "",
                onClick: (b) => w(m, b)
              }, Fe(m.label || m.name), 9, UT))), 128))
            ])) : ae("", !0)
          ]),
          o(E(p)) ? (Y(), Z("div", YT, [
            Ke(rp, {
              modelValue: E(p).candidateMode,
              "onUpdate:modelValue": k[0] || (k[0] = (m) => E(p).candidateMode = m),
              modes: E(p).getValidModes()
            }, null, 8, ["modelValue", "modes"])
          ])) : ae("", !0),
          (Y(!0), Z(Te, null, Ye(y.value, (m) => (Y(), Z(Te, {
            key: m.id
          }, [
            a(m) ? (Y(), Ee(D, {
              key: 0,
              system: m,
              onCommandLaunched: k[1] || (k[1] = (b) => u("command-launched", b))
            }, null, 8, ["system"])) : ae("", !0),
            s(m) ? (Y(), Ee(Ec, {
              key: 1,
              subsystem: m,
              modes: m.getValidModes(),
              mode: m.currentMode,
              onCommandLaunched: k[2] || (k[2] = (b) => u("command-launched", b))
            }, null, 8, ["subsystem", "modes", "mode"])) : ae("", !0)
          ], 64))), 128))
        ])) : ae("", !0),
        s(E(p)) ? (Y(), Ee(Ec, {
          key: 1,
          subsystem: E(p),
          modes: E(p).getValidModes(),
          mode: E(p).currentMode,
          onCommandLaunched: k[3] || (k[3] = (m) => u("command-launched", m))
        }, null, 8, ["subsystem", "modes", "mode"])) : ae("", !0)
      ], 64);
    };
  }
}, $o = "";
function WT() {
  return !!$o;
}
function Dc(e, { url: t, csrfToken: n } = {}) {
  const r = t || `${$o}/api/poris/commit`, a = n ? { "X-CSRF-Token": n } : {};
  return rt.post(r, e, { headers: a }).then((s) => s.data);
}
function zT(e) {
  return rt.post(`${$o}/api/poris/command/${e}`, {}).then((t) => t.data);
}
function KT() {
  return rt.get(`${$o}/api/poris/state`).then((e) => e.data);
}
const XT = {
  key: 0,
  class: "loading"
}, JT = {
  key: 1,
  class: "panel"
}, GT = { class: "title" }, QT = {
  key: 0,
  class: "monitor-capsules"
}, ZT = { class: "monitor-name" }, eS = { class: "monitor-value" }, tS = {
  key: 1,
  class: "actions"
}, nS = ["disabled"], rS = ["disabled"], aS = ["disabled"], sS = {
  key: 2,
  class: "status command-message"
}, oS = {
  __name: "ConfigPanelView",
  props: {
    modelPath: {
      type: String
    },
    modelXml: {
      type: String,
      default: ""
    },
    modelData: {
      type: Object,
      default: null
    },
    simulation: {
      type: Boolean,
      default: !1
    },
    compact: {
      type: Boolean,
      default: !1
    },
    commitUrl: {
      type: String,
      default: ""
    },
    csrfToken: {
      type: String,
      default: ""
    },
    initialState: {
      type: Array,
      default: () => []
    }
  },
  emits: ["committed"],
  setup(e, { emit: t }) {
    const n = xi(), r = oe(() => n.isLoading), a = oe(() => n.rootSubsystem), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se(""), l = /* @__PURE__ */ se(""), i = /* @__PURE__ */ se(!1), c = oe(() => !h.simulation && WT()), u = oe(
      () => !h.simulation && (!!h.commitUrl || c.value)
    ), d = "", p = /* @__PURE__ */ se([]), y = oe(
      () => p.value.filter((M) => M.visible)
    );
    let w = null;
    const h = e, k = t;
    function D(M) {
      var x, V, v;
      const X = n.systemValues[`${M.id}`], F = (X == null ? void 0 : X.value) || ((x = M.currentMode) == null ? void 0 : x.defaultValue) || ((v = (V = M.currentMode) == null ? void 0 : V.valuesNodes) == null ? void 0 : v[0]);
      return F ? typeof (X == null ? void 0 : X.data) == "number" ? {
        number: X.data,
        name: F.name,
        id: F.id,
        type: F.type
      } : F.type === "ValueString" || F.type === "ValueFilePath" ? { data: (X == null ? void 0 : X.data) ?? "", name: F.name, id: F.id, type: F.type } : { name: F.name, id: F.id, type: F.type } : null;
    }
    function T(M) {
      return {
        id: M.id,
        name: M.name,
        mode: M.currentMode ? { id: M.currentMode.id, name: M.currentMode.name } : null,
        value: D(M),
        subsystems: (M.subsystemsNodes || []).map(T)
      };
    }
    function m() {
      return {
        root: T(a.value)
      };
    }
    async function b() {
      if (c.value)
        try {
          const M = await KT();
          p.value = (M == null ? void 0 : M.monitors) || [];
        } catch {
          p.value = [];
        }
    }
    async function W(M, X) {
      var F, x;
      s.value = !0, i.value = !1, o.value = "";
      try {
        const V = await M();
        return o.value = X, V;
      } catch (V) {
        i.value = !0, o.value = ((x = (F = V == null ? void 0 : V.response) == null ? void 0 : F.data) == null ? void 0 : x.error) || V.message || String(V);
      } finally {
        s.value = !1;
      }
    }
    async function U() {
      if (!u.value) return;
      const M = await W(
        () => Dc(m(), { url: h.commitUrl, csrfToken: h.csrfToken }),
        "Commit applied to the PORIS runtime"
      );
      M != null && M.state && (n.applyRuntimeState(M.state), k("committed", M));
    }
    function A(M) {
      c.value && W(() => zT(M), `${M} executed`);
    }
    async function R({ systemId: M, systemName: X, commandId: F, commandName: x }) {
      var V;
      if (i.value = !1, h.simulation) {
        l.value = `Simulated: ${X}.${x}`;
        return;
      }
      if (h.commitUrl) {
        const v = await W(
          () => Dc(
            {
              ...m(),
              operations: [{ type: "invoke_command", node_id: M, command_id: F }]
            },
            { url: h.commitUrl, csrfToken: h.csrfToken }
          ),
          `Command ${X}.${x} sent to the PORIS runtime`
        );
        v != null && v.state && (n.applyRuntimeState(v.state), k("committed", v));
        const J = (V = v == null ? void 0 : v.operations) == null ? void 0 : V.find(
          (le) => le.type === "invoke_command"
        );
        J != null && J.accepted ? l.value = `We launched ${X}.${x}` : J && (i.value = !0, o.value = J.reason || "The PORIS command was rejected");
        return;
      }
      l.value = `We launched ${X}.${x}`;
    }
    function L() {
      l.value = "";
    }
    function H() {
      o.value = "", i.value = !1, $();
    }
    function $() {
      h.modelData ? n.loadModelData(h.modelData) : h.modelXml ? n.loadModelXML(h.modelXml) : h.modelPath && n.loadModelURL(h.modelPath);
    }
    return (h.modelData || h.modelXml || h.modelPath) && $(), ze(
      () => n.rootSubsystem,
      (M) => {
        M && h.initialState.length && n.applyRuntimeState(h.initialState);
      },
      { immediate: !0 }
    ), _t(() => {
      b(), c.value && (w = window.setInterval(b, 1e3));
    }), bo(() => {
      w && window.clearInterval(w);
    }), (M, X) => (Y(), Z("div", {
      class: Re(["poris-main", { compact: h.compact }]),
      onClickCapture: L,
      onKeydownCapture: L
    }, [
      r.value ? (Y(), Z("div", XT, [...X[1] || (X[1] = [
        Se("span", { class: "spinner" }, null, -1)
      ])])) : a.value ? (Y(), Z("div", JT, [
        Se("h2", GT, Fe(a.value.name) + " Panel", 1),
        y.value.length ? (Y(), Z("div", QT, [
          (Y(!0), Z(Te, null, Ye(y.value, (F) => (Y(), Z("div", {
            key: F.id,
            class: "monitor-capsule"
          }, [
            Se("span", ZT, Fe(F.label), 1),
            Se("span", eS, Fe(F.value), 1)
          ]))), 128))
        ])) : ae("", !0),
        Ke(qT, {
          system: a.value,
          onCommandLaunched: R
        }, null, 8, ["system"]),
        u.value || c.value ? (Y(), Z("div", tS, [
          u.value ? (Y(), Z("button", {
            key: 0,
            type: "button",
            disabled: s.value,
            onClick: U
          }, Fe(h.commitUrl ? "Commit" : "Commit changes"), 9, nS)) : ae("", !0),
          c.value ? (Y(), Z("button", {
            key: 1,
            type: "button",
            disabled: s.value,
            onClick: H
          }, " Cancel ", 8, rS)) : ae("", !0),
          E(d) ? (Y(), Z("button", {
            key: 2,
            type: "button",
            disabled: s.value,
            onClick: X[0] || (X[0] = (F) => A(E(d)))
          }, Fe(E(d)), 9, aS)) : ae("", !0)
        ])) : ae("", !0),
        l.value ? (Y(), Z("div", sS, Fe(l.value), 1)) : ae("", !0),
        o.value ? (Y(), Z("div", {
          key: 3,
          class: Re(["status", { error: i.value }])
        }, Fe(o.value), 3)) : ae("", !0)
      ])) : ae("", !0)
    ], 34));
  }
}, lS = /* @__PURE__ */ Mo(oS, [["__scopeId", "data-v-7ccc565e"]]);
function MS(e, t, n = {}) {
  const {
    debug: r = !1,
    compact: a = !1,
    commitUrl: s = "",
    csrfToken: o = "",
    initialState: l = [],
    modelXml: i = "",
    modelData: c = null,
    simulation: u = !1,
    onCommit: d
  } = n;
  ow(r);
  const y = Oy(lS, {
    modelPath: e,
    modelXml: i,
    modelData: c,
    simulation: u,
    compact: a,
    commitUrl: s,
    csrfToken: o,
    initialState: l,
    onCommitted: d
  });
  return y.use(My()), y.mount(t), y;
}
export {
  MS as createPorisViewerPanel
};
