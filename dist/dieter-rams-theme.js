/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var _a;
const t$2 = globalThis, e$2 = t$2.ShadowRoot && (void 0 === t$2.ShadyCSS || t$2.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s$2 = Symbol(), o$4 = /* @__PURE__ */ new WeakMap();
let n$3 = class n {
  constructor(t2, e2, o2) {
    if (this._$cssResult$ = true, o2 !== s$2) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t2, this.t = e2;
  }
  get styleSheet() {
    let t2 = this.o;
    const s2 = this.t;
    if (e$2 && void 0 === t2) {
      const e2 = void 0 !== s2 && 1 === s2.length;
      e2 && (t2 = o$4.get(s2)), void 0 === t2 && ((this.o = t2 = new CSSStyleSheet()).replaceSync(this.cssText), e2 && o$4.set(s2, t2));
    }
    return t2;
  }
  toString() {
    return this.cssText;
  }
};
const r$4 = (t2) => new n$3("string" == typeof t2 ? t2 : t2 + "", void 0, s$2), i$3 = (t2, ...e2) => {
  const o2 = 1 === t2.length ? t2[0] : e2.reduce((e3, s2, o3) => e3 + ((t3) => {
    if (true === t3._$cssResult$) return t3.cssText;
    if ("number" == typeof t3) return t3;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t3 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s2) + t2[o3 + 1], t2[0]);
  return new n$3(o2, t2, s$2);
}, S$1 = (s2, o2) => {
  if (e$2) s2.adoptedStyleSheets = o2.map((t2) => t2 instanceof CSSStyleSheet ? t2 : t2.styleSheet);
  else for (const e2 of o2) {
    const o3 = document.createElement("style"), n3 = t$2.litNonce;
    void 0 !== n3 && o3.setAttribute("nonce", n3), o3.textContent = e2.cssText, s2.appendChild(o3);
  }
}, c$2 = e$2 ? (t2) => t2 : (t2) => t2 instanceof CSSStyleSheet ? ((t3) => {
  let e2 = "";
  for (const s2 of t3.cssRules) e2 += s2.cssText;
  return r$4(e2);
})(t2) : t2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: i$2, defineProperty: e$1, getOwnPropertyDescriptor: h$1, getOwnPropertyNames: r$3, getOwnPropertySymbols: o$3, getPrototypeOf: n$2 } = Object, a$1 = globalThis, c$1 = a$1.trustedTypes, l$1 = c$1 ? c$1.emptyScript : "", p$1 = a$1.reactiveElementPolyfillSupport, d$1 = (t2, s2) => t2, u$1 = { toAttribute(t2, s2) {
  switch (s2) {
    case Boolean:
      t2 = t2 ? l$1 : null;
      break;
    case Object:
    case Array:
      t2 = null == t2 ? t2 : JSON.stringify(t2);
  }
  return t2;
}, fromAttribute(t2, s2) {
  let i2 = t2;
  switch (s2) {
    case Boolean:
      i2 = null !== t2;
      break;
    case Number:
      i2 = null === t2 ? null : Number(t2);
      break;
    case Object:
    case Array:
      try {
        i2 = JSON.parse(t2);
      } catch (t3) {
        i2 = null;
      }
  }
  return i2;
} }, f$1 = (t2, s2) => !i$2(t2, s2), b$1 = { attribute: true, type: String, converter: u$1, reflect: false, useDefault: false, hasChanged: f$1 };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), a$1.litPropertyMetadata ?? (a$1.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let y$1 = class y extends HTMLElement {
  static addInitializer(t2) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t2);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t2, s2 = b$1) {
    if (s2.state && (s2.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t2) && ((s2 = Object.create(s2)).wrapped = true), this.elementProperties.set(t2, s2), !s2.noAccessor) {
      const i2 = Symbol(), h2 = this.getPropertyDescriptor(t2, i2, s2);
      void 0 !== h2 && e$1(this.prototype, t2, h2);
    }
  }
  static getPropertyDescriptor(t2, s2, i2) {
    const { get: e2, set: r2 } = h$1(this.prototype, t2) ?? { get() {
      return this[s2];
    }, set(t3) {
      this[s2] = t3;
    } };
    return { get: e2, set(s3) {
      const h2 = e2 == null ? void 0 : e2.call(this);
      r2 == null ? void 0 : r2.call(this, s3), this.requestUpdate(t2, h2, i2);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t2) {
    return this.elementProperties.get(t2) ?? b$1;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d$1("elementProperties"))) return;
    const t2 = n$2(this);
    t2.finalize(), void 0 !== t2.l && (this.l = [...t2.l]), this.elementProperties = new Map(t2.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d$1("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d$1("properties"))) {
      const t3 = this.properties, s2 = [...r$3(t3), ...o$3(t3)];
      for (const i2 of s2) this.createProperty(i2, t3[i2]);
    }
    const t2 = this[Symbol.metadata];
    if (null !== t2) {
      const s2 = litPropertyMetadata.get(t2);
      if (void 0 !== s2) for (const [t3, i2] of s2) this.elementProperties.set(t3, i2);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t3, s2] of this.elementProperties) {
      const i2 = this._$Eu(t3, s2);
      void 0 !== i2 && this._$Eh.set(i2, t3);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s2) {
    const i2 = [];
    if (Array.isArray(s2)) {
      const e2 = new Set(s2.flat(1 / 0).reverse());
      for (const s3 of e2) i2.unshift(c$2(s3));
    } else void 0 !== s2 && i2.push(c$2(s2));
    return i2;
  }
  static _$Eu(t2, s2) {
    const i2 = s2.attribute;
    return false === i2 ? void 0 : "string" == typeof i2 ? i2 : "string" == typeof t2 ? t2.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var _a2;
    this._$ES = new Promise((t2) => this.enableUpdating = t2), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (_a2 = this.constructor.l) == null ? void 0 : _a2.forEach((t2) => t2(this));
  }
  addController(t2) {
    var _a2;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t2), void 0 !== this.renderRoot && this.isConnected && ((_a2 = t2.hostConnected) == null ? void 0 : _a2.call(t2));
  }
  removeController(t2) {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.delete(t2);
  }
  _$E_() {
    const t2 = /* @__PURE__ */ new Map(), s2 = this.constructor.elementProperties;
    for (const i2 of s2.keys()) this.hasOwnProperty(i2) && (t2.set(i2, this[i2]), delete this[i2]);
    t2.size > 0 && (this._$Ep = t2);
  }
  createRenderRoot() {
    const t2 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S$1(t2, this.constructor.elementStyles), t2;
  }
  connectedCallback() {
    var _a2;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t2) => {
      var _a3;
      return (_a3 = t2.hostConnected) == null ? void 0 : _a3.call(t2);
    });
  }
  enableUpdating(t2) {
  }
  disconnectedCallback() {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t2) => {
      var _a3;
      return (_a3 = t2.hostDisconnected) == null ? void 0 : _a3.call(t2);
    });
  }
  attributeChangedCallback(t2, s2, i2) {
    this._$AK(t2, i2);
  }
  _$ET(t2, s2) {
    var _a2;
    const i2 = this.constructor.elementProperties.get(t2), e2 = this.constructor._$Eu(t2, i2);
    if (void 0 !== e2 && true === i2.reflect) {
      const h2 = (void 0 !== ((_a2 = i2.converter) == null ? void 0 : _a2.toAttribute) ? i2.converter : u$1).toAttribute(s2, i2.type);
      this._$Em = t2, null == h2 ? this.removeAttribute(e2) : this.setAttribute(e2, h2), this._$Em = null;
    }
  }
  _$AK(t2, s2) {
    var _a2, _b;
    const i2 = this.constructor, e2 = i2._$Eh.get(t2);
    if (void 0 !== e2 && this._$Em !== e2) {
      const t3 = i2.getPropertyOptions(e2), h2 = "function" == typeof t3.converter ? { fromAttribute: t3.converter } : void 0 !== ((_a2 = t3.converter) == null ? void 0 : _a2.fromAttribute) ? t3.converter : u$1;
      this._$Em = e2;
      const r2 = h2.fromAttribute(s2, t3.type);
      this[e2] = r2 ?? ((_b = this._$Ej) == null ? void 0 : _b.get(e2)) ?? r2, this._$Em = null;
    }
  }
  requestUpdate(t2, s2, i2, e2 = false, h2) {
    var _a2;
    if (void 0 !== t2) {
      const r2 = this.constructor;
      if (false === e2 && (h2 = this[t2]), i2 ?? (i2 = r2.getPropertyOptions(t2)), !((i2.hasChanged ?? f$1)(h2, s2) || i2.useDefault && i2.reflect && h2 === ((_a2 = this._$Ej) == null ? void 0 : _a2.get(t2)) && !this.hasAttribute(r2._$Eu(t2, i2)))) return;
      this.C(t2, s2, i2);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t2, s2, { useDefault: i2, reflect: e2, wrapped: h2 }, r2) {
    i2 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t2) && (this._$Ej.set(t2, r2 ?? s2 ?? this[t2]), true !== h2 || void 0 !== r2) || (this._$AL.has(t2) || (this.hasUpdated || i2 || (s2 = void 0), this._$AL.set(t2, s2)), true === e2 && this._$Em !== t2 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t2));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t3) {
      Promise.reject(t3);
    }
    const t2 = this.scheduleUpdate();
    return null != t2 && await t2, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var _a2;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t4, s3] of this._$Ep) this[t4] = s3;
        this._$Ep = void 0;
      }
      const t3 = this.constructor.elementProperties;
      if (t3.size > 0) for (const [s3, i2] of t3) {
        const { wrapped: t4 } = i2, e2 = this[s3];
        true !== t4 || this._$AL.has(s3) || void 0 === e2 || this.C(s3, void 0, i2, e2);
      }
    }
    let t2 = false;
    const s2 = this._$AL;
    try {
      t2 = this.shouldUpdate(s2), t2 ? (this.willUpdate(s2), (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t3) => {
        var _a3;
        return (_a3 = t3.hostUpdate) == null ? void 0 : _a3.call(t3);
      }), this.update(s2)) : this._$EM();
    } catch (s3) {
      throw t2 = false, this._$EM(), s3;
    }
    t2 && this._$AE(s2);
  }
  willUpdate(t2) {
  }
  _$AE(t2) {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t3) => {
      var _a3;
      return (_a3 = t3.hostUpdated) == null ? void 0 : _a3.call(t3);
    }), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t2)), this.updated(t2);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t2) {
    return true;
  }
  update(t2) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t3) => this._$ET(t3, this[t3]))), this._$EM();
  }
  updated(t2) {
  }
  firstUpdated(t2) {
  }
};
y$1.elementStyles = [], y$1.shadowRootOptions = { mode: "open" }, y$1[d$1("elementProperties")] = /* @__PURE__ */ new Map(), y$1[d$1("finalized")] = /* @__PURE__ */ new Map(), p$1 == null ? void 0 : p$1({ ReactiveElement: y$1 }), (a$1.reactiveElementVersions ?? (a$1.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1 = globalThis, i$1 = (t2) => t2, s$1 = t$1.trustedTypes, e = s$1 ? s$1.createPolicy("lit-html", { createHTML: (t2) => t2 }) : void 0, h = "$lit$", o$2 = `lit$${Math.random().toFixed(9).slice(2)}$`, n$1 = "?" + o$2, r$2 = `<${n$1}>`, l = document, c = () => l.createComment(""), a = (t2) => null === t2 || "object" != typeof t2 && "function" != typeof t2, u = Array.isArray, d = (t2) => u(t2) || "function" == typeof (t2 == null ? void 0 : t2[Symbol.iterator]), f = "[ 	\n\f\r]", v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _ = /-->/g, m = />/g, p = RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), g = /'/g, $ = /"/g, y2 = /^(?:script|style|textarea|title)$/i, x = (t2) => (i2, ...s2) => ({ _$litType$: t2, strings: i2, values: s2 }), b = x(1), w$1 = x(2), E = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), C = /* @__PURE__ */ new WeakMap(), P = l.createTreeWalker(l, 129);
function V(t2, i2) {
  if (!u(t2) || !t2.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e ? e.createHTML(i2) : i2;
}
const N = (t2, i2) => {
  const s2 = t2.length - 1, e2 = [];
  let n3, l2 = 2 === i2 ? "<svg>" : 3 === i2 ? "<math>" : "", c2 = v;
  for (let i3 = 0; i3 < s2; i3++) {
    const s3 = t2[i3];
    let a2, u2, d2 = -1, f2 = 0;
    for (; f2 < s3.length && (c2.lastIndex = f2, u2 = c2.exec(s3), null !== u2); ) f2 = c2.lastIndex, c2 === v ? "!--" === u2[1] ? c2 = _ : void 0 !== u2[1] ? c2 = m : void 0 !== u2[2] ? (y2.test(u2[2]) && (n3 = RegExp("</" + u2[2], "g")), c2 = p) : void 0 !== u2[3] && (c2 = p) : c2 === p ? ">" === u2[0] ? (c2 = n3 ?? v, d2 = -1) : void 0 === u2[1] ? d2 = -2 : (d2 = c2.lastIndex - u2[2].length, a2 = u2[1], c2 = void 0 === u2[3] ? p : '"' === u2[3] ? $ : g) : c2 === $ || c2 === g ? c2 = p : c2 === _ || c2 === m ? c2 = v : (c2 = p, n3 = void 0);
    const x2 = c2 === p && t2[i3 + 1].startsWith("/>") ? " " : "";
    l2 += c2 === v ? s3 + r$2 : d2 >= 0 ? (e2.push(a2), s3.slice(0, d2) + h + s3.slice(d2) + o$2 + x2) : s3 + o$2 + (-2 === d2 ? i3 : x2);
  }
  return [V(t2, l2 + (t2[s2] || "<?>") + (2 === i2 ? "</svg>" : 3 === i2 ? "</math>" : "")), e2];
};
class S {
  constructor({ strings: t2, _$litType$: i2 }, e2) {
    let r2;
    this.parts = [];
    let l2 = 0, a2 = 0;
    const u2 = t2.length - 1, d2 = this.parts, [f2, v2] = N(t2, i2);
    if (this.el = S.createElement(f2, e2), P.currentNode = this.el.content, 2 === i2 || 3 === i2) {
      const t3 = this.el.content.firstChild;
      t3.replaceWith(...t3.childNodes);
    }
    for (; null !== (r2 = P.nextNode()) && d2.length < u2; ) {
      if (1 === r2.nodeType) {
        if (r2.hasAttributes()) for (const t3 of r2.getAttributeNames()) if (t3.endsWith(h)) {
          const i3 = v2[a2++], s2 = r2.getAttribute(t3).split(o$2), e3 = /([.?@])?(.*)/.exec(i3);
          d2.push({ type: 1, index: l2, name: e3[2], strings: s2, ctor: "." === e3[1] ? I : "?" === e3[1] ? L : "@" === e3[1] ? z : H }), r2.removeAttribute(t3);
        } else t3.startsWith(o$2) && (d2.push({ type: 6, index: l2 }), r2.removeAttribute(t3));
        if (y2.test(r2.tagName)) {
          const t3 = r2.textContent.split(o$2), i3 = t3.length - 1;
          if (i3 > 0) {
            r2.textContent = s$1 ? s$1.emptyScript : "";
            for (let s2 = 0; s2 < i3; s2++) r2.append(t3[s2], c()), P.nextNode(), d2.push({ type: 2, index: ++l2 });
            r2.append(t3[i3], c());
          }
        }
      } else if (8 === r2.nodeType) if (r2.data === n$1) d2.push({ type: 2, index: l2 });
      else {
        let t3 = -1;
        for (; -1 !== (t3 = r2.data.indexOf(o$2, t3 + 1)); ) d2.push({ type: 7, index: l2 }), t3 += o$2.length - 1;
      }
      l2++;
    }
  }
  static createElement(t2, i2) {
    const s2 = l.createElement("template");
    return s2.innerHTML = t2, s2;
  }
}
function M(t2, i2, s2 = t2, e2) {
  var _a2, _b;
  if (i2 === E) return i2;
  let h2 = void 0 !== e2 ? (_a2 = s2._$Co) == null ? void 0 : _a2[e2] : s2._$Cl;
  const o2 = a(i2) ? void 0 : i2._$litDirective$;
  return (h2 == null ? void 0 : h2.constructor) !== o2 && ((_b = h2 == null ? void 0 : h2._$AO) == null ? void 0 : _b.call(h2, false), void 0 === o2 ? h2 = void 0 : (h2 = new o2(t2), h2._$AT(t2, s2, e2)), void 0 !== e2 ? (s2._$Co ?? (s2._$Co = []))[e2] = h2 : s2._$Cl = h2), void 0 !== h2 && (i2 = M(t2, h2._$AS(t2, i2.values), h2, e2)), i2;
}
class R {
  constructor(t2, i2) {
    this._$AV = [], this._$AN = void 0, this._$AD = t2, this._$AM = i2;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t2) {
    const { el: { content: i2 }, parts: s2 } = this._$AD, e2 = ((t2 == null ? void 0 : t2.creationScope) ?? l).importNode(i2, true);
    P.currentNode = e2;
    let h2 = P.nextNode(), o2 = 0, n3 = 0, r2 = s2[0];
    for (; void 0 !== r2; ) {
      if (o2 === r2.index) {
        let i3;
        2 === r2.type ? i3 = new k(h2, h2.nextSibling, this, t2) : 1 === r2.type ? i3 = new r2.ctor(h2, r2.name, r2.strings, this, t2) : 6 === r2.type && (i3 = new Z(h2, this, t2)), this._$AV.push(i3), r2 = s2[++n3];
      }
      o2 !== (r2 == null ? void 0 : r2.index) && (h2 = P.nextNode(), o2++);
    }
    return P.currentNode = l, e2;
  }
  p(t2) {
    let i2 = 0;
    for (const s2 of this._$AV) void 0 !== s2 && (void 0 !== s2.strings ? (s2._$AI(t2, s2, i2), i2 += s2.strings.length - 2) : s2._$AI(t2[i2])), i2++;
  }
}
class k {
  get _$AU() {
    var _a2;
    return ((_a2 = this._$AM) == null ? void 0 : _a2._$AU) ?? this._$Cv;
  }
  constructor(t2, i2, s2, e2) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t2, this._$AB = i2, this._$AM = s2, this.options = e2, this._$Cv = (e2 == null ? void 0 : e2.isConnected) ?? true;
  }
  get parentNode() {
    let t2 = this._$AA.parentNode;
    const i2 = this._$AM;
    return void 0 !== i2 && 11 === (t2 == null ? void 0 : t2.nodeType) && (t2 = i2.parentNode), t2;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t2, i2 = this) {
    t2 = M(this, t2, i2), a(t2) ? t2 === A || null == t2 || "" === t2 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t2 !== this._$AH && t2 !== E && this._(t2) : void 0 !== t2._$litType$ ? this.$(t2) : void 0 !== t2.nodeType ? this.T(t2) : d(t2) ? this.k(t2) : this._(t2);
  }
  O(t2) {
    return this._$AA.parentNode.insertBefore(t2, this._$AB);
  }
  T(t2) {
    this._$AH !== t2 && (this._$AR(), this._$AH = this.O(t2));
  }
  _(t2) {
    this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t2 : this.T(l.createTextNode(t2)), this._$AH = t2;
  }
  $(t2) {
    var _a2;
    const { values: i2, _$litType$: s2 } = t2, e2 = "number" == typeof s2 ? this._$AC(t2) : (void 0 === s2.el && (s2.el = S.createElement(V(s2.h, s2.h[0]), this.options)), s2);
    if (((_a2 = this._$AH) == null ? void 0 : _a2._$AD) === e2) this._$AH.p(i2);
    else {
      const t3 = new R(e2, this), s3 = t3.u(this.options);
      t3.p(i2), this.T(s3), this._$AH = t3;
    }
  }
  _$AC(t2) {
    let i2 = C.get(t2.strings);
    return void 0 === i2 && C.set(t2.strings, i2 = new S(t2)), i2;
  }
  k(t2) {
    u(this._$AH) || (this._$AH = [], this._$AR());
    const i2 = this._$AH;
    let s2, e2 = 0;
    for (const h2 of t2) e2 === i2.length ? i2.push(s2 = new k(this.O(c()), this.O(c()), this, this.options)) : s2 = i2[e2], s2._$AI(h2), e2++;
    e2 < i2.length && (this._$AR(s2 && s2._$AB.nextSibling, e2), i2.length = e2);
  }
  _$AR(t2 = this._$AA.nextSibling, s2) {
    var _a2;
    for ((_a2 = this._$AP) == null ? void 0 : _a2.call(this, false, true, s2); t2 !== this._$AB; ) {
      const s3 = i$1(t2).nextSibling;
      i$1(t2).remove(), t2 = s3;
    }
  }
  setConnected(t2) {
    var _a2;
    void 0 === this._$AM && (this._$Cv = t2, (_a2 = this._$AP) == null ? void 0 : _a2.call(this, t2));
  }
}
class H {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t2, i2, s2, e2, h2) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t2, this.name = i2, this._$AM = e2, this.options = h2, s2.length > 2 || "" !== s2[0] || "" !== s2[1] ? (this._$AH = Array(s2.length - 1).fill(new String()), this.strings = s2) : this._$AH = A;
  }
  _$AI(t2, i2 = this, s2, e2) {
    const h2 = this.strings;
    let o2 = false;
    if (void 0 === h2) t2 = M(this, t2, i2, 0), o2 = !a(t2) || t2 !== this._$AH && t2 !== E, o2 && (this._$AH = t2);
    else {
      const e3 = t2;
      let n3, r2;
      for (t2 = h2[0], n3 = 0; n3 < h2.length - 1; n3++) r2 = M(this, e3[s2 + n3], i2, n3), r2 === E && (r2 = this._$AH[n3]), o2 || (o2 = !a(r2) || r2 !== this._$AH[n3]), r2 === A ? t2 = A : t2 !== A && (t2 += (r2 ?? "") + h2[n3 + 1]), this._$AH[n3] = r2;
    }
    o2 && !e2 && this.j(t2);
  }
  j(t2) {
    t2 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t2 ?? "");
  }
}
class I extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t2) {
    this.element[this.name] = t2 === A ? void 0 : t2;
  }
}
class L extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t2) {
    this.element.toggleAttribute(this.name, !!t2 && t2 !== A);
  }
}
class z extends H {
  constructor(t2, i2, s2, e2, h2) {
    super(t2, i2, s2, e2, h2), this.type = 5;
  }
  _$AI(t2, i2 = this) {
    if ((t2 = M(this, t2, i2, 0) ?? A) === E) return;
    const s2 = this._$AH, e2 = t2 === A && s2 !== A || t2.capture !== s2.capture || t2.once !== s2.once || t2.passive !== s2.passive, h2 = t2 !== A && (s2 === A || e2);
    e2 && this.element.removeEventListener(this.name, this, s2), h2 && this.element.addEventListener(this.name, this, t2), this._$AH = t2;
  }
  handleEvent(t2) {
    var _a2;
    "function" == typeof this._$AH ? this._$AH.call(((_a2 = this.options) == null ? void 0 : _a2.host) ?? this.element, t2) : this._$AH.handleEvent(t2);
  }
}
class Z {
  constructor(t2, i2, s2) {
    this.element = t2, this.type = 6, this._$AN = void 0, this._$AM = i2, this.options = s2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t2) {
    M(this, t2);
  }
}
const B = t$1.litHtmlPolyfillSupport;
B == null ? void 0 : B(S, k), (t$1.litHtmlVersions ?? (t$1.litHtmlVersions = [])).push("3.3.3");
const D = (t2, i2, s2) => {
  const e2 = (s2 == null ? void 0 : s2.renderBefore) ?? i2;
  let h2 = e2._$litPart$;
  if (void 0 === h2) {
    const t3 = (s2 == null ? void 0 : s2.renderBefore) ?? null;
    e2._$litPart$ = h2 = new k(i2.insertBefore(c(), t3), t3, void 0, s2 ?? {});
  }
  return h2._$AI(t2), h2;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const s = globalThis;
class i extends y$1 {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a2;
    const t2 = super.createRenderRoot();
    return (_a2 = this.renderOptions).renderBefore ?? (_a2.renderBefore = t2.firstChild), t2;
  }
  update(t2) {
    const r2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t2), this._$Do = D(r2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var _a2;
    super.connectedCallback(), (_a2 = this._$Do) == null ? void 0 : _a2.setConnected(true);
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback(), (_a2 = this._$Do) == null ? void 0 : _a2.setConnected(false);
  }
  render() {
    return E;
  }
}
i._$litElement$ = true, i["finalized"] = true, (_a = s.litElementHydrateSupport) == null ? void 0 : _a.call(s, { LitElement: i });
const o$1 = s.litElementPolyfillSupport;
o$1 == null ? void 0 : o$1({ LitElement: i });
(s.litElementVersions ?? (s.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t = (t2) => (e2, o2) => {
  void 0 !== o2 ? o2.addInitializer(() => {
    customElements.define(t2, e2);
  }) : customElements.define(t2, e2);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const o = { attribute: true, type: String, converter: u$1, reflect: false, hasChanged: f$1 }, r$1 = (t2 = o, e2, r2) => {
  const { kind: n3, metadata: i2 } = r2;
  let s2 = globalThis.litPropertyMetadata.get(i2);
  if (void 0 === s2 && globalThis.litPropertyMetadata.set(i2, s2 = /* @__PURE__ */ new Map()), "setter" === n3 && ((t2 = Object.create(t2)).wrapped = true), s2.set(r2.name, t2), "accessor" === n3) {
    const { name: o2 } = r2;
    return { set(r3) {
      const n4 = e2.get.call(this);
      e2.set.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    }, init(e3) {
      return void 0 !== e3 && this.C(o2, void 0, t2, e3), e3;
    } };
  }
  if ("setter" === n3) {
    const { name: o2 } = r2;
    return function(r3) {
      const n4 = this[o2];
      e2.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    };
  }
  throw Error("Unsupported decorator location: " + n3);
};
function n2(t2) {
  return (e2, o2) => "object" == typeof o2 ? r$1(t2, e2, o2) : ((t3, e3, o3) => {
    const r2 = e3.hasOwnProperty(o3);
    return e3.constructor.createProperty(o3, t3), r2 ? Object.getOwnPropertyDescriptor(e3, o3) : void 0;
  })(t2, e2, o2);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function r(r2) {
  return n2({ ...r2, state: true, attribute: false });
}
var __defProp$9 = Object.defineProperty;
var __decorateClass$e = (decorators, target, key, kind) => {
  var result = void 0;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(target, key, result) || result;
  if (result) __defProp$9(target, key, result);
  return result;
};
function cssColour(v2) {
  if (Array.isArray(v2) && v2.length >= 3) return `rgb(${v2[0]}, ${v2[1]}, ${v2[2]})`;
  return typeof v2 === "string" && v2.trim() ? v2.trim() : void 0;
}
class Piece extends i {
  constructor() {
    super(...arguments);
    this.defaultFrame = "none";
    this.hostFrame = true;
    this.minRows = false;
    this.honourRows = false;
    this.lastRows = 0;
  }
  setConfig(config) {
    this.config = config;
  }
  /** True when this piece handles taps itself, so the panel's own action stays out of the way. */
  actionable() {
    const c2 = this.config;
    return [c2 == null ? void 0 : c2.tap_action, c2 == null ? void 0 : c2.hold_action].some((a2) => a2 && a2.action !== "none");
  }
  /** Pieces that can signal a state override this: a tone fills the piece (see the shared styles). */
  signal() {
    return void 0;
  }
  willUpdate(changed) {
    var _a2, _b;
    const signal = this.signal();
    if (signal) this.setAttribute("signal", signal);
    else this.removeAttribute("signal");
    if (!changed.has("config")) return;
    this.setAttribute("frame", this.hostFrame ? ((_a2 = this.config) == null ? void 0 : _a2.frame) ?? this.defaultFrame : "none");
    this.toggleAttribute("actionable", this.actionable());
    const bg = cssColour((_b = this.config) == null ? void 0 : _b.background);
    this.toggleAttribute("bg", !!bg);
    this.toggleAttribute("faced", !this.hostFrame);
    if (bg) this.style.setProperty("--_bgc", bg);
    else this.style.removeProperty("--_bgc");
    if (this.minRows || this.honourRows && this.rowsSet() !== void 0) {
      const n3 = this.rowsSet() ?? 1;
      const min = `calc(var(--_row) * ${n3} + var(--_gap) * ${n3 - 1})`;
      this.style.minHeight = min;
      this.style.setProperty("--_min", min);
    }
  }
  /** The rows the user gave this card: in the YAML (rows) or in the Layout tab (grid_options). */
  rowsSet() {
    var _a2;
    const c2 = this.config;
    if (typeof (c2 == null ? void 0 : c2.rows) === "number") return c2.rows;
    const g2 = (_a2 = c2 == null ? void 0 : c2.grid_options) == null ? void 0 : _a2.rows;
    return typeof g2 === "number" ? g2 : void 0;
  }
  /** Tell the enclosing panel how many grid rows this piece needs (data-driven height). */
  reportRows(rows) {
    if (rows === this.lastRows) return;
    this.lastRows = rows;
    this.dispatchEvent(new CustomEvent("rams-rows", { detail: { rows }, bubbles: true, composed: true }));
  }
  /** Convert a measured pixel height to grid rows in half-row steps (1, 1.5, 2...), using the row and gap tokens. */
  rowsFor(px) {
    const style = getComputedStyle(this);
    const row = parseFloat(style.getPropertyValue("--_row")) || 56;
    const gap = parseFloat(style.getPropertyValue("--_gap")) || 8;
    const half = (row - gap) / 2;
    return Math.max(1, Math.ceil((px - 0.5 + gap) / (half + gap)) / 2);
  }
  /** Tells HA's Layout tab this card can be resized, and its smallest size. Defaults apply until the user sets a size. */
  getGridOptions() {
    return { columns: 6, rows: this.minRows ? 1 : "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    var _a2;
    return ((_a2 = this.config) == null ? void 0 : _a2.rows) ?? 1;
  }
}
__decorateClass$e([
  n2({ attribute: false })
], Piece.prototype, "hass");
__decorateClass$e([
  n2({ attribute: false })
], Piece.prototype, "config");
var __defProp$8 = Object.defineProperty;
var __decorateClass$d = (decorators, target, key, kind) => {
  var result = void 0;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(target, key, result) || result;
  if (result) __defProp$8(target, key, result);
  return result;
};
const JUDGED = /* @__PURE__ */ new Set(["selected_when", "alert_when"]);
const retarget = (schema, from) => schema.map((f2) => {
  if (f2.schema) return { ...f2, schema: retarget(f2.schema, from) };
  if (f2.name && JUDGED.has(f2.name)) return { ...f2, context: { filter_entity: from } };
  return f2;
});
class RamsFormEditor extends i {
  constructor() {
    super(...arguments);
    this.changed = (e2) => {
      e2.stopPropagation();
      this.config = e2.detail.value;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    };
  }
  setConfig(config) {
    this.config = config;
  }
  render() {
    if (!this.config || !this.hass || !this.form) return A;
    const from = this.config.rules_entity ? "rules_entity" : "entity";
    return b`<ha-form .hass=${this.hass} .data=${this.config} .schema=${retarget(this.form.schema, from)} .computeLabel=${this.form.computeLabel} .computeHelper=${this.form.computeHelper} @value-changed=${this.changed}></ha-form>`;
  }
}
__decorateClass$d([
  n2({ attribute: false })
], RamsFormEditor.prototype, "hass");
__decorateClass$d([
  n2({ attribute: false })
], RamsFormEditor.prototype, "lovelace");
__decorateClass$d([
  n2({ attribute: false })
], RamsFormEditor.prototype, "config");
if (!customElements.get("rams-form-editor")) customElements.define("rams-form-editor", RamsFormEditor);
async function formEditor(form) {
  const el = document.createElement("rams-form-editor");
  el.form = form;
  return el;
}
const TOGGLE = ["light", "switch", "input_boolean", "fan", "scene", "script", "automation", "cover", "lock", "humidifier", "siren", "group"];
function fireAction(node, config, action) {
  var _a2;
  const domain = ((_a2 = config.entity) == null ? void 0 : _a2.split(".")[0]) ?? "";
  const fallback = { action: action === "tap" && TOGGLE.includes(domain) ? "toggle" : "more-info" };
  const given = action === "tap" ? config.tap_action : config.hold_action;
  const full = { ...config, [action === "tap" ? "tap_action" : "hold_action"]: given ?? fallback };
  node.dispatchEvent(new CustomEvent("hass-action", { detail: { config: full, action }, bubbles: true, composed: true }));
}
class Press {
  constructor(node, actions, onTap) {
    this.node = node;
    this.actions = actions;
    this.onTap = onTap;
    this.held = false;
    this.down = () => {
      this.held = false;
      this.timer = window.setTimeout(() => {
        const a2 = this.actions();
        if (!(a2 == null ? void 0 : a2.hold_action) || a2.hold_action.action === "none") return;
        this.held = true;
        fireAction(this.node, a2, "hold");
      }, 500);
    };
    this.up = () => window.clearTimeout(this.timer);
    this.click = () => {
      var _a2;
      const a2 = this.actions();
      const held = this.held;
      this.held = false;
      if (held || !a2) return;
      if ((_a2 = this.onTap) == null ? void 0 : _a2.call(this)) return;
      fireAction(this.node, a2, "tap");
    };
  }
}
const TONES = [
  ["neutral", "Neutral"],
  ["red", "Red"],
  ["orange", "Orange"],
  ["blue", "Blue"],
  ["green", "Green"],
  ["grey", "Grey"]
];
const VALUE_TESTS = [
  ["above", "Above (>)"],
  ["at_least", "At least (≥)"],
  ["below", "Below (<)"],
  ["at_most", "At most (≤)"],
  ["equals", "Equal to"],
  ["not_equals", "Not equal to"],
  ["empty", "Empty"],
  ["not_empty", "Not empty"]
];
const TONE_OPTIONS = TONES.filter(([v2]) => v2 !== "neutral").map(([value, label]) => ({ value, label }));
const TONE_VAR = { red: "var(--_red)", orange: "var(--_orange)", blue: "var(--_blue)", green: "var(--_green)", grey: "var(--_grey)" };
const toneVars = (prefix, prop, over = {}) => r$4(
  Object.entries(TONE_VAR).filter(([tone]) => over[tone] !== null).map(([tone, v2]) => `${prefix}.${tone} { ${prop}: ${over[tone] ?? v2}; }`).join("\n")
);
const stateColoursField = () => ({
  name: "state_colours",
  selector: {
    object: {
      multiple: true,
      label_field: "state",
      fields: {
        state: { label: "State", required: true, selector: { text: {} } },
        tone: { label: "Colour", required: true, selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } }
      }
    }
  }
});
const WARNING_CLASSES = ["problem", "safety", "smoke", "gas", "carbon_monoxide", "moisture", "tamper", "battery", "heat"];
const ACTIVE_STATES = ["on", "open", "playing"];
const EMPTY = ["", "unknown", "unavailable", "none", "[]", "{}"];
const isEmpty = (state) => EMPTY.includes(state.trim().toLowerCase());
const hasValue = (v2) => v2 !== void 0 && v2 !== null && String(v2).trim() !== "";
function matches(state, r2) {
  const t2 = r2.when ?? "above";
  if (t2 === "empty") return isEmpty(state);
  if (t2 === "not_empty") return !isEmpty(state);
  if (!hasValue(r2.value)) return false;
  const n3 = state.trim() === "" ? NaN : Number(state);
  const x2 = Number(r2.value);
  switch (t2) {
    case "above":
      return n3 > x2;
    case "at_least":
      return n3 >= x2;
    case "below":
      return n3 < x2;
    case "at_most":
      return n3 <= x2;
    case "equals":
      return Number.isNaN(n3) || Number.isNaN(x2) ? same(String(r2.value), state) : n3 === x2;
    case "not_equals":
      return Number.isNaN(n3) || Number.isNaN(x2) ? !same(String(r2.value), state) : n3 !== x2;
    default:
      return false;
  }
}
function pickRule(state, rows) {
  if (!(rows == null ? void 0 : rows.length)) return void 0;
  const hit = rows.filter((r2) => matches(state, r2));
  const when = (r2) => r2.when ?? "above";
  const exact = hit.find((r2) => when(r2) === "equals" || when(r2) === "empty");
  if (exact) return exact;
  const up = hit.filter((r2) => when(r2) === "above" || when(r2) === "at_least").sort((a2, b2) => Number(b2.value) - Number(a2.value))[0];
  const down = hit.filter((r2) => when(r2) === "below" || when(r2) === "at_most").sort((a2, b2) => Number(a2.value) - Number(b2.value))[0];
  return up ?? down ?? hit.find((r2) => when(r2) === "not_equals" || when(r2) === "not_empty");
}
const valueRulesField = (label = "Rules on the state") => ({
  name: "value_colours",
  label,
  selector: {
    object: {
      multiple: true,
      label_field: "when",
      description_field: "value",
      fields: {
        when: { label: "When the state is", required: true, selector: { select: { mode: "dropdown", options: VALUE_TESTS.map(([value, l2]) => ({ value, label: l2 })) } } },
        value: { label: "Value", selector: { text: {} } },
        tone: { label: "Colour", required: true, selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } },
        warning: { label: "Also counts as a warning (lamp)", selector: { boolean: {} } }
      }
    }
  }
});
const same = (a2, b2) => (a2 ?? "").trim().toLowerCase() === b2.toLowerCase();
function readState(hass, entity, rules) {
  var _a2, _b, _c;
  const own = entity ? hass == null ? void 0 : hass.states[entity] : void 0;
  const judged = rules.rules_entity ?? entity;
  const e2 = judged ? hass == null ? void 0 : hass.states[judged] : void 0;
  const state = (e2 == null ? void 0 : e2.state) ?? "";
  const auto = !rules.alert_when && !!e2 && judged.startsWith("binary_sensor.") && state === "on" && WARNING_CLASSES.includes(String(e2.attributes.device_class));
  const hit = state ? (_b = (_a2 = rules.state_colours) == null ? void 0 : _a2.find((r2) => same(r2.state, state))) == null ? void 0 : _b.tone : void 0;
  const rule = e2 ? pickRule(state, rules.value_colours) : void 0;
  const byValue = hit ?? (rule == null ? void 0 : rule.tone);
  const alert = auto || !!((_c = rules.alert_when) == null ? void 0 : _c.some((w2) => same(w2, state))) || !!((rule == null ? void 0 : rule.warning) && !hit);
  return {
    state: (own == null ? void 0 : own.state) ?? "",
    alert,
    active: (rules.selected_when ?? ACTIVE_STATES).some((a2) => same(a2, state)) && !(alert && !rules.selected_when),
    signal: byValue && byValue !== "neutral" ? byValue : alert ? "red" : void 0,
    tone: byValue && byValue !== "neutral" ? byValue : void 0
  };
}
function canWarn(hass, entity, rules) {
  var _a2, _b;
  if (((_a2 = rules.alert_when) == null ? void 0 : _a2.length) || ((_b = rules.value_colours) == null ? void 0 : _b.some((r2) => r2.warning))) return true;
  const judged = rules.rules_entity ?? entity;
  const e2 = judged ? hass == null ? void 0 : hass.states[judged] : void 0;
  return !!e2 && judged.startsWith("binary_sensor.") && WARNING_CLASSES.includes(String(e2.attributes.device_class));
}
const tokens = i$3`
  :host {
    --_plate: var(--rams-plate, #f5f4f0);
    --_cap: var(--rams-cap, #e6e3da);
    --_field: var(--rams-field, #eae9e3);
    --_ink: var(--rams-ink, #261201);
    --_ink-on: var(--rams-ink-on, #ffffff);
    --_muted: var(--rams-muted, #736356);
    --_red: var(--rams-red, #c8362b);
    --_orange: var(--rams-orange, #e8801a);
    --_blue: var(--rams-blue, #2f5fa8);
    --_green: var(--rams-green, #3e8e5a);
    --_grey: var(--rams-grey, #8a8a86);
    --_active: var(--rams-active, var(--_orange));
    --_honey: var(--rams-honey, var(--_orange));
    --_alert: var(--rams-alert, var(--_red));
    --_border: var(--rams-border, 1px solid rgba(38, 18, 1, 0.18));
    --_raised: var(--rams-raised, 0 2px 3px rgba(38, 18, 1, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.8));
    --_pressed: var(--rams-pressed, inset 0 2px 3px rgba(38, 18, 1, 0.25));
    --_inset: var(--rams-inset, inset 0 2px 3px rgba(38, 18, 1, 0.12));
    --_radius: var(--rams-radius, 6px);
    /* the corner of a card on the dashboard (a panel, a camera): one radius for all; inside a panel it is the panel's inner radius */
    --_card-radius: var(--rams-card-radius, 17px);
    --_row: var(--rams-row, 56px);
    --_down: var(--rams-down, #cfcbc1);
    --_key-edge: var(--rams-key-edge, rgba(38, 18, 1, 0.35));
    --_cutout: var(--rams-cutout, #17110c);
    --_bezel: var(--rams-bezel, #1e1f20);
    --_cutout-edge: var(--rams-cutout-edge, rgba(255, 255, 255, 0.5));
    --_lens: var(--rams-lens, #b9b3a6);
    --_ring: var(--rams-ring, color-mix(in srgb, var(--_plate) 82%, #000));
    --_slot: var(--rams-slot, #2b2118);
    --_dish: color-mix(in srgb, var(--_cap) 88%, #000);
    --_gap: var(--rams-gap, 8px);
    /* night role: day value makes it invisible */
    --_glow: var(--rams-glow, 0px);
    --_lcd-bg: var(--rams-lcd-bg, var(--_field));
    --_lcd-ink: var(--rams-lcd-ink, var(--rams-ink, #261201));
    --_lcd-muted: color-mix(in srgb, var(--_lcd-ink) 72%, transparent);
    /* the black display: a black field with yellow-green lights, like a vintage radio tuner */
    --_led-bg: var(--rams-led-bg, linear-gradient(180deg, #0a0b08 0%, #12140e 100%));
    --_led-ink: var(--rams-led-ink, #c6e63c);
    /* the light over a barrel (the gauge on a black display): none by day; by night four LEDs above it, like the LCD's backlight (set in the theme) */
    --_barrel-glow: var(--rams-barrel-glow, linear-gradient(transparent, transparent));
    --_barrel-gloss: var(--rams-barrel-gloss, 0.28);
    --_barrel-shade: var(--rams-barrel-shade, transparent);
    font-family: var(--rams-font, "Helvetica Neue", Helvetica, Arial, sans-serif);
    color: var(--_ink);
    display: block;
    height: 100%;
    min-width: 0;
    box-sizing: border-box;
  }
  /* Frame: the piece's own box. The base class reflects config.frame to the host attribute. */
  :host([frame="outline"]),
  :host([frame="recessed"]),
  :host([frame="black"]),
  :host([frame="raised"]) {
    border: var(--_border);
    border-radius: var(--_radius);
    padding: 0 var(--_fpad, var(--_gap));
  }
  /* Your own background on a piece that draws its frame on the host. */
  :host([bg]:not([faced])) { background: var(--_bgc); border-radius: var(--_radius); }
  /* A signalled piece takes the tone as --_sig; the piece itself decides what to fill (the display fills its face). */
  :host([signal="red"]) { --_sig: var(--_alert); }
  :host([signal="orange"]) { --_sig: var(--_orange); }
  :host([signal="blue"]) { --_sig: var(--_blue); }
  :host([signal="green"]) { --_sig: var(--_green); }
  :host([signal="grey"]) { --_sig: var(--_grey); }
  :host([actionable]) { cursor: pointer; }
  :host([frame="recessed"]) { background: var(--_lcd-bg); color: var(--_lcd-ink); --_ink: var(--_lcd-ink); --_muted: var(--_lcd-muted); box-shadow: var(--_inset); }
  :host([frame="raised"]) { background: var(--_cap); box-shadow: var(--_raised); }
  :host([frame="black"]) { background: var(--_led-bg); color: var(--_led-ink); --_ink: var(--_led-ink); --_muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); --_lcd-ink: var(--_led-ink); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.35); text-shadow: 0 0 6px color-mix(in srgb, var(--_led-ink) 40%, transparent); }
`;
const keyStyles = i$3`
  /* The key, its lamp and its name are one group, at the top of whatever room the card has: spare room goes
     below the group, never between the key and its name. One gap (5px) everywhere. */
  .cell { height: 100%; min-height: var(--_min, var(--_row)); box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; min-width: 0; }
  .grp { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; max-width: 100%; }
  .grp.above { flex-direction: column-reverse; }
  .grp.left { flex-direction: row-reverse; }
  .grp.right { flex-direction: row; }
  .stack { flex: none; display: flex; flex-direction: column; align-items: center; gap: 5px; }
  /* beside the key the text lines up with the key itself, not with the lamp above it */
  .grp.left .txt, .grp.right .txt { max-width: 45%; }
  .grp.has-led.left .txt, .grp.has-led.right .txt { margin-top: 13px; }
  .grp.left .txt { text-align: right; } .grp.right .txt { text-align: left; }
  .led.off { visibility: hidden; }
  ${toneVars(".led.on", "--_alert", { red: null })}
  .led { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); }
  .led.on { background: var(--_alert); box-shadow: 0 0 max(var(--_glow), 5px) 1px color-mix(in srgb, var(--_alert) 85%, transparent), inset 0 0 2px rgba(255, 255, 255, 0.6); }
  .txt { flex: none; min-height: 12px; max-width: 100%; box-sizing: border-box; padding: 0 2px; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* the key's room. In a card (.cell) its size is set from the fit, so the group stays compact; in the keypad it fills its grid cell. */
  .cell .keyarea { flex: none; min-height: 0; width: auto; position: relative; align-items: center; }
  /* A square key sits in a black cut-out in the panel. The cut-out is square-cornered (no dips where plates meet) and reaches half a gap past the key at the sides and 3px above and below, so keys side by side
     share one black block: the black between two keys is twice the black round the outside. */
  .plate { position: absolute; top: 0; bottom: 0; left: calc(var(--_gap, 8px) / -2); right: calc(var(--_gap, 8px) / -2); border-radius: 0; background: var(--_cutout); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7), 0 1px 0 var(--_cutout-edge); pointer-events: none; }
  .key.sq { flex: none; border-radius: 3px; margin: auto; }
  .keyarea { flex: 1; min-height: 24px; min-width: 0; width: 100%; display: flex; justify-content: center; container-type: size; }
  .key {
    position: relative; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; padding: 0;
    display: flex; align-items: center; justify-content: center;
    border: 1px solid var(--_key-edge); border-radius: var(--_radius);
    background: linear-gradient(180deg, var(--_cap), color-mix(in srgb, var(--_cap) 92%, #000));
    box-shadow: var(--_raised); color: var(--_ink);
    font: inherit; font-size: 14px; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
  }
  /* down: the key stays in while active */
  .key.down, .key:active { background: var(--_down); box-shadow: var(--_pressed); transform: translateY(1px); }

  /* the dish: a circle on a square key, a pill on a long (n > 1) one. --u is the key's unit square. */
  .key::before {
    content: ""; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
    height: calc(var(--u, 56px) * 0.86); aspect-ratio: 1; border-radius: 50%;
    /* hollow: shaded at the top edge, catching the light at the bottom */
    background: radial-gradient(circle at 50% 80%, color-mix(in srgb, var(--_cap) 78%, #fff) 0%, var(--_dish) 72%);
    box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.3), inset 0 -1px 1px rgba(255, 255, 255, 0.55), 0 1px 0 rgba(255, 255, 255, 0.45);
  }
  .key:not([data-n="1"])::before { width: calc(100% - var(--u) * 0.14); aspect-ratio: auto; border-radius: 999px; }
  .key:not([data-m="1"])::before { height: calc(100% - var(--u) * 0.14); width: calc(var(--u) * 0.86); aspect-ratio: auto; border-radius: 999px; }
  /* text printed on the key sits on a pill-shaped dish */
  .key:has(.legend):not(.round)::before { height: calc(var(--u, 56px) * 0.7); width: calc(100% - 10px); aspect-ratio: auto; border-radius: 999px; }
  .key > * { position: relative; z-index: 1; }
  /* icons scale with the key: --u is the key's height (a wide key is three of them wide) */
  .ico { --mdc-icon-size: max(20px, calc(var(--u, 78px) * 0.4)); flex: none; }
  .ico.tinted { color: var(--t); }
  .key.round .ico { --mdc-icon-size: max(18px, calc(var(--u, 56px) * 0.45)); }
  .key:has(.legend) { flex-direction: column; gap: 2px; }
  .legend { max-width: 86%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; line-height: 1.1; }

  /* wide: the same light cap as the other keys, as a pill three times as wide as high (ends rounded to half its height), like the transport keys of a cassette deck. No dish, no cut-out. It is down, toned and lit like any other key. */
  .key.wide { border-radius: 999px; }
  .key.wide::before { display: none; }
  .key.wide .ico { --mdc-icon-size: max(18px, calc(var(--u, 45px) * 0.55)); }
  .key.wide .legend { font-size: 10px; }

  /* a toned key: the whole key takes the colour */
  .key.filled { --c: var(--t); color: var(--_ink-on); }
  .key.filled:not(.round) { background: linear-gradient(180deg, color-mix(in srgb, var(--c) 92%, #fff), var(--c)); box-shadow: var(--_raised), 0 0 var(--_glow) 1px color-mix(in srgb, var(--c) 45%, transparent); }
  .key.filled:not(.round)::before { background: radial-gradient(circle at 50% 80%, color-mix(in srgb, var(--c) 88%, #fff) 0%, color-mix(in srgb, var(--c) 76%, #000) 75%); }

  /* round: a dome on a dark ring, like a calculator key. Always a circle: the biggest that fits. */
  .key.round {
    --dome: radial-gradient(circle at 38% 28%, color-mix(in srgb, var(--c, var(--_cap)) 78%, #fff) 0%, var(--c, var(--_cap)) 52%, color-mix(in srgb, var(--c, var(--_cap)) 78%, #000) 100%);
    flex: none; align-self: center; width: calc(min(100cqw, 100cqh) - 6px); height: calc(min(100cqw, 100cqh) - 6px); border: 0; border-radius: 50%;
    background: var(--dome);
    box-shadow: 0 0 0 3px var(--_ring), 0 2px 4px rgba(0, 0, 0, 0.35), inset 0 -2px 3px rgba(0, 0, 0, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.45);
  }
  .key.round.filled { box-shadow: 0 0 0 3px var(--_ring), 0 2px 4px rgba(0, 0, 0, 0.35), 0 0 var(--_glow) 1px color-mix(in srgb, var(--c) 55%, transparent), inset 0 -2px 3px rgba(0, 0, 0, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.5); }
  .key.round::before { display: none; }
  .key.round .legend { text-transform: none; letter-spacing: 0; font-size: 11px; font-weight: 500; }
  .key.round.down, .key.round:active { background: var(--dome); filter: brightness(0.88); transform: translateY(1px); }

  ${toneVars("", "--t")}
`;
const LABELS = {
  columns: "Width in panel (grid units)",
  rows: "Height in panel (grid units)",
  selected_when: "Active when",
  alert_when: "Warning when",
  state_colours: "Colour by state",
  value_colours: "Rules on the state",
  rules_entity: "Judge by another entity",
  title_position: "Title position",
  label_position: "Label position",
  labels_position: "Labels position",
  tone: "Key colour",
  icon_tone: "Icon colour",
  adjust_by: "Change a thermostat by",
  light: "Lamp",
  cap: "Knob style",
  order: "Knob order",
  orientation: "Direction",
  lines: "Lines from labels to stops",
  kind: "Show only this type",
  per_row: "Tiles per row",
  player_from: "Play on the player named by",
  players: "Player for each option",
  major: "Thick ticks every",
  interval: "Ticks every",
  step: "Step when set by touch",
  number: "Show the number as well",
  labels: "Numbers on the scale",
  gauges: "Gauges",
  scale_side: "Numbers and ticks",
  reverse: "Reverse the scale",
  centre: "Zero in the centre",
  setpoint: "Setpoint",
  setpoint_value: "Fixed setpoint",
  start_angle: "Start angle",
  end_angle: "End angle",
  source: "What to list",
  list_columns: "Columns in the list",
  only_below: "Batteries: only below (%)",
  exclude_labels: "Leave out entities and devices with these labels",
  exclude_integrations: "Leave out these integrations"
};
const capital = (t2) => t2.charAt(0).toUpperCase() + t2.slice(1);
const computeLabel = (s2) => s2.label ?? LABELS[s2.name] ?? capital(s2.name.replace(/_/g, " "));
const HELPERS = {
  background: "Your own colour for the box (frame or face). Leave empty for the theme's colour. Pick a colour the text stays readable on.",
  light: "The lamp above the key. Automatic shows a lamp only when you set warning states; None shows no lamp and takes no room; the others always show it.",
  frame: "How the box looks. The two displays are for screens: light, or black with yellow-green light.",
  title_position: "Where the title is printed. Default: below.",
  adjust_by: "Thermostats only: a tap changes the target temperature by this much, for example 0.5. For anything else use a tap action.",
  kind: "Optional. Only the items of this kind (for example radio or album); empty shows all.",
  per_row: "How many tiles stand next to each other.",
  options: "Optional. Rename an option, give it an icon, put them in another order or leave one out. Type each option exactly as the entity names it. Left empty: all of the entity's options, as named. To turn on HA scenes instead, leave the entity empty and give each option a scene: the current option is then the scene turned on last.",
  player_from: "Optional. An input_select that says where to play, for example one that names the room to play in. A tapped tile then plays on the player it names; the player above is the fallback.",
  players: "Optional. Which player goes with which option. Left empty, an option is matched by its name: the option Kitchen finds the media player called Kitchen.",
  entities: "Optional, instead of the entity: several at once, for example all your speakers. The dial shows the one that is playing; a touch sets the value on every one of them.",
  scale_side: "Where the numbers and ticks go. Outside: the first half on one side and the second on the other, so two gauges side by side are mirror images.",
  reverse: "Gauge: the lowest value at the top of a vertical scale, or at the right of a horizontal one. Dial: the scale runs the other way round.",
  gauges: "One scale for each entity, each with its own range, ticks and setpoint, side by side (vertical) or one under the other (horizontal), all inside the one frame. A setpoint triangle only shows where you set a setpoint. Touch to set changes only the scale you touch.",
  labels_position: "Above or below a horizontal lever, left or right of a vertical one. A side that does not fit is turned to the nearest that does.",
  setpoint: "Optional. A second entity, for example the heating setpoint: a dark triangle pointing at the scale. A climate entity gives its target temperature.",
  setpoint_value: "A fixed setpoint, used when no setpoint entity is set.",
  rules_entity: "Optional. Judge the rules below by another entity's state, for example a level sensor. The lists below then offer that entity's states.",
  selected_when: "Type a state if it is not listed.",
  alert_when: "Type a state if it is not listed.",
  state_colours: 'Optional. A colour for each state, instead of red for every warning. A state listed here wins over "warning when".',
  value_colours: "Optional. Colour the piece, and optionally light its lamp, by a test on the state: above, at least, below, at most, equal, not equal, empty or not empty. Example: above 0 for a count of problems. Empty means no value, unknown, unavailable, none, [] or {}. Equal and empty win first, then the strictest number test, then not equal and not empty.",
  value: "A fixed value. Used only when no entity is set. The red mark sits at the value; nothing is drawn when there is none.",
  interactive: "A touch sets the value on the entity. While this is on, the tap and hold actions are not used.",
  interval: "Distance between the small tick marks. On an interactive dial it is also the step.",
  major: "Distance between the thick tick marks, counted from the minimum. Empty: only the first and the last.",
  source: "Entities listed below: your own list. Offline devices and Batteries fill themselves: offline lists devices whose entities are all unavailable (name and room); batteries lists battery sensors, lowest first.",
  list_columns: "Rows fill across, then down. Use more than one for a long list such as the batteries.",
  only_below: "Optional. For the battery list: show only batteries below this level, for example 90. Empty shows all.",
  exclude_labels: "Optional. For Offline devices and Batteries: anything carrying one of these labels (on the entity or on its device) is skipped, for example Ignore health.",
  exclude_integrations: "Optional. For Offline devices and Batteries: integration names separated by commas, for example mobile_app.",
  columns: "Only used inside a Rams panel. A standalone card is sized in the Layout tab.",
  rows: "Only used inside a Rams panel. A standalone card is sized in the Layout tab."
};
const computeHelper = (s2) => s2.helper ?? HELPERS[s2.name];
const num$1 = (name, min, max, extra = {}) => ({
  name,
  selector: { number: { min, max, mode: "box", ...extra } }
});
const dropdown = (name, options, extra = {}) => ({
  name,
  ...extra,
  selector: { select: { mode: "dropdown", options: options.map(([value, label]) => ({ value, label })) } }
});
const FRAMES = [["none", "None"], ["outline", "Outline"], ["raised", "Raised plate"], ["recessed", "Display: light"], ["black", "Display: black with yellow-green light"]];
const SIZES$1 = [["small", "Small"], ["medium", "Medium"], ["large", "Large"]];
const layoutFields = (frame = true, background = frame) => [
  {
    type: "expandable",
    name: "",
    title: "Size in panel",
    schema: [{ type: "grid", name: "", schema: [num$1("columns", 1, 24), num$1("rows", 0.5, 24, { step: 0.5 })] }]
  },
  ...frame ? [dropdown("frame", FRAMES)] : [],
  ...background ? [{ name: "background", selector: { color_rgb: {} } }] : []
];
const actionFields = () => [
  { name: "tap_action", selector: { ui_action: {} } },
  { name: "hold_action", selector: { ui_action: {} } }
];
const domainOf = (entity) => entity.split(".")[0];
const num = (v2) => v2 === void 0 || v2 === null || v2 === "" || Number.isNaN(Number(v2)) ? void 0 : Number(v2);
function readNumber(hass, entity, attribute) {
  const e2 = entity ? hass == null ? void 0 : hass.states[entity] : void 0;
  if (!e2) return void 0;
  if (attribute) return num(e2.attributes[attribute]);
  switch (domainOf(e2.entity_id)) {
    case "light": {
      const b2 = num(e2.attributes.brightness);
      return e2.state === "off" ? 0 : b2 === void 0 ? void 0 : Math.round(b2 / 255 * 100);
    }
    case "media_player": {
      const v2 = num(e2.attributes.volume_level);
      return v2 === void 0 ? void 0 : Math.round(v2 * 100);
    }
    case "climate":
      return num(e2.attributes.temperature);
    default:
      return num(e2.state);
  }
}
function formatValue(hass, entity, attribute) {
  const e2 = entity ? hass == null ? void 0 : hass.states[entity] : void 0;
  if (!e2) return "";
  if (attribute) {
    const raw = e2.attributes[attribute];
    return typeof raw === "number" && (hass == null ? void 0 : hass.formatEntityAttributeValue) ? stripUnit(hass.formatEntityAttributeValue(e2, attribute), e2.attributes.unit_of_measurement) : String(raw ?? "");
  }
  if (e2.attributes.device_class === "timestamp" && (hass == null ? void 0 : hass.formatEntityState)) return hass.formatEntityState(e2);
  if ((hass == null ? void 0 : hass.formatEntityState) && e2.state.trim() !== "" && !Number.isNaN(Number(e2.state))) return stripUnit(hass.formatEntityState(e2), e2.attributes.unit_of_measurement);
  return e2.state;
}
function stripUnit(text, unit) {
  return typeof unit === "string" && unit && text.endsWith(unit) ? text.slice(0, -unit.length).trim() : text;
}
function shownNumber(hass, entity, attribute, value, dragging) {
  const derived = !attribute && ["climate", "light", "media_player"].includes(domainOf(entity ?? ""));
  if (!dragging && entity && !derived && (hass == null ? void 0 : hass.states[entity])) {
    const text = formatValue(hass, entity, attribute);
    if (/\d/.test(text)) return text;
  }
  return String(Math.round(value * 10) / 10);
}
function defaultRange(hass, entity) {
  const e2 = entity ? hass == null ? void 0 : hass.states[entity] : void 0;
  const a2 = (e2 == null ? void 0 : e2.attributes) ?? {};
  switch (e2 && domainOf(e2.entity_id)) {
    case "climate":
      return { min: num(a2.min_temp) ?? 7, max: num(a2.max_temp) ?? 35, step: num(a2.target_temp_step) ?? 0.5 };
    case "input_number":
    case "number":
      return { min: num(a2.min) ?? 0, max: num(a2.max) ?? 100, step: num(a2.step) ?? 1 };
    default:
      return { min: 0, max: 100, step: 1 };
  }
}
const decimals = (n3) => {
  const s2 = String(n3);
  const i2 = s2.indexOf(".");
  return i2 < 0 ? 0 : Math.min(8, s2.length - i2 - 1);
};
const clamp = (v2, r2) => {
  const snapped = r2.min + Math.round((v2 - r2.min) / r2.step) * r2.step;
  return +Math.min(r2.max, Math.max(r2.min, snapped)).toFixed(Math.max(decimals(r2.step), decimals(r2.min)));
};
async function writeNumber(hass, entity, value) {
  const entity_id = entity;
  switch (domainOf(entity)) {
    case "light":
      return hass.callService("light", value <= 0 ? "turn_off" : "turn_on", value <= 0 ? { entity_id } : { entity_id, brightness_pct: value });
    case "media_player":
      return hass.callService("media_player", "volume_set", { entity_id, volume_level: value / 100 });
    case "climate":
      return hass.callService("climate", "set_temperature", { entity_id, temperature: value });
    case "input_number":
      return hass.callService("input_number", "set_value", { entity_id, value });
    case "number":
      return hass.callService("number", "set_value", { entity_id, value });
    default:
      throw new Error(`rams: cannot set a number on ${entity}`);
  }
}
function pick(hass, domains, ok = () => true) {
  return Object.values((hass == null ? void 0 : hass.states) ?? {}).find(
    (e2) => domains.includes(e2.entity_id.split(".")[0]) && e2.state !== "unavailable" && e2.state !== "unknown" && ok(e2)
  );
}
const pickAll = (hass, domains, max, ok) => Object.values((hass == null ? void 0 : hass.states) ?? {}).filter((e2) => domains.includes(e2.entity_id.split(".")[0]) && e2.state !== "unavailable" && e2.state !== "unknown" && ((ok == null ? void 0 : ok(e2)) ?? true)).slice(0, max);
const numeric = (e2) => e2.state.trim() !== "" && !Number.isNaN(Number(e2.state));
const BAND = 12;
const vertical = (s2) => s2 === "above" || s2 === "below";
const sideways = (s2) => s2 === "left" || s2 === "right";
function layoutCell(i2) {
  const { width: W, height: H2, gap: G2, shape } = i2;
  const frame = shape === "square" ? i2.frame ?? 3 : 0;
  const text = i2.text === "inside" ? void 0 : i2.text;
  const lamp = i2.lamp;
  const TB = i2.textBand ?? 16;
  const S2 = i2.space ?? 8;
  const LB = 8 + S2;
  const band = (side) => (text === side ? TB : 0) + (lamp === side ? LB : 0);
  const vb = Math.max(band("above"), band("below"));
  const bodyY = vb;
  const bodyH = Math.max(0, H2 - 2 * vb);
  const hb = sideways(lamp) && lamp !== text ? LB : 0;
  let kpx = 0;
  let kpw = W;
  if (sideways(text) && shape === "fill") {
    kpw = Math.max(0, W - Math.min(W * 0.4, (i2.textWidth ?? 0) + S2));
    kpx = text === "left" ? W - kpw : 0;
  } else if (sideways(text)) {
    kpw = Math.min(W, bodyH + 2 * hb);
    kpx = text === "left" ? W - kpw : 0;
  }
  const area = { x: kpx + hb, y: bodyY, w: Math.max(0, kpw - 2 * hb), h: bodyH };
  let key;
  let u2;
  if (shape === "fill") {
    const h2 = i2.objectHeight !== void 0 ? Math.min(area.h, i2.objectHeight) : area.h;
    u2 = h2;
    key = { x: area.x, y: area.y + (area.h - h2) / 2, w: area.w, h: h2 };
  } else if (shape === "wide") {
    u2 = Math.max(0, Math.min(area.h, area.w / 3));
    key = { x: area.x + (area.w - 3 * u2) / 2, y: area.y + (area.h - u2) / 2, w: 3 * u2, h: u2 };
  } else if (shape === "round") {
    u2 = Math.max(0, Math.min(area.w, area.h) - 6);
    key = { x: area.x + (area.w - u2) / 2, y: area.y + (area.h - u2) / 2, w: u2, h: u2 };
  } else {
    const l2 = hb === 0 && text !== "left" ? G2 / 2 : 0;
    const r2 = hb === 0 && text !== "right" ? G2 / 2 : 0;
    const t2 = vb === 0 ? G2 / 2 : 0;
    const room = { x: area.x - l2, y: area.y - t2, w: area.w + l2 + r2, h: area.h + 2 * t2 };
    u2 = Math.max(0, Math.min(room.w, room.h) - 2 * frame);
    key = { x: room.x + (room.w - u2) / 2, y: room.y + (room.h - u2) / 2, w: u2, h: u2 };
  }
  let cut;
  if (shape === "square") {
    const l2 = hb === 0 && text !== "left" ? G2 / 2 : 0;
    const r2 = hb === 0 && text !== "right" ? G2 / 2 : 0;
    const t2 = vb === 0 ? G2 / 2 : 0;
    const room = { x: area.x - l2, y: area.y - t2, w: area.w + l2 + r2, h: area.h + 2 * t2 };
    const fillsW = key.w + 2 * frame >= room.w - 0.5;
    const fillsH = key.h + 2 * frame >= room.h - 0.5;
    const x2 = fillsW ? room.x : key.x - frame;
    const w2 = fillsW ? room.w : key.w + 2 * frame;
    const y3 = fillsH ? room.y : key.y - frame;
    const h2 = fillsH ? room.h : key.h + 2 * frame;
    cut = { x: x2, y: y3, w: w2, h: h2 };
  }
  const obj = { x: key.x - frame, y: key.y - frame, w: key.w + 2 * frame, h: key.h + 2 * frame };
  const cx = obj.x + obj.w / 2;
  const cy = obj.y + obj.h / 2;
  const out = { key, u: u2, cut };
  const edge = shape === "fill" && i2.objectHeight !== void 0 ? obj : area;
  const top = edge.y;
  const bottom = edge.y + edge.h;
  if (lamp) {
    if (lamp === "above") out.lamp = { cx, cy: top - S2 - 4 };
    else if (lamp === "below") out.lamp = { cx, cy: bottom + S2 + 4 };
    else if (lamp === text) out.lamp = { cx: lamp === "left" ? kpx - S2 - 4 : kpx + kpw + S2 + 4, cy };
    else out.lamp = { cx: lamp === "left" ? area.x - S2 - 4 : area.x + area.w + S2 + 4, cy };
  }
  if (text) {
    const lampHere = lamp === text ? LB : 0;
    if (vertical(text)) {
      const y3 = text === "above" ? top - lampHere - TB : bottom + lampHere + (TB - BAND);
      out.text = { x: 0, y: y3, w: W, h: BAND, align: "center" };
    } else if (text === "left") {
      out.text = { x: 0, y: cy - BAND / 2, w: Math.max(0, kpx - lampHere - S2), h: BAND, align: "right" };
    } else {
      const x2 = kpx + kpw + lampHere + S2;
      out.text = { x: x2, y: cy - BAND / 2, w: Math.max(0, W - x2), h: BAND, align: "left" };
    }
  }
  return out;
}
var __defProp$7 = Object.defineProperty;
var __getOwnPropDesc$b = Object.getOwnPropertyDescriptor;
var __decorateClass$c = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$b(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$7(target, key, result);
  return result;
};
const FRAME = 3;
let RamsButton = class extends Piece {
  constructor() {
    super(...arguments);
    this.hostFrame = false;
    this.minRows = true;
    this.press = new Press(this, () => this.config, () => this.step());
  }
  /** Lay the key, lamp and text out by the framework rules whenever the cell changes size. */
  firstUpdated() {
    const cell = this.renderRoot.querySelector(".cell");
    if (!cell) return;
    this.ro = new ResizeObserver(() => this.measure());
    this.ro.observe(cell);
  }
  updated() {
    this.measure();
  }
  measure() {
    const el = this.renderRoot.querySelector(".cell");
    const c2 = this.config;
    if (!el || !c2) return;
    const gap = parseFloat(getComputedStyle(this).getPropertyValue("--_gap")) || 8;
    const name = this.name();
    const pos = c2.label_position ?? "below";
    const next = layoutCell({
      width: el.clientWidth,
      height: el.clientHeight,
      gap,
      shape: c2.shape === "wide" || c2.shape === "round" ? c2.shape : "square",
      text: !name.trim() ? void 0 : pos,
      lamp: this.lampMode(c2) === "off" ? void 0 : c2.light_position ?? "above",
      frame: FRAME,
      textBand: parseFloat(getComputedStyle(this).getPropertyValue("--rams-text-band")) || void 0,
      space: parseFloat(getComputedStyle(this).getPropertyValue("--rams-lamp-space")) || void 0
    });
    if (JSON.stringify(next) !== JSON.stringify(this.cell)) this.cell = next;
  }
  name() {
    var _a2, _b;
    const c2 = this.config;
    return (c2 == null ? void 0 : c2.name) ?? String(((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[(c2 == null ? void 0 : c2.entity) ?? ""]) == null ? void 0 : _b.attributes.friendly_name) ?? "");
  }
  /** Whether the lamp exists at all (off) or is dark or lit. */
  lampMode(c2) {
    const mode = c2.light ?? "auto";
    return mode === "none" || mode === "auto" && !canWarn(this.hass, c2.entity, c2) ? "off" : "on";
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    (_a2 = this.ro) == null ? void 0 : _a2.disconnect();
  }
  /** A key for one of your lights or switches: it stays pressed and lights its lamp while the entity is on. */
  static getStubConfig(hass) {
    const e2 = pick(hass, ["light", "switch"]);
    if (!e2) return { type: "custom:rams-button", name: "Lamp", icon: "mdi:lightbulb-outline", light: "on", columns: 2, rows: 2 };
    return { type: "custom:rams-button", entity: e2.entity_id, icon: e2.entity_id.startsWith("light.") ? "mdi:lightbulb-outline" : "mdi:power", light: "on", columns: 2, rows: 2 };
  }
  static getConfigElement() {
    return formEditor(this.getConfigForm());
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", selector: { entity: {} } },
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        {
          type: "grid",
          name: "",
          schema: [
            dropdown("label_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"], ["inside", "Inside"]]),
            dropdown("shape", [["square", "Square"], ["wide", "Wide"], ["round", "Round"]]),
            dropdown("tone", TONES),
            dropdown("icon_tone", TONES),
            dropdown("light", [["auto", "Automatic: lamp only with warning states"], ["none", "None"], ["alert", "Lit on a warning"], ["on", "Lit while on or selected"], ["both", "Lit while on, or on a warning"]], { label: "Lamp" }),
            dropdown("light_position", [["above", "Above"], ["below", "Below"], ["left", "Left"], ["right", "Right"]], { label: "Lamp position", helper: "On the same side as the label, the lamp sits between the key and the label." })
          ]
        },
        { name: "adjust_by", selector: { number: { step: "any", mode: "box" } } },
        ...layoutFields(false),
        ...actionFields(),
        {
          type: "expandable",
          name: "",
          title: "State rules",
          schema: [
            { name: "rules_entity", selector: { entity: {} } },
            { name: "selected_when", selector: { state: { multiple: true } }, context: { filter_entity: "entity" } },
            { name: "alert_when", selector: { state: { multiple: true } }, context: { filter_entity: "entity" } },
            valueRulesField(),
            stateColoursField()
          ]
        }
      ],
      computeLabel,
      computeHelper
    };
  }
  actionable() {
    var _a2;
    return !!((_a2 = this.config) == null ? void 0 : _a2.entity) || super.actionable();
  }
  /** Climate stepper: the only case that needs more than a perform-action. */
  step() {
    var _a2;
    const c2 = this.config;
    if (!(c2 == null ? void 0 : c2.adjust_by) || !((_a2 = c2.entity) == null ? void 0 : _a2.startsWith("climate.")) || !this.hass) return false;
    const now = readNumber(this.hass, c2.entity);
    if (now !== void 0) void writeNumber(this.hass, c2.entity, clamp(now + c2.adjust_by, defaultRange(this.hass, c2.entity)));
    return true;
  }
  /** Anything that is not round or wide is a square key (an old or unknown shape such as "key" or "tall" included). */
  isSquare() {
    var _a2, _b;
    return ((_a2 = this.config) == null ? void 0 : _a2.shape) !== "round" && ((_b = this.config) == null ? void 0 : _b.shape) !== "wide";
  }
  /** The lamp's classes: hidden, dark, or lit (in the colour a state rule gives it). */
  lamp(view, c2) {
    const mode = c2.light ?? "auto";
    if (mode === "none" || mode === "auto" && !canWarn(this.hass, c2.entity, c2)) return "off";
    const lit = mode === "on" ? view.active : mode === "both" ? view.active || view.alert : view.alert;
    return lit ? `on ${view.signal ?? ""}` : "";
  }
  render() {
    var _a2, _b;
    const c2 = this.config;
    if (!c2) return A;
    const view = readState(this.hass, c2.entity, c2);
    const name = c2.name ?? String(((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity ?? ""]) == null ? void 0 : _b.attributes.friendly_name) ?? "");
    const pos = c2.label_position ?? "below";
    const own = c2.tone && c2.tone !== "neutral" ? c2.tone : "";
    const tone = view.tone ?? own;
    const lamp = this.lamp(view, c2);
    const square = this.isSquare();
    const cls = ["key", square ? "sq" : "", c2.shape === "round" || c2.shape === "wide" ? c2.shape : "", tone ? `filled ${tone}` : "", view.active ? "down" : ""].filter(Boolean).join(" ");
    const L2 = this.cell;
    const box = (b2) => `left:${b2.x}px; top:${b2.y}px; width:${b2.w}px; height:${b2.h}px`;
    const keyStyle = L2 ? `${box(L2.key)}; --u:${L2.u}px` : "visibility:hidden";
    const n3 = c2.shape === "wide" ? 3 : 1;
    return b`<div class="cell">
      ${square && (L2 == null ? void 0 : L2.cut) ? b`<i class="cut" style=${box(L2.cut)}></i>` : A}
      ${lamp === "off" || !(L2 == null ? void 0 : L2.lamp) ? A : b`<i class="led ${lamp}" style="left:${L2.lamp.cx}px; top:${L2.lamp.cy}px"></i>`}
      <button class=${cls} style=${keyStyle} data-n=${n3} data-m="1" aria-label=${name || A} @pointerdown=${this.press.down} @pointerup=${this.press.up} @pointerleave=${this.press.up} @click=${this.press.click}>
        ${c2.icon ? b`<ha-icon class="ico ${c2.icon_tone && c2.icon_tone !== "neutral" ? `tinted ${c2.icon_tone}` : ""}" .icon=${c2.icon}></ha-icon>` : A}
        ${pos === "inside" && name ? b`<span class="legend">${name}</span>` : A}
      </button>
      ${pos === "inside" || !(L2 == null ? void 0 : L2.text) ? A : b`<div class="txt ${L2.text.align}" style=${box(L2.text)}>${name}</div>`}
    </div>`;
  }
};
RamsButton.styles = [
  tokens,
  keyStyles,
  i$3`
      :host { display: block; }
      .cell { position: relative; display: block; }
      .cell > * { position: absolute; box-sizing: border-box; }
      .cut { background: var(--_cutout); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7), 0 1px 0 var(--_cutout-edge); pointer-events: none; }
      .cell > .led { margin: -4px 0 0 -4px; }
      .cell > .txt { padding: 0; min-height: 0; max-width: none; }
      .cell > .txt.left { text-align: left; } .cell > .txt.right { text-align: right; } .cell > .txt.center { text-align: center; }
      .cell > .key.sq { margin: 0; }
      /* a square key stands proud of its cut-out: its underside shows below it, and mostly disappears when pressed */
      .cell > .key.sq { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 3px 0 color-mix(in srgb, var(--_cap) 52%, #000), 0 4px 3px rgba(0, 0, 0, 0.55); transform: translateY(-1px); }
      .cell > .key.sq.down, .cell > .key.sq:active { box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25), 0 1px 0 color-mix(in srgb, var(--_cap) 52%, #000); transform: translateY(1px); }
      .cell > .key.sq.filled { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 3px 0 color-mix(in srgb, var(--c) 55%, #000), 0 4px 3px rgba(0, 0, 0, 0.55); }
    `
];
__decorateClass$c([
  r()
], RamsButton.prototype, "cell", 2);
RamsButton = __decorateClass$c([
  t("rams-button")
], RamsButton);
const faceStyles = i$3`
  :host { display: block; }
  .wrap { height: 100%; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
  /* a title above or below is a 16 px band (4 px space, 12 px line); a hidden copy keeps the same room on the other side */
  .wrap > .ghost { visibility: hidden; pointer-events: none; }
  /* the title comes first in the markup: that is "above" (column) and "left" (row) */
  .wrap.below { flex-direction: column-reverse; }
  .wrap.left { flex-direction: row; align-items: center; }
  .wrap.right { flex-direction: row-reverse; align-items: center; }
  .outer { flex: none; line-height: 12px; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); text-align: center; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .left .outer, .right .outer { max-width: 40%; }
  .face { flex: 1; min-width: 0; min-height: 0; box-sizing: border-box; }
  .left .face, .right .face { align-self: stretch; }
  :host([bg]) .face { background: var(--_bgc); }
  .face.outline, .face.recessed, .face.black, .face.raised { border: var(--_border); border-radius: var(--_radius); padding: 0 var(--_gap); }
  .face.outline { background: transparent; }
  .face.raised { background: var(--_cap); box-shadow: var(--_raised); }
  .face.recessed { background: var(--_lcd-bg); color: var(--_lcd-ink); --_ink: var(--_lcd-ink); --_muted: var(--_lcd-muted); box-shadow: var(--_inset); }
  .face.black { background: var(--_led-bg); color: var(--_led-ink); --_ink: var(--_led-ink); --_muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8); text-shadow: 0 0 6px color-mix(in srgb, var(--_led-ink) 40%, transparent); }
  .face.sig { background: var(--_sig); color: var(--_ink-on); --_ink: var(--_ink-on); --_muted: color-mix(in srgb, var(--_ink-on) 78%, transparent); border-radius: var(--_radius); box-shadow: 0 0 calc(var(--_glow) * 1.5) color-mix(in srgb, var(--_sig) 50%, transparent); }
`;
var __defProp$6 = Object.defineProperty;
var __getOwnPropDesc$a = Object.getOwnPropertyDescriptor;
var __decorateClass$b = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$a(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$6(target, key, result);
  return result;
};
const KNOB = { small: 104, medium: 128, large: 156 };
const BOOLEAN = ["input_boolean", "switch", "light", "fan"];
const MAX_FAN = 150;
const knobStep = (n3, pointer) => {
  if (n3 < 2) return 0;
  return pointer ? Math.min(36, MAX_FAN / (n3 - 1)) : Math.min(60, n3 === 2 ? 90 : MAX_FAN / (n3 - 1));
};
const SIZES = { small: { fs: 9, p: 26, ico: 16 }, medium: { fs: 11, p: 30, ico: 20 }, large: { fs: 14, p: 36, ico: 24 } };
let RamsSelector = class extends Piece {
  constructor() {
    super(...arguments);
    this.hostFrame = false;
    this.minRows = true;
    this.swipeDown = (e2) => {
      this.swipe = { x: e2.clientX, y: e2.clientY, moved: false };
    };
    this.swipeMove = (e2) => {
      const sw = this.swipe;
      if (!sw) return;
      if (!sw.moved && Math.hypot(e2.clientX - sw.x, e2.clientY - sw.y) < 8) return;
      if (!sw.moved) {
        sw.moved = true;
        e2.currentTarget.setPointerCapture(e2.pointerId);
      }
      const i2 = this.nearest(e2.currentTarget, e2);
      if (i2 >= 0 && i2 !== this.dragTo) this.dragTo = i2;
    };
    this.swipeUp = (e2) => {
      const sw = this.swipe;
      this.swipe = void 0;
      if (!(sw == null ? void 0 : sw.moved)) return;
      e2.preventDefault();
      const i2 = this.dragTo;
      if (i2 !== void 0 && i2 !== this.realCurrent()) this.select(this.stops()[i2].option);
      window.clearTimeout(this.dragTimer);
      this.dragTimer = window.setTimeout(() => this.dragTo = void 0, 2e3);
    };
    this.fitKnob = () => {
      var _a2, _b;
      const slot = (_a2 = this.shadowRoot) == null ? void 0 : _a2.querySelector(".kslot");
      if (!slot) return;
      const floor = KNOB[((_b = this.config) == null ? void 0 : _b.size) ?? "small"] * 0.6;
      const set = (name, v2) => this.style.getPropertyValue(name) !== v2 && this.style.setProperty(name, v2);
      const before = this.kpx();
      let e2 = this.knobExtent();
      let k2 = 0;
      for (let round = 0; round < 4; round++) {
        e2 = this.knobExtent();
        k2 = Math.floor(Math.max(floor, Math.min(slot.clientWidth / (e2.maxX - e2.minX), slot.clientHeight / (e2.maxY - e2.minY))));
        set("--_K", `${k2}px`);
      }
      set("--_K", `${k2}px`);
      if (Math.abs(k2 - before) >= 1) this.requestUpdate();
      set("--_dx", `${Math.round(-((e2.minX + e2.maxX) / 2) * k2)}px`);
      set("--_dy", `${Math.round(-((e2.minY + e2.maxY) / 2) * k2)}px`);
    };
  }
  /** A pointer knob with a lamp on each option: on one of your input_selects (3 to 6 options) if there is one, else a fixed example. */
  static getStubConfig(hass) {
    const e2 = pick(hass, ["input_select", "select"], (x2) => Array.isArray(x2.attributes.options) && x2.attributes.options.length >= 3 && x2.attributes.options.length <= 6);
    const knob = { shape: "knob", cap: "pointer", light: "options", columns: 6, rows: 3 };
    if (e2) return { type: "custom:rams-selector", entity: e2.entity_id, title: String(e2.attributes.friendly_name ?? "Mode"), ...knob };
    return { type: "custom:rams-selector", title: "Mode", options: ["Off", "Eco", "Auto", "Comfort", "Boost"].map((o2) => ({ option: o2.toLowerCase(), label: o2 })), ...knob };
  }
  static getConfigElement() {
    return formEditor(this.getConfigForm());
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "entity", selector: { entity: { domain: ["input_select", "select", ...BOOLEAN] } } },
        {
          name: "options",
          selector: {
            object: {
              multiple: true,
              label_field: "option",
              description_field: "label",
              fields: {
                option: { label: "Option", required: true, selector: { text: {} } },
                label: { label: "Label", selector: { text: {} } },
                icon: { label: "Icon", selector: { icon: {} } },
                scene: { label: "Scene to turn on", selector: { entity: { domain: "scene" } } }
              }
            }
          }
        },
        {
          type: "grid",
          name: "",
          schema: [
            dropdown("shape", [["lever", "Lever"], ["knob", "Knob"]]),
            dropdown("cap", [["round", "Round cap (knob)"], ["pointer", "Pointer (knob)"]]),
            dropdown("size", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]]),
            dropdown("orientation", [["right", "Right: first option on the left"], ["left", "Left: first option on the right"], ["down", "Down: first option on top"], ["up", "Up: first option at the bottom"]]),
            dropdown("order", [["normal", "Normal: first on the left or on top"], ["reversed", "Reversed"]]),
            dropdown("labels_position", [["above", "Above"], ["below", "Below"], ["left", "Left"], ["right", "Right"]]),
            dropdown("show", [["auto", "Icon if set, else label"], ["labels", "Labels only"], ["both", "Icons and labels"], ["none", "None: no labels or icons"]]),
            dropdown("light", [["none", "None"], ["above", "One above"], ["below", "One below"], ["options", "One on each option"]], { label: "Lamps", helper: "Lamps next to the knob or lever: none, one above or below, or one for each option." }),
            dropdown("title_position", [["above", "Above"], ["below", "Below"], ["left", "Left"], ["right", "Right"]])
          ]
        },
        { name: "lines", selector: { boolean: {} } },
        ...layoutFields(false),
        ...actionFields(),
        {
          type: "expandable",
          name: "",
          title: "State rules",
          schema: [
            { name: "rules_entity", selector: { entity: {} } },
            { name: "alert_when", selector: { state: { multiple: true } }, context: { filter_entity: "entity" } },
            stateColoursField()
          ]
        }
      ],
      computeLabel,
      computeHelper
    };
  }
  actionable() {
    var _a2;
    return !!((_a2 = this.config) == null ? void 0 : _a2.entity) || this.sceneMode() || super.actionable();
  }
  /** The translated name of an on/off state, as Home Assistant shows it. */
  stateName(state2) {
    var _a2, _b, _c;
    const c2 = this.config;
    const e2 = c2.entity ? (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity] : void 0;
    const t2 = e2 ? (_c = (_b = this.hass).formatEntityState) == null ? void 0 : _c.call(_b, e2, state2) : void 0;
    return t2 || state2;
  }
  /** The stops in the entity's order (or as the options list gives them). */
  stops() {
    var _a2, _b, _c;
    const c2 = this.config;
    if ((_a2 = c2.options) == null ? void 0 : _a2.length) return c2.options.filter((o2) => (o2 == null ? void 0 : o2.option) !== void 0).map((o2) => {
      var _a3;
      return { option: String(o2.option), label: ((_a3 = o2.label) == null ? void 0 : _a3.trim()) ? o2.label : String(o2.option), icon: o2.icon || void 0, scene: o2.scene || void 0 };
    });
    if (this.isBoolean()) return [{ option: "off", label: this.stateName("off") }, { option: "on", label: this.stateName("on") }];
    const options = c2.entity ? (_c = (_b = this.hass) == null ? void 0 : _b.states[c2.entity]) == null ? void 0 : _c.attributes.options : void 0;
    return Array.isArray(options) ? options.map((o2) => ({ option: String(o2), label: String(o2) })) : [];
  }
  /** True when the options turn on HA scenes instead of setting an entity. */
  sceneMode() {
    var _a2, _b, _c;
    return !((_a2 = this.config) == null ? void 0 : _a2.entity) && !!((_c = (_b = this.config) == null ? void 0 : _b.options) == null ? void 0 : _c.some((o2) => o2 == null ? void 0 : o2.scene));
  }
  /** In scene mode the current option is the scene turned on last: a scene's state is the time it was last turned on. */
  sceneCurrent() {
    let best = -1;
    let at2 = 0;
    this.stops().forEach((st, i2) => {
      var _a2, _b;
      const t2 = st.scene ? Date.parse(((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[st.scene]) == null ? void 0 : _b.state) ?? "") : NaN;
      if (!Number.isNaN(t2) && t2 > at2) {
        at2 = t2;
        best = i2;
      }
    });
    return best;
  }
  /** The option the rules judge: the entity's state, or in scene mode the current scene's option. */
  judgedOption() {
    var _a2, _b, _c;
    const c2 = this.config;
    if (this.sceneMode()) return (_a2 = this.stops()[this.sceneCurrent()]) == null ? void 0 : _a2.option;
    return (_c = (_b = this.hass) == null ? void 0 : _b.states[c2.rules_entity ?? c2.entity ?? ""]) == null ? void 0 : _c.state;
  }
  /** The colour of an option's own lamp: lit on the current option, in the colour its state rule gives it. With rules set, an option without one stays dark. */
  lampTone(option) {
    var _a2, _b;
    const c2 = this.config;
    const judged = this.judgedOption();
    if (judged === void 0 || !same(judged, option)) return void 0;
    if (!((_a2 = c2.state_colours) == null ? void 0 : _a2.length)) return "red";
    const tone = (_b = c2.state_colours.find((r2) => same(r2.state, option))) == null ? void 0 : _b.tone;
    return tone && tone !== "neutral" ? tone : void 0;
  }
  vertical() {
    var _a2, _b;
    return ((_a2 = this.config) == null ? void 0 : _a2.orientation) === "down" || ((_b = this.config) == null ? void 0 : _b.orientation) === "up";
  }
  reversed() {
    var _a2, _b;
    return ((_a2 = this.config) == null ? void 0 : _a2.orientation) === "left" || ((_b = this.config) == null ? void 0 : _b.orientation) === "up";
  }
  current() {
    if (this.dragTo !== void 0) return this.dragTo;
    return this.realCurrent();
  }
  realCurrent() {
    var _a2, _b, _c;
    if (this.sceneMode()) return this.sceneCurrent();
    const state2 = ((_a2 = this.config) == null ? void 0 : _a2.entity) ? (_c = (_b = this.hass) == null ? void 0 : _b.states[this.config.entity]) == null ? void 0 : _c.state : void 0;
    return state2 === void 0 ? -1 : this.stops().findIndex((s2) => s2.option === state2);
  }
  isBoolean() {
    var _a2, _b;
    return BOOLEAN.includes(((_b = (_a2 = this.config) == null ? void 0 : _a2.entity) == null ? void 0 : _b.split(".")[0]) ?? "");
  }
  select(option) {
    var _a2, _b;
    const c2 = this.config;
    const domain = (_a2 = c2 == null ? void 0 : c2.entity) == null ? void 0 : _a2.split(".")[0];
    if (this.sceneMode()) {
      const scene = (_b = this.stops().find((st) => st.option === option)) == null ? void 0 : _b.scene;
      if (scene && this.hass) void this.hass.callService("scene", "turn_on", { entity_id: scene });
      return;
    }
    if (!(c2 == null ? void 0 : c2.entity) || !this.hass) return;
    if (this.isBoolean()) void this.hass.callService("homeassistant", option === "on" ? "turn_on" : "turn_off", { entity_id: c2.entity });
    else if (domain === "input_select" || domain === "select") void this.hass.callService(domain, "select_option", { entity_id: c2.entity, option });
  }
  /** The stop nearest the pointer: by angle round the knob's centre, or by distance along the lever. */
  nearest(el, e2) {
    const disc = el.querySelector(".disc");
    if (disc) {
      const r2 = disc.getBoundingClientRect();
      const a2 = Math.atan2(e2.clientX - (r2.left + r2.width / 2), -(e2.clientY - (r2.top + r2.height / 2))) * 180 / Math.PI;
      const diff = (b2) => Math.abs(((a2 - b2) % 360 + 540) % 360 - 180);
      const angles = this.knobAngles();
      return angles.reduce((best2, b2, i2) => diff(b2) < diff(angles[best2]) ? i2 : best2, 0);
    }
    let best = -1;
    let dist = Infinity;
    el.querySelectorAll(".stop").forEach((b2) => {
      const r2 = b2.getBoundingClientRect();
      const d2 = Math.hypot(e2.clientX - (r2.left + r2.width / 2), e2.clientY - (r2.top + r2.height / 2));
      if (d2 < dist) {
        dist = d2;
        best = Number(b2.dataset.i);
      }
    });
    return best;
  }
  willUpdate(changed) {
    super.willUpdate(changed);
    if (changed.has("hass") && this.dragTo !== void 0 && !this.swipe && this.realCurrent() === this.dragTo) {
      window.clearTimeout(this.dragTimer);
      this.dragTimer = void 0;
      this.dragTo = void 0;
    }
  }
  /** A tap on the current stop steps on; a tap on another stop goes there. */
  choose(i2) {
    const stops = this.stops();
    if (!stops.length) return;
    const now = this.current();
    if (i2 !== now) return this.select(stops[i2].option);
    this.select(stops[(now + 1) % stops.length].option);
  }
  /** The angle of each option round the knob, in degrees clockwise from straight up. The fan is centred on the side the labels are on. */
  knobAngles() {
    const c2 = this.config;
    const n3 = this.stops().length;
    const step = knobStep(n3, (c2 == null ? void 0 : c2.cap) === "pointer");
    const side = (c2 == null ? void 0 : c2.labels_position) ?? "above";
    const centre = side === "right" ? 90 : side === "below" ? 180 : side === "left" ? 270 : 0;
    const dir = (side === "below" || side === "left" ? -1 : 1) * ((c2 == null ? void 0 : c2.order) === "reversed" ? -1 : 1);
    const half = step * (n3 - 1) / 2;
    return Array.from({ length: n3 }, (_2, i2) => centre + dir * (-half + i2 * step));
  }
  /** How far from the centre the labels sit, as a fraction of the knob's square. */
  labelReach() {
    const c2 = this.config;
    const own = (c2 == null ? void 0 : c2.light) === "options";
    return (c2 == null ? void 0 : c2.cap) === "pointer" ? own ? 0.49 : 0.42 : own ? 0.44 : 0.38;
  }
  /** Labels above or below stand in a row this wide (a fraction of the knob's square): a little wider than the fan of lamps. */
  rowSpan() {
    const c2 = this.config;
    const n3 = this.stops().length;
    const half = knobStep(n3, (c2 == null ? void 0 : c2.cap) === "pointer") * (n3 - 1) / 2;
    return Math.max(0.5, 2 * this.labelReach() * Math.sin(half * Math.PI / 180) + 0.1);
  }
  /** The radius of the circle the lamps and ticks sit on, as a fraction of the knob's square. */
  markRadius() {
    var _a2;
    return ((_a2 = this.config) == null ? void 0 : _a2.cap) === "pointer" ? 0.38 : 0.33;
  }
  /** Labels at the side stand in a column this tall: from the top lamp to the bottom one, or what the texts need with a gap between them. */
  colHeight() {
    const c2 = this.config;
    const n3 = this.stops().length;
    const half = knobStep(n3, (c2 == null ? void 0 : c2.cap) === "pointer") * (n3 - 1) / 2;
    return Math.max(2 * this.markRadius() * Math.sin(half * Math.PI / 180) + 0.1, 0.1 * n3 + 0.012 * (n3 - 1));
  }
  /** The options in the order they stand down a column of labels: top to bottom. */
  colOrder() {
    const a2 = this.knobAngles();
    return a2.map((_2, i2) => i2).sort((i2, j) => -Math.cos(a2[i2] * Math.PI / 180) - -Math.cos(a2[j] * Math.PI / 180));
  }
  /** The options in the order they stand along a row of labels: left to right. */
  rowOrder() {
    const a2 = this.knobAngles();
    return a2.map((_2, i2) => i2).sort((i2, j) => Math.sin(a2[i2] * Math.PI / 180) - Math.sin(a2[j] * Math.PI / 180));
  }
  /** The size of each label's text, as fractions of the knob's square. */
  labelSizes() {
    var _a2;
    const show = ((_a2 = this.config) == null ? void 0 : _a2.show) ?? "auto";
    const K = this.kpx();
    return this.stops().map((x2) => {
      const chars = show === "none" ? 0 : show === "labels" || show === "both" || !x2.icon ? x2.label.length : 0;
      return { w: chars ? (8.2 * chars + 4) / K + (show === "both" ? 0.1 : 0) : show === "none" ? 0.04 : 0.14, h: 14 / K };
    });
  }
  /** The knob's square in px: as last fitted, else its size. */
  kpx() {
    var _a2;
    return parseFloat(this.style.getPropertyValue("--_K")) || KNOB[((_a2 = this.config) == null ? void 0 : _a2.size) ?? "small"];
  }
  /** Lamp above or below a knob: just beyond the scale arc, in its own band; labels on that side move out to make room. */
  knobLamp() {
    const c2 = this.config;
    if ((c2 == null ? void 0 : c2.shape) !== "knob" || c2.light !== "above" && c2.light !== "below") return 0;
    return (c2.light === "below" ? 1 : -1) * (this.markRadius() + 14 / this.kpx());
  }
  /** The width of a row of labels: the fan of lamps and a little more, or what the texts need with a gap between them. */
  rowWidth() {
    const size = this.labelSizes();
    return Math.max(this.rowSpan(), size.reduce((t2, x2) => t2 + x2.w, 0) + 0.03 * (size.length - 1));
  }
  /** Where each label sits and how big it is, as fractions of the knob's square measured from its centre (y down). */
  labelBoxes() {
    const c2 = this.config;
    const reach = this.labelReach();
    const tb = (c2 == null ? void 0 : c2.labels_position) === "left" || (c2 == null ? void 0 : c2.labels_position) === "right";
    const col = (c2 == null ? void 0 : c2.labels_position) === "left" ? -1 : 1;
    const size = this.labelSizes();
    if (!tb) {
      const W = this.rowWidth();
      const order2 = this.rowOrder();
      const gap2 = order2.length > 1 ? (W - order2.reduce((t2, i2) => t2 + size[i2].w, 0)) / (order2.length - 1) : 0;
      const pushed = this.knobLamp() !== 0 && ((c2 == null ? void 0 : c2.labels_position) ?? "above") === (c2 == null ? void 0 : c2.light) ? 16 / this.kpx() : 0;
      const cy = ((c2 == null ? void 0 : c2.labels_position) === "below" ? 1 : -1) * (reach + 0.05 + pushed);
      const out2 = [];
      let x2 = -W / 2;
      for (const i2 of order2) {
        out2[i2] = { cx: x2 + size[i2].w / 2, cy, w: size[i2].w, h: size[i2].h };
        x2 += size[i2].w + gap2;
      }
      return out2;
    }
    const H2 = this.colHeight();
    const order = this.colOrder();
    const gap = order.length > 1 ? (H2 - order.reduce((t2, i2) => t2 + size[i2].h, 0)) / (order.length - 1) : 0;
    const out = [];
    let y3 = -H2 / 2;
    for (const i2 of order) {
      out[i2] = { cx: col * (reach + size[i2].w / 2), cy: y3 + size[i2].h / 2, w: size[i2].w, h: size[i2].h };
      y3 += size[i2].h + gap;
    }
    return out;
  }
  /** What the knob's drawing covers, as fractions of its square measured from its centre (y down): the cap, the labels and the scale. */
  knobExtent() {
    const c2 = this.config;
    const ptr = (c2 == null ? void 0 : c2.cap) === "pointer";
    let minX = ptr ? -0.13 : -0.27, maxX = -minX, minY = minX, maxY = maxX;
    const angles = this.knobAngles();
    this.labelBoxes().forEach((p2, i2) => {
      const sx = Math.sin(angles[i2] * Math.PI / 180), sy = -Math.cos(angles[i2] * Math.PI / 180);
      minX = Math.min(minX, p2.cx - p2.w / 2);
      maxX = Math.max(maxX, p2.cx + p2.w / 2);
      minY = Math.min(minY, p2.cy - p2.h / 2);
      maxY = Math.max(maxY, p2.cy + p2.h / 2);
      if (ptr) {
        minX = Math.min(minX, 0.34 * sx - 0.03);
        maxX = Math.max(maxX, 0.34 * sx + 0.03);
        minY = Math.min(minY, 0.34 * sy - 0.03);
        maxY = Math.max(maxY, 0.34 * sy + 0.03);
      }
    });
    const ly = this.knobLamp();
    if (ly) {
      minY = Math.min(minY, ly - 8 / this.kpx());
      maxY = Math.max(maxY, ly + 8 / this.kpx());
    }
    return { minX, maxX, minY, maxY: maxY + 0.03 };
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    (_a2 = this.watcher) == null ? void 0 : _a2.disconnect();
    this.watcher = void 0;
    this.watched = void 0;
  }
  /** In a panel with no rows set, ask for the rows the control needs; the lever, labels, lamp and title must fit. */
  updated() {
    var _a2, _b, _c;
    const c2 = this.config;
    const face = ((_a2 = this.shadowRoot) == null ? void 0 : _a2.querySelector(".kslot")) ?? void 0;
    if (face !== this.watched) {
      (_b = this.watcher) == null ? void 0 : _b.disconnect();
      this.watched = face;
      if (face) {
        this.watcher ?? (this.watcher = new ResizeObserver(this.fitKnob));
        this.watcher.observe(face);
      }
    }
    this.fitKnob();
    if (!c2 || this.rowsSet() !== void 0) return;
    const stops = this.stops();
    const n3 = stops.length;
    const z2 = SIZES[c2.size ?? "small"];
    const light = c2.light === "above" || c2.light === "below" ? 17 : 0;
    const pos = c2.title_position ?? "below";
    const title = ((_c = c2.title) == null ? void 0 : _c.trim()) && pos !== "left" && pos !== "right" ? 18 : 0;
    const show = c2.show ?? "auto";
    const own = c2.light === "options";
    const icon = show !== "labels" && show !== "none" && stops.some((x2) => x2.icon);
    const text = show === "labels" || show === "both" || show === "auto" && stops.some((x2) => !x2.icon);
    const body = icon && text && show === "both" ? z2.ico + 3 + z2.fs + 4 : icon ? z2.ico : text ? z2.fs + 4 : 0;
    const labels = body || own ? body + (own ? 15 : 0) + (c2.lines && !own ? 8 : 0) + 4 : 0;
    if (c2.shape === "knob") {
      const e2 = this.knobExtent();
      return this.reportRows(this.rowsFor(KNOB[c2.size ?? "small"] * (e2.maxY - e2.minY) + light + title + 4));
    }
    const need = this.vertical() ? n3 * z2.p + light + title + 4 : z2.p + labels + light + title + 4;
    this.reportRows(this.rowsFor(need));
  }
  /** The stop one step toward the left (-1) or right (1) of the scale, or -1 at the end. A knob does not wrap. */
  nudgeTo(side, dir) {
    const n3 = this.stops().length;
    const now = this.current();
    if (now < 0) return n3 ? 0 : -1;
    const i2 = now + side * dir;
    return i2 < 0 || i2 >= n3 ? -1 : i2;
  }
  nudge(side, dir) {
    const i2 = this.nudgeTo(side, dir);
    if (i2 >= 0) this.select(this.stops()[i2].option);
  }
  /** Knob: the options are spread round the top, the cap turns to the current one. */
  knob(c2, stops, now, show, z2, lamp, title, pos, own) {
    const n3 = stops.length;
    const ptr = c2.cap === "pointer";
    const step = knobStep(n3, ptr);
    const angles = this.knobAngles();
    const angle = (i2) => angles[i2];
    const turn = n3 > 1 && angles[n3 - 1] > angles[0] ? 1 : 0;
    const sgn = c2.order === "reversed" ? -1 : 1;
    const tb = c2.labels_position === "left" || c2.labels_position === "right";
    const S2 = KNOB[c2.size ?? "small"];
    const cap = now < 0 ? (angles[0] + angles[n3 - 1]) / 2 : angle(now);
    const at2 = (a2, r2) => `${(50 + r2 * Math.sin(a2 * Math.PI / 180)).toFixed(2)} ${(50 - r2 * Math.cos(a2 * Math.PI / 180)).toFixed(2)}`;
    const rm = ptr ? 38 : 33;
    const arc = n3 > 1 && !own ? w$1`<svg class="arc" viewBox="0 0 100 100"><path d="M ${at2(angle(0), rm)} A ${rm} ${rm} 0 ${step * (n3 - 1) > 180 ? 1 : 0} ${turn} ${at2(angle(n3 - 1), rm)}" />${stops.map((_2, i2) => w$1`<line x1=${at2(angle(i2), rm).split(" ")[0]} y1=${at2(angle(i2), rm).split(" ")[1]} x2=${at2(angle(i2), rm - 2.5).split(" ")[0]} y2=${at2(angle(i2), rm - 2.5).split(" ")[1]} />`)}</svg>` : A;
    const drop = ptr ? w$1`<svg viewBox="-31 -31 62 62"><defs><linearGradient id="rams-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d8d3" /><stop offset="0.55" stop-color="#a9a8a3" /><stop offset="1" stop-color="#8f8e89" /></linearGradient></defs><path d="M10.05 -5.8 L3.35 -17.57 Q1.86 -20.18 1.86 -23.18 L1.86 -31.9 A1.86 1.86 0 0 0 -1.86 -31.9 L-1.86 -23.18 Q-1.86 -20.18 -3.35 -17.57 L-10.05 -5.8 A11.6 11.6 0 1 0 10.05 -5.8 Z" fill="url(#rams-metal)" stroke="rgba(0,0,0,0.25)" stroke-width="0.4" stroke-linejoin="round" /></svg>` : A;
    const labelOf = (s2, i2) => {
      const hasIcon = show !== "labels" && show !== "none" && !!s2.icon;
      const icon = hasIcon ? b`<ha-icon class="ico" .icon=${s2.icon}></ha-icon>` : A;
      const text = show === "labels" || show === "both" || show === "auto" && !hasIcon ? b`<span>${s2.label}</span>` : A;
      return b`<button class="lab ${i2 === now ? "on" : ""}" title=${s2.label} @click=${() => this.choose(i2)}>${icon}${text}</button>`;
    };
    const lampOf = (s2, a2) => {
      const tone = own ? this.lampTone(s2.option) : void 0;
      return own ? b`<span class="ray" style="--r:${a2}deg"><span class="pip" style="top: calc(-${rm}cqmin - 4px)"><i class="lamp sm ${tone ? `on ${tone}` : ""}"></i></span></span>` : A;
    };
    const lampsOnly = stops.map((s2, i2) => lampOf(s2, angle(i2)));
    const row = tb ? A : b`<div class="lrow" style="--W:${this.rowWidth()}; --Y:${(c2.labels_position === "below" ? 1 : -1) * (this.labelReach() + 0.05 + (this.knobLamp() !== 0 && (c2.labels_position ?? "above") === c2.light ? 16 / this.kpx() : 0))}">${this.rowOrder().map((i2) => labelOf(stops[i2], i2))}</div>`;
    const col = tb ? b`<div class="lcol ${c2.labels_position === "left" ? "l" : "r"}" style="--H:${this.colHeight()}; --R:${this.labelReach() * 100}">${this.colOrder().map((i2) => labelOf(stops[i2], i2))}</div>` : A;
    const pts = lampsOnly;
    return b`<div class="wrap ${pos}">
      ${pos ? b`<span class="outer">${title}</span>` : A}
      <div class="face k" style="overflow: visible; gap: 12px; --S:${S2}px">
        <div class="kslot"><div class="knobbox ${tb ? "tb" : ""}" @pointerdown=${this.swipeDown} @pointermove=${this.swipeMove} @pointerup=${this.swipeUp} @pointercancel=${this.swipeUp} style="--a:${cap}deg; --fs:${z2.fs}px; --ico:${z2.ico}px">${arc}${pts}${row}${col}${this.knobLamp() ? b`<span class="klamp" style="--ly:${this.knobLamp()}">${lamp}</span>` : A}<span class="disc ${ptr ? "ptr" : ""} ${now < 0 ? "none" : ""}"><span class="turn">${ptr ? drop : b`<i class="dot"></i>`}</span></span><button class="half l ${this.nudgeTo(-1, sgn) < 0 ? "off" : ""}" aria-label=${tb ? "Up" : "Left"} @click=${() => this.nudge(-1, sgn)}></button><button class="half r ${this.nudgeTo(1, sgn) < 0 ? "off" : ""}" aria-label=${tb ? "Down" : "Right"} @click=${() => this.nudge(1, sgn)}></button></div></div></div>
    </div>`;
  }
  render() {
    var _a2, _b, _c;
    const c2 = this.config;
    if (!c2) return A;
    const vertical2 = this.vertical();
    const stops = this.stops();
    const n3 = Math.max(1, stops.length);
    const order = stops.map((_2, i2) => i2);
    if (this.reversed()) order.reverse();
    const now = this.current();
    const slotIndex = now < 0 ? 0 : order.indexOf(now);
    const show = c2.show ?? "auto";
    const z2 = SIZES[c2.size ?? "small"];
    const lines = !!c2.lines && c2.light !== "options";
    const side = c2.labels_position ?? (vertical2 ? "right" : "above");
    const before = vertical2 ? side === "left" || side === "above" : side === "above" || side === "left";
    const view = readState(this.hass, c2.entity, c2);
    if (this.sceneMode()) {
      const cur = this.judgedOption();
      const tone = (_b = (_a2 = c2.state_colours) == null ? void 0 : _a2.find((r2) => r2.state === cur)) == null ? void 0 : _b.tone;
      view.signal = cur === void 0 ? void 0 : tone && tone !== "neutral" ? tone : tone === "neutral" ? void 0 : "red";
    }
    const lamp = c2.light === "above" || c2.light === "below" ? b`<i class="lamp ${view.signal ? `on ${view.signal}` : ""}"></i>` : A;
    const title = ((_c = c2.title) == null ? void 0 : _c.trim()) ?? "";
    const pos = title ? c2.title_position ?? "below" : "";
    const own = c2.light === "options";
    const labels = show === "none" && !own && !lines ? A : b`<div class="labels ${before ? "before" : "after"}">${order.map((i2) => {
      const s2 = stops[i2];
      const hasIcon = show !== "labels" && show !== "none" && !!s2.icon;
      const icon = hasIcon ? b`<ha-icon class="ico" .icon=${s2.icon}></ha-icon>` : A;
      const text = show === "labels" || show === "both" || show === "auto" && !hasIcon ? b`<span>${s2.label}</span>` : A;
      const vi = order.indexOf(i2);
      const half = Math.floor(n3 / 2);
      const where = n3 === 1 || n3 % 2 === 1 && vi === half ? "m" : vi < half ? "l" : "r";
      const tone = own ? this.lampTone(s2.option) : void 0;
      return b`<button class="lab ${where} ${i2 === now ? "on" : ""}" title=${s2.label} @click=${() => this.choose(i2)}>${lines ? b`<i class="lead"></i>` : A}${own ? b`<span class="lane"><i class="lamp sm ${tone ? `on ${tone}` : ""}"></i></span>` : A}${icon}${text}</button>`;
    })}</div>`;
    if (c2.shape === "knob") return this.knob(c2, stops, now, show, z2, lamp, title, pos, own);
    const slot = b`<div class="slot" @pointerdown=${this.swipeDown} @pointermove=${this.swipeMove} @pointerup=${this.swipeUp} @pointercancel=${this.swipeUp}><div class="stops">${order.map((i2) => b`<button class="stop" data-i=${i2} aria-label=${stops[i2].label} @click=${() => this.choose(i2)}></button>`)}</div><i class="lever ${now < 0 ? "none" : ""}"></i></div>`;
    const ghost = labels === A ? A : b`<div class="ghost" aria-hidden="true">${labels}</div>`;
    const ctl = b`<div class="ctl ${vertical2 ? "v" : "h"}" style="--n:${n3}; --i:${slotIndex}; --p:${z2.p}px; --fs:${z2.fs}px; --ico:${z2.ico}px">${before ? labels : ghost}${slot}${before ? ghost : labels}</div>`;
    const ghostLamp = lamp === A ? A : b`<i class="lamp ghost"></i>`;
    const stacked = pos === "above" || pos === "below";
    return b`<div class="wrap ${pos}">
      ${pos ? b`<span class="outer">${title}</span>` : A}
      <div class="face ${vertical2 ? "v" : "h"}">${c2.light === "below" ? ghostLamp : lamp}${ctl}${c2.light === "below" ? lamp : ghostLamp}</div>
      ${stacked ? b`<span class="outer ghost" aria-hidden="true">${title}</span>` : A}
    </div>`;
  }
};
RamsSelector.styles = [
  tokens,
  faceStyles,
  i$3`
      /* a flex column, so the card fills the height its rows give it even where the host's own height is not known (sections view) */
      :host { display: flex; flex-direction: column; }
      .wrap { flex: 1; }
      /* the lever (with its mirrored bands) sits in the middle of the cell, so the slot is on the cell's centre line; a vertical one takes the cell's height */
      .wrap { justify-content: center; }
      .face.h { flex: none; }
      .wrap.left .face.h, .wrap.right .face.h { flex: 1; }
      .ghost { visibility: hidden; pointer-events: none; }
      .ctl.h > .ghost { width: 100%; }
      .ctl.v > .ghost { flex: none; display: flex; }
      .face { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; overflow: visible; }
      .ctl { box-sizing: border-box; min-width: 0; display: flex; gap: 4px; }
      .ctl.h { flex-direction: column; width: 100%; max-width: calc(var(--n) * 110px); }
      .ctl.v { flex: 1; align-self: stretch; min-height: 0; flex-direction: row; justify-content: center; gap: 8px; }
      .slot { position: relative; flex: none; box-sizing: border-box; border-radius: 4px; background-color: var(--_slot, #2b2118); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.6); }
      /* a fine brushed grain, along the travel */
      .h .slot { width: 100%; height: var(--p); background-image: repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.045) 0 1px, transparent 1px 3px); }
      .v .slot { width: var(--p); height: 100%; background-image: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.045) 0 1px, transparent 1px 3px); }
      .stops { position: absolute; inset: 0; display: grid; }
      .h .stops { grid-template-columns: repeat(var(--n), 1fr); }
      .v .stops { grid-template-rows: repeat(var(--n), 1fr); }
      .stop { all: unset; cursor: pointer; -webkit-tap-highlight-color: transparent; }
      /* the lever: graphite with ribs across the travel, and a white stripe */
      .lever { position: absolute; border-radius: 3px; --_g: color-mix(in srgb, var(--_slot, #2b2118) 38%, #bdbab4); background-color: var(--_g); box-shadow: 0 calc(var(--p) * 0.08) calc(var(--p) * 0.1) rgba(0, 0, 0, 0.7), 0 1px 1px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.14); pointer-events: none; transition: left 0.12s ease-out, top 0.12s ease-out; }
      .h .lever { top: 3px; bottom: 3px; left: calc(var(--i) * 100% / var(--n) + 3px); width: calc(100% / var(--n) - 6px); background-image: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.22) 0 1px, rgba(255, 255, 255, 0.35) 1px 2px, transparent 2px 5px); }
      .v .lever { left: 3px; right: 3px; top: calc(var(--i) * 100% / var(--n) + 3px); height: calc(100% / var(--n) - 6px); background-image: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.22) 0 1px, rgba(255, 255, 255, 0.35) 1px 2px, transparent 2px 5px); }
      .lever::after { content: ""; position: absolute; background: #fff; border-radius: 1px; box-shadow: 0 0 1px rgba(255, 255, 255, 0.6), 0 0 0 0.5px rgba(0, 0, 0, 0.25); }
      .h .lever::after { top: 22%; bottom: 22%; left: 50%; width: 3px; margin-left: -1.5px; }
      .v .lever::after { left: 22%; right: 22%; top: 50%; height: 3px; margin-top: -1.5px; }
      .lever.none { opacity: 0.4; }
      /* the knob: options sit round it from a start angle; the box is square and everything inside is in cqmin of it */
      /* the knob fills the room it is given (--S is the least it needs): a square as big as fits beside the lamp, with text and shadow scaling along */
      .face.k { flex: 1; align-self: stretch; min-height: 0; }
      .kslot { flex: 1; min-height: 0; align-self: stretch; position: relative; }
      .knobbox { position: absolute; left: 50%; top: 50%; width: var(--_K, var(--S)); height: var(--_K, var(--S)); transform: translate(calc(-50% + var(--_dx, 0px)), calc(-50% + var(--_dy, 0px))); container-type: size; }
      /* stop labels are 10 px capitals like every label; only the knob itself follows Size */
      .knobbox .lab { font-size: 10px; }
      .klamp { position: absolute; left: 50%; top: calc(50% + var(--ly) * 100cqmin); transform: translate(-50%, -50%); }
      .knobbox .ico { --mdc-icon-size: max(var(--ico), 14cqmin); width: max(var(--ico), 14cqmin); height: max(var(--ico), 14cqmin); }
      .knobbox .lamp.sm { width: max(8px, 6cqmin); height: max(8px, 6cqmin); }
      /* round cap: spun metal with a sheen that stays put while the red dot turns; the shadow falls the same way whatever the position */
      .knobbox .disc { pointer-events: none; position: absolute; left: calc(50% - 24cqmin); top: calc(50% - 24cqmin); width: 48cqmin; height: 48cqmin; border-radius: 50%; box-sizing: border-box;
        background:
          radial-gradient(circle, transparent 0 62%, rgba(0, 0, 0, 0.1) 100%),
          repeating-radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.03) 0 0.3cqmin, rgba(255, 255, 255, 0.04) 0.3cqmin 0.6cqmin),
          conic-gradient(from 20deg, #d8d6d1, #eceae6 14%, #c4c2bc 28%, #e3e1dc 42%, #bbb9b3 56%, #dfddd8 70%, #c7c5bf 84%, #d8d6d1);
        box-shadow: 0 4cqmin 4cqmin rgba(0, 0, 0, 0.28), 0 1cqmin 1cqmin rgba(0, 0, 0, 0.45), 0 0 0 0.3cqmin rgba(0, 0, 0, 0.3), inset 0 0.5cqmin 0.5cqmin rgba(255, 255, 255, 0.75), inset 0 -0.5cqmin 0.5cqmin rgba(0, 0, 0, 0.18); }
      .disc .turn { position: absolute; inset: 0; transform: rotate(var(--a)); transition: transform 0.15s ease-out; }
      /* a small red triangle pointing out to the rim */
      .disc .dot { position: absolute; left: calc(50% - 3.2cqmin); top: 2.8cqmin; width: 6.4cqmin; height: 6.4cqmin; clip-path: polygon(50% 0, 100% 100%, 0 100%); background: linear-gradient(180deg, #e8685c, var(--_alert, #c8362b) 55%, #a82c22); }
      .knobbox .disc.none { opacity: 0.4; }
      /* pointer cap: a brushed-metal teardrop turning about its round end, the scale arc beyond its tip */
      .knobbox .disc.ptr { left: calc(50% - 31cqmin); top: calc(50% - 31cqmin); width: 62cqmin; height: 62cqmin; border-radius: 0; background: none; box-shadow: none; overflow: visible; filter: drop-shadow(0 4cqmin 3cqmin rgba(0, 0, 0, 0.32)) drop-shadow(0 1cqmin 1cqmin rgba(0, 0, 0, 0.45)); }
      .disc.ptr svg { width: 100%; height: 100%; overflow: visible; }
      .arc { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
      .arc path, .arc line { stroke: var(--_muted); stroke-width: 0.9; fill: none; stroke-linecap: round; }
      /* two halves: left steps toward the left of the scale, right toward the right (top and bottom when the labels are at the side); nothing at either end */
      .half { all: unset; position: absolute; top: calc(50% - 28cqmin); width: 28cqmin; height: 56cqmin; cursor: pointer; -webkit-tap-highlight-color: transparent; }
      .half.l { left: calc(50% - 28cqmin); border-radius: 28cqmin 0 0 28cqmin; } .half.r { left: 50%; border-radius: 0 28cqmin 28cqmin 0; }
      .knobbox.tb .half.l { left: calc(50% - 28cqmin); top: calc(50% - 28cqmin); width: 56cqmin; height: 28cqmin; border-radius: 28cqmin 28cqmin 0 0; }
      .knobbox.tb .half.r { left: calc(50% - 28cqmin); top: 50%; width: 56cqmin; height: 28cqmin; border-radius: 0 0 28cqmin 28cqmin; }
      .half.off { cursor: default; }
      .ray { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform: rotate(var(--r)); }
      .ray .tick { position: absolute; left: -0.5px; top: -33cqmin; width: 1px; height: 5cqmin; background: var(--_muted); }
      .ray .pip { position: absolute; left: -4px; top: calc(-33cqmin - 4px); display: flex; align-items: center; justify-content: center; width: 8px; height: 8px; }
      .pt { position: absolute; left: calc(50% + var(--ax) * var(--pr) * 1cqmin); top: calc(50% + var(--ay) * var(--pr) * 1cqmin); transform: translate(calc(-50% + var(--ux) * 50%), calc(-50% + var(--uy) * 50%)); }
      .pt .lab { flex-direction: row; gap: 4px; padding: 0; white-space: nowrap; }
      .pt.ux-1 .lab { flex-direction: row; } .pt.ux-l .lab { flex-direction: row-reverse; }
      .pt .lab.ico-only { gap: 0; }
      /* labels above or below the knob stand in one row, the same space between the texts, whatever the lamps do on the arc */
      .lcol { position: absolute; top: calc(50% - var(--H) * 50cqmin); height: calc(var(--H) * 100cqmin); display: flex; flex-direction: column; justify-content: space-between; }
      .lcol.r { left: calc(50% + var(--R) * 1cqmin); align-items: flex-start; }
      .lcol.l { right: calc(50% + var(--R) * 1cqmin); align-items: flex-end; }
      .lcol .lab { flex: none; flex-direction: row; gap: 4px; padding: 0; white-space: nowrap; }
      .lcol.l .lab { flex-direction: row-reverse; }
      .lrow { position: absolute; left: calc(50% - var(--W) * 50cqmin); width: calc(var(--W) * 100cqmin); top: calc(50% + var(--Y) * 100cqmin); transform: translateY(-50%); display: flex; justify-content: space-between; align-items: center; }
      .lrow .lab { flex: none; flex-direction: row; gap: 4px; padding: 0; white-space: nowrap; }
      .labels { display: grid; min-width: 0; }
      .h .labels { grid-template-columns: repeat(var(--n), 1fr); width: 100%; }
      .v .labels { grid-template-rows: repeat(var(--n), 1fr); flex: none; width: max-content; max-width: 70%; }
      /* from the slot outward: line, lamp, icon, text. The lamp and icon sit in lanes of their own, so they line up whatever the text. */
      .lab { all: unset; box-sizing: border-box; min-width: 0; display: flex; align-items: center; gap: 4px; padding: 0 1px; cursor: pointer; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); -webkit-tap-highlight-color: transparent; }
      .lab.on { color: var(--_ink); }
      .lab span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .h .lab { flex-direction: column; justify-content: center; gap: 3px; }
      .h .labels.before .lab { flex-direction: column-reverse; }
      .v .lab { flex-direction: row; justify-content: flex-start; gap: 8px; padding: 0; }
      .v .labels.before .lab { flex-direction: row-reverse; }
      .v .labels.before .lab span { text-align: right; }
      .lead { flex: none; background: var(--_muted); }
      .v .lead { width: 8px; height: 1px; }
      /* horizontal: a hook. A bar on the text side runs to the middle of the cell, where the stop is, and drops to the slot. Odd middle: straight. */
      .h .lead { width: 50%; height: 8px; background: none; border: 0 solid var(--_muted); }
      .h .lab.l { align-items: flex-start; text-align: left; } .h .lab.r { align-items: flex-end; text-align: right; } .h .lab.m { align-items: center; text-align: center; }
      .h .lab.l .lead { align-self: flex-start; border-right-width: 1px; } .h .lab.r .lead { align-self: flex-end; border-left-width: 1px; }
      .h .lab.m .lead { align-self: center; width: 0; border-left-width: 1px; }
      .h .labels.before .lab.l .lead, .h .labels.before .lab.r .lead { border-top-width: 1px; }
      .h .labels.after .lab.l .lead, .h .labels.after .lab.r .lead { border-bottom-width: 1px; }
      .lane { flex: none; display: flex; align-items: center; justify-content: center; width: 12px; height: 12px; }
      .v .lane { width: 8px; }
      .ico { --mdc-icon-size: var(--ico); flex: none; display: inline-flex; width: var(--ico); height: var(--ico); }
      .lamp.sm { width: 8px; height: 8px; }
      .lamp { flex: none; display: block; width: 12px; height: 12px; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); }
      .lamp.on { background: var(--l); box-shadow: 0 0 max(var(--_glow), 6px) 1px color-mix(in srgb, var(--l) 85%, transparent), inset 0 0 2px rgba(255, 255, 255, 0.6); }
      ${toneVars(".lamp", "--l", { red: "var(--_alert)" })}
    `
];
__decorateClass$b([
  r()
], RamsSelector.prototype, "dragTo", 2);
RamsSelector = __decorateClass$b([
  t("rams-selector")
], RamsSelector);
const G = {
  A: ".###.#...##...#######...##...##...#",
  B: "####.#...##...#####.#...##...#####.",
  C: ".###.#...##....#....#....#...#.###.",
  D: "###..#..#.#...##...##...##..#.###..",
  E: "######....#....####.#....#....#####",
  F: "######....#....####.#....#....#....",
  G: ".###.#...##....#.####...##...#.####",
  H: "#...##...##...#######...##...##...#",
  I: ".###...#....#....#....#....#...###.",
  J: "..###...#....#....#....##..#..##...",
  K: "#...##..#.#.#..##...#.#..#..#.#...#",
  L: "#....#....#....#....#....#....#####",
  M: "#...###.###.#.##.#.##...##...##...#",
  N: "#...##...###..##.#.##..###...##...#",
  O: ".###.#...##...##...##...##...#.###.",
  P: "####.#...##...#####.#....#....#....",
  Q: ".###.#...##...##...##.#.##..#..##.#",
  R: "####.#...##...#####.#.#..#..#.#...#",
  S: ".#####....#.....###.....#....#####.",
  T: "#####..#....#....#....#....#....#..",
  U: "#...##...##...##...##...##...#.###.",
  V: "#...##...##...##...##...#.#.#...#..",
  W: "#...##...##...##.#.##.#.##.#.#.#.#.",
  X: "#...##...#.#.#...#...#.#.#...##...#",
  Y: "#...##...#.#.#...#....#....#....#..",
  Z: "#####....#...#...#...#...#....#####",
  "0": ".###.#...##..###.#.###..##...#.###.",
  "1": "..#...##....#....#....#....#...###.",
  "2": ".###.#...#....#...#...#...#...#####",
  "3": "#####...#...#.....#.....##...#.###.",
  "4": "...#...##..#.#.#..#.#####...#....#.",
  "5": "######....####.....#....##...#.###.",
  "6": "..##..#...#....####.#...##...#.###.",
  "7": "#####....#...#...#...#....#....#...",
  "8": ".###.#...##...#.###.#...##...#.###.",
  "9": ".###.#...##...#.####....#...#..##..",
  " ": "...................................",
  ".": "..............................##...",
  ",": ".....................##....#...#...",
  ";": "......##...##........##....#...#...",
  ":": ".....##...##.........##...##.......",
  "-": "...............#####...............",
  "+": ".......#....#..#####..#....#.......",
  "/": ".........#...#...#...#...#.........",
  "%": "##...##..#...#...#...#...#..##...##",
  "°": ".##..#..#..##......................",
  "!": "..#....#....#....#....#.........#..",
  "?": ".###.#...#....#...#...#.........#..",
  "(": "...#...#...#....#....#.....#.....#.",
  ")": ".#.....#.....#....#....#...#...#...",
  "<": "...#...#...#...#.....#.....#.....#.",
  ">": ".#.....#.....#.....#...#...#...#...",
  "=": "..........#####.....#####..........",
  "'": "..#....#...#.......................",
  "_": "..............................#####"
};
const NARROW = /* @__PURE__ */ new Set([".", ",", ":", ";", "'", "!", "°", " "]);
function span(ch, g2) {
  if (!NARROW.has(ch)) return [0, 5];
  if (ch === " ") return [0, 2];
  const cols = [0, 1, 2, 3, 4].filter((c2) => [0, 1, 2, 3, 4, 5, 6].some((r2) => g2[r2 * 5 + c2] === "#"));
  return [cols[0], cols[cols.length - 1] + 1];
}
function dotColumns(text) {
  const chars = [...text.toUpperCase()];
  return Math.max(0, chars.reduce((n3, ch) => {
    const [a2, b2] = span(ch, G[ch] ?? G["?"]);
    return n3 + b2 - a2 + 1;
  }, 0) - 1);
}
function dotText(text, pitch) {
  const chars = [...text.toUpperCase()];
  const r2 = pitch * 0.4;
  const on = [];
  const off = [];
  let col = 0;
  chars.forEach((ch, i2) => {
    const g2 = G[ch] ?? G["?"];
    const [from, to] = span(ch, g2);
    for (let c2 = from; c2 < to; c2++) {
      for (let row = 0; row < 7; row++) {
        const x2 = (col + c2 - from + 0.5) * pitch;
        const y3 = (row + 0.5) * pitch;
        (g2[row * 5 + c2] === "#" ? on : off).push(`M${x2 - r2} ${y3}a${r2} ${r2} 0 1 0 ${2 * r2} 0a${r2} ${r2} 0 1 0 ${-2 * r2} 0`);
      }
    }
    col += to - from + (i2 < chars.length - 1 ? 1 : 0);
  });
  const w2 = Math.max(1, col) * pitch;
  return w$1`<svg class="dots" width=${w2} height=${7 * pitch} viewBox="0 0 ${w2} ${7 * pitch}" aria-label=${text} role="img">
    <path d=${off.join("")} fill="currentColor" opacity="0.07"></path><path d=${on.join("")} fill="currentColor"></path></svg>`;
}
var __defProp$5 = Object.defineProperty;
var __getOwnPropDesc$9 = Object.getOwnPropertyDescriptor;
var __decorateClass$a = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$9(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$5(target, key, result);
  return result;
};
let RamsDisplay = class extends Piece {
  constructor() {
    super(...arguments);
    this.defaultFrame = "recessed";
    this.hostFrame = false;
    this.press = new Press(this, () => this.actionable() ? this.config : void 0);
  }
  firstUpdated() {
    this.ro = new ResizeObserver(() => this.measure());
    this.ro.observe(this);
  }
  updated() {
    this.measure();
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    (_a2 = this.ro) == null ? void 0 : _a2.disconnect();
  }
  /** The face and an outside title, laid out by the same cell rules as a button: mirrored bands, title beside on one centre line. */
  measure() {
    const c2 = this.config;
    const el = this.renderRoot.querySelector(".cell");
    if (!c2 || !el) return;
    const where = this.outside();
    const probe = this.renderRoot.querySelector(".probe");
    const gap = parseFloat(getComputedStyle(this).getPropertyValue("--_gap")) || 8;
    const next = layoutCell({ width: el.clientWidth, height: el.clientHeight, gap, shape: "fill", text: where, textWidth: probe ? Math.ceil(probe.getBoundingClientRect().width) + 2 : 0 });
    if (JSON.stringify(next) !== JSON.stringify(this.cell)) this.cell = next;
  }
  /** Where the title sits outside the face, if it does. */
  outside() {
    var _a2;
    const c2 = this.config;
    const where = c2.title_position ?? "below";
    return where !== "inside" && !!((_a2 = c2.title) == null ? void 0 : _a2.trim()) && (c2.show ?? "all") !== "title" ? where : void 0;
  }
  actionable() {
    var _a2;
    return !!((_a2 = this.config) == null ? void 0 : _a2.entity) || super.actionable();
  }
  signal() {
    var _a2;
    if (this.lamp()) return void 0;
    return readState(this.hass, (_a2 = this.config) == null ? void 0 : _a2.entity, this.config ?? {}).signal;
  }
  lamp() {
    var _a2;
    return !!((_a2 = this.config) == null ? void 0 : _a2.light) && this.config.light !== "none";
  }
  /** A large LCD with the value of one of your number sensors and its unit. */
  static getStubConfig(hass) {
    const e2 = pick(hass, ["sensor"], numeric);
    if (!e2) return { type: "custom:rams-display", title: "Temperature", text: "21.5", unit: "°C", size: "large", frame: "recessed", columns: 6, rows: 2 };
    const unit = typeof e2.attributes.unit_of_measurement === "string" ? e2.attributes.unit_of_measurement : void 0;
    return { type: "custom:rams-display", title: String(e2.attributes.friendly_name ?? "Value"), entity: e2.entity_id, ...unit ? { unit } : {}, size: "large", frame: "recessed", columns: 6, rows: 2 };
  }
  static getConfigElement() {
    return formEditor(this.getConfigForm());
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "text", selector: { text: {} } },
        { name: "entity", selector: { entity: {} } },
        { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "unit", selector: { text: {} } },
            dropdown("show", [["all", "Title and value"], ["value", "Value only"], ["title", "Title only"], ["none", "Nothing: icon or lamp only"]]),
            dropdown("size", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]]),
            dropdown("font", [["normal", "Normal"], ["dot", "Dot matrix"]], { label: "Lettering" }),
            dropdown("title_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"], ["inside", "Inside the display"]]),
            dropdown("align", [["center", "Centre"], ["start", "Left"], ["end", "Right"]], { label: "Text alignment" }),
            dropdown("light", [["none", "None"], ["left", "Left of the text"], ["right", "Right of the text"]], { label: "Lamp in the display", helper: "A lamp inside the display. It lights in the colour your state rules give. With nothing else shown it sits in the middle." })
          ]
        },
        ...layoutFields(),
        ...actionFields(),
        {
          type: "expandable",
          name: "",
          title: "State rules",
          schema: [
            { name: "rules_entity", selector: { entity: {} } },
            { name: "alert_when", selector: { state: { multiple: true } }, context: { filter_entity: "entity" } },
            valueRulesField(),
            stateColoursField()
          ]
        }
      ],
      computeLabel,
      computeHelper
    };
  }
  /** Dot spacing for the value: the dots are as high as the normal lettering of that size. */
  pitch() {
    var _a2;
    return { small: 2, medium: 2.4, large: 6 }[((_a2 = this.config) == null ? void 0 : _a2.size) ?? "medium"];
  }
  /** A dot spacing no larger than wanted, small enough for the text to fit across the display. */
  fitPitch(text, want) {
    var _a2;
    const room = (((_a2 = this.cell) == null ? void 0 : _a2.key.w) ?? 0) - 2 * 8 - 2;
    const cols = dotColumns(text);
    return room > 0 && cols > 0 ? Math.min(want, room / cols) : want;
  }
  /** The value and its unit, in the normal typeface or as dots. */
  valueText() {
    const c2 = this.config;
    if (c2.font === "dot") {
      const pitch = this.pitch();
      return b`<span class="txt dot">${dotText(this.value(), pitch)}${c2.unit ? b`<span class="unit">${dotText(c2.unit, pitch * 0.6)}</span>` : A}</span>`;
    }
    return b`<span class="txt">${this.value()}${c2.unit ? b`<span class="unit">${c2.unit}</span>` : A}</span>`;
  }
  value() {
    var _a2;
    const c2 = this.config;
    if (!c2.entity) return c2.text ?? "";
    const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity];
    if (!entity) return "–";
    return formatValue(this.hass, c2.entity, c2.attribute);
  }
  render() {
    var _a2;
    const c2 = this.config;
    if (!c2) return A;
    const title = ((_a2 = c2.title) == null ? void 0 : _a2.trim()) ?? "";
    const outside = !!this.outside();
    const inside = !!title && !outside;
    const show = c2.show ?? "all";
    const light = !this.lamp() ? "none" : show === "none" && !c2.icon ? "only" : c2.light;
    const notext = show === "none" && light !== "only";
    const showTitle = inside && (show === "all" || show === "title");
    const showValue = show === "all" || show === "value";
    const cls = [c2.align ?? "center", c2.size ?? "medium", showTitle && light !== "only" ? "has-title" : "", notext ? "notext" : "", !showValue ? "noval" : "", light !== "none" ? `lamp-${light}` : ""].filter(Boolean).join(" ");
    const tone = light !== "none" ? readState(this.hass, c2.entity, c2).signal : void 0;
    const face = [c2.frame ?? this.defaultFrame, this.hasAttribute("signal") ? "sig" : ""].filter((x2) => x2 && x2 !== "none").join(" ");
    const L2 = this.cell;
    const box = (r2) => `left:${r2.x}px; top:${r2.y}px; width:${r2.w}px; height:${r2.h}px`;
    return b`<div class="cell">
      ${outside ? b`<span class="probe">${title}</span>` : A}
      ${outside && (L2 == null ? void 0 : L2.text) ? b`<span class="outer ${L2.text.align}" style=${box(L2.text)}>${title}</span>` : A}
      <div class="face ${face}" style=${L2 ? box(L2.key) : "visibility:hidden"} @pointerdown=${this.press.down} @pointerup=${this.press.up} @pointerleave=${this.press.up} @click=${this.press.click}>
        <div class="box ${cls}">
          ${light !== "none" ? b`<i class="lamp ${tone ? `on ${tone}` : ""}"></i>` : A}
          ${light === "only" ? A : b`<div class="block">
            ${showTitle ? b`<span class="title">${c2.font === "dot" ? dotText(title, this.fitPitch(title, this.pitch() * 0.6)) : title}</span>` : A}
            <span class="value">${c2.icon ? b`<ha-icon class="ico" .icon=${c2.icon}></ha-icon>` : A}${showValue ? this.valueText() : A}</span>
          </div>`}
        </div>
      </div>
    </div>`;
  }
};
RamsDisplay.styles = [
  tokens,
  faceStyles,
  i$3`
      /* the lamp and the text are one group, centred; spare room goes outside it */
      .box { box-sizing: border-box; height: 100%; display: flex; align-items: center; gap: 8px; }
      .box.lamp-right { flex-direction: row-reverse; }
      .box.lamp-only { justify-content: center; }
      .block { flex: 1; min-width: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 2px; }
      .start .block { align-items: flex-start; text-align: left; }
      .center .block { align-items: center; text-align: center; }
      .end .block { align-items: flex-end; text-align: right; }
      /* no text: the icon and the lamp sit together, on the side the alignment says */
      .notext .block { flex: none; }
      /* icon and lamp on one centre line */
      .noval .ico { margin: 0; }
      .notext.start { justify-content: flex-start; } .notext.center { justify-content: center; } .notext.end { justify-content: flex-end; }
      .notext.lamp-right.start { justify-content: flex-end; } .notext.lamp-right.end { justify-content: flex-start; }
      /* a lamp with its label beside it: the lamp keeps a fixed column, so lamps line up from card to card, and the label takes all the room that is left, next to its lamp */
      .has-title { padding: 8px 0; }
      .cell { position: relative; height: 100%; min-height: var(--_min, 24px); }
      .cell > .face { position: absolute; overflow: hidden; }
      .cell > .outer { position: absolute; height: 12px; line-height: 12px; max-width: none; padding: 0; }
      .outer.left { text-align: left; } .outer.right { text-align: right; } .outer.center { text-align: center; }
      .probe { position: absolute; visibility: hidden; white-space: nowrap; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; }
      .face .box { gap: 8px; }
      .txt.dot { gap: 0.25em; align-items: flex-end; }
      .txt.dot .unit { display: inline-flex; color: inherit; opacity: 0.85; }
      .dots { display: block; overflow: visible; }
      .lamp { flex: none; width: 12px; height: 12px; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); }
      .lamp-only .lamp { width: 16px; height: 16px; }
      .lamp.on { background: var(--l); box-shadow: 0 0 max(var(--_glow), 6px) 1px color-mix(in srgb, var(--l) 85%, transparent), inset 0 0 2px rgba(255, 255, 255, 0.6); }
      ${toneVars(".lamp", "--l", { red: "var(--_alert)" })}
      .title { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); }
      /* icon and text on one centre line; the unit sits on the text's baseline */
      .value { display: flex; align-items: center; line-height: 1.1; }
      .txt { display: flex; align-items: baseline; gap: 3px; white-space: nowrap; }
      .ico { --mdc-icon-size: 1.1em; flex: none; display: inline-flex; align-items: center; justify-content: center; width: 1.1em; height: 1.1em; margin-right: 6px; }
      .small .value { font-size: 12px; }
      .medium .value { font-size: 16px; }
      .large .value { font-size: 44px; letter-spacing: -0.02em; }
      .unit { font-size: max(0.45em, 11px); color: var(--_muted); letter-spacing: 0; }
    `
];
__decorateClass$a([
  r()
], RamsDisplay.prototype, "cell", 2);
RamsDisplay = __decorateClass$a([
  t("rams-display")
], RamsDisplay);
var __getOwnPropDesc$8 = Object.getOwnPropertyDescriptor;
var __decorateClass$9 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$8(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(result) || result;
  return result;
};
let RamsLabel = class extends Piece {
  constructor() {
    super(...arguments);
    this.hostFrame = false;
    this.press = new Press(this, () => this.actionable() ? this.config : void 0);
  }
  actionable() {
    var _a2;
    return !!((_a2 = this.config) == null ? void 0 : _a2.entity) || super.actionable();
  }
  signal() {
    var _a2;
    return readState(this.hass, (_a2 = this.config) == null ? void 0 : _a2.entity, this.config ?? {}).signal;
  }
  static getStubConfig() {
    return { type: "custom:rams-label", text: "Living room", line: "beside", size: "medium", columns: 12 };
  }
  static getConfigElement() {
    return formEditor(this.getConfigForm());
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "text", selector: { text: {} } },
        { name: "entity", selector: { entity: {} } },
        { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "unit", selector: { text: {} } },
            dropdown("size", SIZES$1),
            dropdown("align", [["start", "Left"], ["center", "Centre"], ["end", "Right"]]),
            dropdown("line", [["none", "None"], ["beside", "Beside the text"], ["below", "Below the text"]], { helper: "Beside: the line fills the free space, on both sides of centred text or on the far side of text aligned left or right." })
          ]
        },
        ...layoutFields(false),
        ...actionFields(),
        {
          type: "expandable",
          name: "",
          title: "State rules",
          schema: [
            { name: "rules_entity", selector: { entity: {} } },
            valueRulesField(),
            stateColoursField()
          ]
        }
      ],
      computeLabel,
      computeHelper: (s2) => s2.name === "rows" ? "Only used inside a Rams panel. A label is half a row high (0.5) unless you say otherwise." : computeHelper(s2)
    };
  }
  /** A label defaults to half a row; the panel reads this. */
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 1, min_rows: 1 };
  }
  value() {
    var _a2;
    const c2 = this.config;
    if (!c2.entity) return c2.text ?? "";
    const e2 = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity];
    if (!e2) return "–";
    return formatValue(this.hass, c2.entity, c2.attribute);
  }
  render() {
    const c2 = this.config;
    if (!c2) return A;
    const line = c2.line ?? "none";
    const beside = line === "beside";
    const align = c2.align ?? (beside ? "center" : "start");
    const cls = [align, c2.size ?? "small", line === "below" || line === "above" ? line : ""].filter(Boolean).join(" ");
    return b`<div class="lab ${cls}" @pointerdown=${this.press.down} @pointerup=${this.press.up} @pointerleave=${this.press.up} @click=${this.press.click}>
      ${beside && align !== "start" ? b`<i class="rule"></i>` : A}
      <span class="t">${c2.icon ? b`<ha-icon class="ico" .icon=${c2.icon}></ha-icon>` : A}${this.value()}${c2.unit ? b`<span class="unit">${c2.unit}</span>` : A}</span>
      ${beside && align !== "end" ? b`<i class="rule"></i>` : A}
    </div>`;
  }
};
RamsLabel.styles = [
  tokens,
  i$3`
      :host { display: block; min-width: 0; }
      .lab { box-sizing: border-box; height: 100%; min-height: 0; display: flex; align-items: center; gap: var(--_gap); min-width: 0; color: var(--_ink); }
      .lab.start { justify-content: flex-start; } .lab.center { justify-content: center; } .lab.end { justify-content: flex-end; }
      .t { display: inline-flex; align-items: baseline; gap: 3px; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-transform: uppercase; letter-spacing: 0.1em; color: var(--_muted); }
      :host([signal]) .t { color: var(--_sig); }
      .ico { --mdc-icon-size: 1.1em; flex: none; align-self: center; margin-right: 6px; }
      .unit { font-size: 0.85em; letter-spacing: 0; }
      /* small is the size of every label and title on the other cards; medium and large follow the display's small and medium */
      .small .t { font-size: 10px; }
      .medium .t { font-size: 12px; }
      .large .t { font-size: 16px; letter-spacing: 0.08em; }
      .rule { flex: 1; min-width: 12px; height: 1px; background: color-mix(in srgb, var(--_muted) 55%, transparent); }
      .lab.below, .lab.above { position: relative; }
      .lab.below::after, .lab.above::after { content: ""; position: absolute; left: 0; right: 0; height: 1px; background: color-mix(in srgb, var(--_muted) 55%, transparent); }
      .lab.below::after { bottom: 0; } .lab.above::after { top: 0; }
      :host([actionable]) .lab { cursor: pointer; }
    `
];
RamsLabel = __decorateClass$9([
  t("rams-label")
], RamsLabel);
var __defProp$4 = Object.defineProperty;
var __decorateClass$8 = (decorators, target, key, kind) => {
  var result = void 0;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(target, key, result) || result;
  if (result) __defProp$4(target, key, result);
  return result;
};
class RamsPanelEditor extends i {
  constructor() {
    super(...arguments);
    this.stackOk = !!customElements.get("hui-stack-card-editor");
    this.columnsChanged = (e2) => {
      e2.stopPropagation();
      const original = this.config;
      const value = { ...e2.detail.value };
      for (const [key, def] of Object.entries({ columns: 12, spacing: 8, frame: "raised" })) if (value[key] === def && !(key in original)) delete value[key];
      this.emit({ ...value, type: this.config.type, cards: this.config.cards });
    };
    this.cardsChanged = (e2) => {
      e2.stopPropagation();
      this.emit({ ...this.config, cards: e2.detail.config.cards ?? [] });
    };
    this.helper = (s2) => s2.name === "spacing" ? "Space between pieces, in px. A panel inside another panel uses the outer panel's spacing, so its pieces stay on the same grid; with frame None it behaves as if it were not nested." : s2.name === "stretch" ? "Off: every column is as wide as half a row, so cells are square and the panel is centred. On: the columns share the full width." : s2.name === "screws" ? "A screw in each corner, not on a panel inside a panel. The panel gets a wider margin so the pieces keep clear of them." : s2.name === "columns" ? "Inside another panel this is also the panel's width, in the parent's grid units." : s2.name === "rows" ? "Only used inside another panel: the height in the parent's grid units. Left empty, it takes what its content needs." : void 0;
  }
  setConfig(config) {
    this.config = config;
  }
  emit(config) {
    this.lastCards = config.cards;
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  /** Hand the current pieces to HA's stack editor, only when they changed from outside it. */
  updated() {
    var _a2;
    const editor = this.renderRoot.querySelector("hui-stack-card-editor");
    this.hideStackTitle(editor == null ? void 0 : editor.shadowRoot);
    const cards = ((_a2 = this.config) == null ? void 0 : _a2.cards) ?? [];
    if (editor && cards !== this.lastCards) {
      this.lastCards = cards;
      editor.setConfig({ type: "vertical-stack", cards });
    }
  }
  /** The stack editor brings its own "Title" field; the panel has a real one, so hide the stray copy. */
  hideStackTitle(root) {
    if (!root || root.querySelector("style[data-rams]")) return;
    const style = document.createElement("style");
    style.dataset.rams = "";
    style.textContent = "ha-form { display: none; }";
    root.append(style);
  }
  render() {
    if (!this.config || !this.hass) return A;
    const c2 = this.config;
    const schema = [
      { name: "title", selector: { text: {} } },
      { type: "grid", name: "", schema: [num$1("columns", 1, 24), num$1("spacing", 0, 24), dropdown("frame", FRAMES)] },
      { name: "background", selector: { color_rgb: {} } },
      { name: "screws", selector: { boolean: {} } },
      { name: "stretch", label: "Stretch to the full width", selector: { boolean: {} } },
      {
        type: "expandable",
        name: "",
        title: "Size in panel",
        schema: [num$1("rows", 0.5, 24, { step: 0.5 })]
      },
      ...actionFields()
    ];
    const data = { ...c2, columns: c2.columns ?? 12, spacing: c2.spacing ?? 8, frame: c2.frame ?? "raised" };
    return b`
      <ha-form .hass=${this.hass} .data=${data} .schema=${schema} .computeLabel=${(s2) => s2.name === "columns" ? "grid columns" : computeLabel(s2)} .computeHelper=${this.helper} @value-changed=${this.columnsChanged}></ha-form>
      ${this.stackOk ? b`<hui-stack-card-editor
            .hass=${this.hass}
            .lovelace=${this.lovelace}
            @config-changed=${this.cardsChanged}
          ></hui-stack-card-editor>` : b`<p>The visual piece editor is not available in this Home Assistant version. Use "Show code editor" to edit the cards.</p>`}
    `;
  }
}
__decorateClass$8([
  n2({ attribute: false })
], RamsPanelEditor.prototype, "hass");
__decorateClass$8([
  n2({ attribute: false })
], RamsPanelEditor.prototype, "lovelace");
__decorateClass$8([
  n2({ attribute: false })
], RamsPanelEditor.prototype, "config");
if (!customElements.get("rams-panel-editor")) customElements.define("rams-panel-editor", RamsPanelEditor);
async function loadPanelEditor() {
  try {
    const helpers = await window.loadCardHelpers();
    helpers.createCardElement({ type: "vertical-stack", cards: [] });
    await customElements.whenDefined("hui-vertical-stack-card");
    await customElements.get("hui-vertical-stack-card").getConfigElement();
    await customElements.whenDefined("hui-stack-card-editor");
  } catch {
  }
  return document.createElement("rams-panel-editor");
}
var __getOwnPropDesc$7 = Object.getOwnPropertyDescriptor;
var __decorateClass$7 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$7(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(result) || result;
  return result;
};
const BASE_GAP = 8;
const CARD_RADIUS = 17;
let RamsPanel = class extends Piece {
  constructor() {
    super(...arguments);
    this.defaultFrame = "raised";
    this.hostFrame = false;
    this.press = new Press(this, () => this.config);
    this.needed = 1;
    this.fit = () => {
      var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
      const plate = (_a2 = this.shadowRoot) == null ? void 0 : _a2.querySelector(".plate");
      const grid = (_b = this.shadowRoot) == null ? void 0 : _b.querySelector(".grid");
      if (!plate || !grid) return;
      const cs = getComputedStyle(plate);
      const px = (v2) => parseFloat(v2) || 0;
      const title = ((_d = (_c = this.shadowRoot) == null ? void 0 : _c.querySelector(".title")) == null ? void 0 : _d.offsetHeight) ?? 0;
      const nested = this.isNested();
      if (nested !== this.hasAttribute("nested")) {
        this.toggleAttribute("nested", nested);
        this.applySpacing();
        this.requestUpdate();
      }
      const row = px(cs.getPropertyValue("--_row")) || 56;
      const gap = px(cs.getPropertyValue("--_gap")) || 8;
      const half = (row - gap) / 2;
      const titled = title ? title + gap : 0;
      const tracks = getComputedStyle(grid).gridTemplateRows.split(" ").map(px).filter((v2) => v2 > 0);
      const gridH = tracks.length ? tracks.reduce((a2, b2) => a2 + b2, 0) + (tracks.length - 1) * px(getComputedStyle(grid).rowGap) : grid.offsetHeight;
      if (nested) {
        const halves = Math.max(1, Math.round((titled + gridH + gap) / (half + gap)));
        const span2 = typeof ((_e = this.config) == null ? void 0 : _e.rows) === "number" ? this.config.rows : halves / 2;
        this.needed = span2;
        this.reportRows(span2);
        const framed = (((_f = this.config) == null ? void 0 : _f.frame) ?? this.defaultFrame) !== "none";
        const h22 = `${2 * span2 * half + (2 * span2 - 1) * gap + (framed ? gap : 0)}px`;
        if (plate.style.minHeight !== h22) plate.style.minHeight = h22;
        return;
      }
      const haGap = px(getComputedStyle(this).getPropertyValue("--row-gap")) || BASE_GAP;
      const body = this.shadowRoot.querySelector(".body");
      const padX = px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth);
      const padY = px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth);
      const content = titled + gridH;
      const innerW = Math.max(0, this.clientWidth - padX);
      const cols = ((_g = this.config) == null ? void 0 : _g.columns) ?? 12;
      const studsW = cols * (half + gap) - gap;
      let scale = 1;
      if (!((_h = this.config) == null ? void 0 : _h.stretch) && innerW > 0 && innerW < studsW - 0.5) scale = innerW / studsW;
      const set = (_j = (_i = this.config) == null ? void 0 : _i.grid_options) == null ? void 0 : _j.rows;
      const fixed = typeof set === "number" ? set * row + (set - 1) * haGap : 0;
      if (fixed && padY + content * scale > fixed + 0.5) scale = Math.max(0.1, (fixed - padY) / content);
      const drawn = fixed || Math.ceil(padY + content * scale);
      this.needed = typeof set === "number" ? set : Math.max(1, Math.ceil((drawn - 0.5 + haGap) / (row + haGap)));
      const h2 = `${drawn}px`;
      if (plate.style.minHeight !== h2) plate.style.minHeight = h2;
      if (plate.style.zoom) plate.style.zoom = "";
      const shrink = scale < 1 && innerW > 0;
      body.classList.toggle("scaled", shrink);
      const set_ = (k2, v2) => {
        if (body.style.getPropertyValue(k2) !== v2) body.style.setProperty(k2, v2);
      };
      const w2 = ((_k = this.config) == null ? void 0 : _k.stretch) ? innerW / scale : studsW;
      set_("width", shrink ? `${w2}px` : "");
      set_("height", shrink ? `${content}px` : "");
      set_("left", shrink ? `${px(cs.paddingLeft) + px(cs.borderLeftWidth) + (innerW - w2 * scale) / 2}px` : "");
      set_("top", shrink ? `${px(cs.paddingTop) + px(cs.borderTopWidth)}px` : "");
      set_("transform", shrink ? `scale(${scale})` : "");
    };
    this.valueSizes = /* @__PURE__ */ new Map();
    this.onValueSize = (e2) => {
      if (this.hasAttribute("nested")) return;
      const dial = e2.composedPath()[0];
      this.valueSizes.set(dial, e2.detail.size);
      for (const d2 of [...this.valueSizes.keys()]) if (!d2.isConnected) this.valueSizes.delete(d2);
      const cap = Math.min(...this.valueSizes.values());
      for (const d2 of this.valueSizes.keys()) if (d2.valueCap !== cap) d2.valueCap = cap;
      e2.stopPropagation();
    };
    this.onRows = (e2) => {
      const card = e2.composedPath().find((n3) => n3.localName === "hui-card");
      if (card) card.style.gridRow = `span ${e2.detail.rows * 2}`;
      e2.stopPropagation();
    };
    this.fits = (e2) => !e2.composedPath().some((n3) => {
      var _a2;
      return n3 !== this && ((_a2 = n3.hasAttribute) == null ? void 0 : _a2.call(n3, "actionable"));
    });
    this.onClick = (e2) => {
      if (this.fits(e2)) this.press.click();
    };
    this.onDown = (e2) => {
      if (this.fits(e2)) this.press.down();
    };
  }
  static getStubConfig() {
    const cards = [
      { type: "custom:rams-label", text: "Living room", line: "below", columns: 12 },
      { type: "custom:rams-display", title: "Temperature", text: "21.5", unit: "°C", size: "large", frame: "recessed", columns: 8, rows: 2 },
      { type: "custom:rams-dial", title: "Target", value: 21, min: 10, max: 30, interval: 1, major: 5, unit: "°C", start_angle: -120, end_angle: 120, columns: 4, rows: 3 },
      { type: "custom:rams-ruler", value: 40, min: 0, max: 100, interval: 5, major: 25, labels: true, columns: 8, rows: 1 },
      { type: "custom:rams-button", name: "Rewind", icon: "mdi:rewind", shape: "wide", columns: 4, rows: 1 },
      { type: "custom:rams-button", name: "Play", icon: "mdi:play", shape: "wide", tone: "orange", columns: 4, rows: 1 },
      { type: "custom:rams-button", name: "Stop", icon: "mdi:stop", shape: "wide", columns: 4, rows: 1 },
      { type: "custom:rams-button", name: "Lamp", icon: "mdi:lightbulb-outline", columns: 3, rows: 2 },
      { type: "custom:rams-button", name: "Fan", icon: "mdi:fan", columns: 3, rows: 2 },
      { type: "custom:rams-button", name: "Scene", icon: "mdi:palette-outline", shape: "round", columns: 3, rows: 2 },
      { type: "custom:rams-button", name: "Alarm", icon: "mdi:shield-outline", shape: "round", tone: "green", columns: 3, rows: 2 }
    ];
    return { type: "custom:rams-panel", columns: 12, cards };
  }
  static async getConfigElement() {
    return loadPanelEditor();
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_rows: this.needed };
  }
  /** One base radius and one gap: both come from the panel's spacing, so the corners stay concentric. */
  willUpdate(changed) {
    super.willUpdate(changed);
    if (!changed.has("config")) return;
    this.applySpacing();
  }
  /** A panel inside a panel takes the outer panel's gap, so its grid continues the outer grid; only the outermost panel sets it. */
  applySpacing() {
    var _a2;
    if (this.hasAttribute("nested")) {
      this.style.removeProperty("--rams-gap");
      this.style.removeProperty("--rams-radius");
      return;
    }
    const gap = ((_a2 = this.config) == null ? void 0 : _a2.spacing) ?? BASE_GAP;
    this.style.setProperty("--rams-gap", `${gap}px`);
    const card = parseFloat(getComputedStyle(this).getPropertyValue("--rams-card-radius")) || CARD_RADIUS;
    this.style.setProperty("--rams-radius", `${Math.max(0, card - 1 - gap)}px`);
  }
  /** True when this panel sits inside another panel (through hui-card and shadow roots). */
  isNested() {
    let n3 = this.parentNode;
    while (n3) {
      n3 = n3 instanceof ShadowRoot ? n3.host : n3;
      if (n3.localName === "rams-panel") return true;
      n3 = n3.parentNode ?? n3.host ?? null;
    }
    return false;
  }
  updated() {
    var _a2;
    const grid = (_a2 = this.shadowRoot) == null ? void 0 : _a2.querySelector(".grid");
    if (grid && !this.watcher) {
      this.watcher = new ResizeObserver(this.fit);
      this.watcher.observe(grid);
      this.watcher.observe(this);
    }
    this.fit();
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    (_a2 = this.watcher) == null ? void 0 : _a2.disconnect();
    this.watcher = void 0;
  }
  /** Rows a card takes: what it says, else one (a label: half a row). */
  rowsOf(card) {
    return typeof card.rows === "number" ? card.rows : card.type === "custom:rams-label" ? 0.5 : 1;
  }
  render() {
    const c2 = this.config;
    if (!c2) return A;
    const cols = c2.columns ?? 12;
    const frame = c2.frame ?? this.defaultFrame;
    const screws = !!c2.screws && frame !== "none" && !this.hasAttribute("nested");
    const studs = !c2.stretch;
    return b`<div style=${cssColour(c2.background) && frame !== "none" ? `background: ${cssColour(c2.background)}` : ""} class="plate f-${frame} ${screws ? "screwed" : ""} ${studs ? "studs" : ""}" @rams-rows=${this.onRows} @rams-value-size=${this.onValueSize} @click=${this.onClick} @pointerdown=${this.onDown} @pointerup=${this.press.up} @pointerleave=${this.press.up}>
      ${screws ? b`<i class="screw tl"></i><i class="screw tr"></i><i class="screw bl"></i><i class="screw br"></i>` : A}
      <div class="body">
      ${c2.title ? b`<div class="title">${c2.title}</div>` : A}
      <div class="grid" style="grid-template-columns: repeat(${cols}, ${studs ? "minmax(0, var(--_half))" : "minmax(0, 1fr)"})">
        ${(c2.cards ?? []).map(
      (card) => b`<hui-card
            .config=${card}
            .hass=${this.hass}
            style="grid-column: ${card.columns ? `span ${Math.min(card.columns, cols)}` : "1 / -1"}; grid-row: span ${Math.max(1, Math.round(2 * this.rowsOf(card)))}"
          ></hui-card>`
    )}
      </div>
      </div>
    </div>`;
  }
};
RamsPanel.styles = [
  tokens,
  i$3`
      .plate { display: flex; flex-direction: column; justify-content: flex-start; box-sizing: border-box; height: 100%; padding: var(--_gap); border-radius: max(var(--_card-radius), calc(var(--_radius) + var(--_gap) + 1px)); } /* + the 1 px border: the pieces inside are gap + 1 px in, so all corners share one centre */
      .plate.f-outline, .plate.f-recessed, .plate.f-black, .plate.f-raised { background: var(--_plate); border: var(--_border); }
      .plate.f-recessed { background: var(--_lcd-bg); color: var(--_lcd-ink); --_ink: var(--_lcd-ink); --_muted: var(--_lcd-muted); --rams-ink: var(--_lcd-ink); --rams-muted: var(--_lcd-muted); box-shadow: var(--_inset); }
      .plate.f-black { background: var(--_led-bg); color: var(--_led-ink); --_ink: var(--_led-ink); --_muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); --rams-ink: var(--_led-ink); --rams-muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.35); text-shadow: 0 0 6px color-mix(in srgb, var(--_led-ink) 40%, transparent); }
      .plate.f-raised { box-shadow: var(--_raised); }
      .plate.screwed { position: relative; padding: calc(var(--_gap) + 18px); }
      .screw { position: absolute; width: 11px; height: 11px; border-radius: 50%; box-sizing: border-box; pointer-events: none;
        background: radial-gradient(circle at 38% 30%, color-mix(in srgb, var(--_cap) 70%, #fff), color-mix(in srgb, var(--_cap) 85%, #000) 80%);
        box-shadow: 0 0 0 1px color-mix(in srgb, var(--_ink) 30%, transparent), 0 1px 1px rgba(255, 255, 255, 0.7), inset 0 -1px 1px rgba(0, 0, 0, 0.18); }
      .screw::before, .screw::after { content: ""; position: absolute; left: 50%; top: 50%; width: 7px; height: 1.5px; margin: -0.75px 0 0 -3.5px; border-radius: 1px; background: color-mix(in srgb, var(--_ink) 78%, transparent); transform: rotate(45deg); }
      .screw::after { transform: rotate(-45deg); }
      .screw.tl { top: 9px; left: 9px; } .screw.tr { top: 9px; right: 9px; } .screw.bl { bottom: 9px; left: 9px; } .screw.br { bottom: 9px; right: 9px; }
      .plate.f-none { padding: 0; border-radius: 0; }
      /* the title takes exactly one half row and its gap, so the grid below stays on the outer grid's lines */
      .title { flex: none; box-sizing: border-box; height: calc((var(--_row) - var(--_gap)) / 2); margin-bottom: var(--_gap); padding: 0; display: flex; align-items: center; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); }
      /* the plate always fills the card HA gives it; the body (title and pieces) sits inside, and shrinks evenly when it does not fit */
      .plate { position: relative; }
      .body { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
      .body.scaled { position: absolute; flex: none; transform-origin: 0 0; }
      /* square studs: the pieces are as wide as their columns and sit centred in the plate */
      .plate.studs .body:not(.scaled) { width: max-content; max-width: 100%; margin-inline: auto; }
      /* the pieces always start at the top; space left over (a taller neighbour in the same row) stays at the bottom, inside the plate */
      /* the grid counts in half rows: two of them and the gap between make one row, so a label (half a row) and a whole row line up */
      .grid { --rams-card-radius: var(--_radius); --_half: calc((var(--_row) - var(--_gap)) / 2); display: grid; gap: var(--_gap); grid-auto-rows: var(--_half); }
      /* A panel inside a panel draws its frame in the surrounding gap, so its grid continues the outer grid's lines. */
      :host([nested]) .plate { width: auto; max-width: none; margin: calc(var(--_gap) / -2); padding: calc(var(--_gap) / 2 - 1px); height: calc(100% + var(--_gap)); border-radius: calc(var(--_radius) + var(--_gap) / 2); }
      :host([nested]) .plate.f-none { margin: 0; padding: 0; height: 100%; }
      :host([nested]) .plate.studs .body { width: auto; margin-inline: 0; }
      hui-card { min-width: 0; }
    `
];
RamsPanel = __decorateClass$7([
  t("rams-panel")
], RamsPanel);
var __defProp$3 = Object.defineProperty;
var __getOwnPropDesc$6 = Object.getOwnPropertyDescriptor;
var __decorateClass$6 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$6(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$3(target, key, result);
  return result;
};
let RamsRuler = class extends Piece {
  constructor() {
    super();
    this.press = new Press(this, () => this.actionable() ? this.config : void 0);
    this.onCancel = () => {
      this.drag = void 0;
    };
    this.addEventListener("pointerdown", this.press.down);
    this.addEventListener("pointerup", this.press.up);
    this.addEventListener("pointerleave", this.press.up);
    this.addEventListener("click", this.press.click);
  }
  /** Tap and hold actions work unless touch to set is on: then a touch sets the value. */
  actionable() {
    var _a2;
    return !((_a2 = this.config) == null ? void 0 : _a2.interactive) && super.actionable();
  }
  /** Display: black is drawn round the gauge alone (see .frm), not round the whole card with its title. */
  willUpdate(changed) {
    var _a2;
    super.willUpdate(changed);
    if (changed.has("config") && ((_a2 = this.config) == null ? void 0 : _a2.frame) === "black") this.setAttribute("frame", "none");
  }
  static getStubConfig() {
    return { type: "custom:rams-ruler", title: "Level", gauges: [{ value: 40, min: 0, max: 100, interval: 5, major: 25, unit: "%" }], labels: true, columns: 6, rows: 2 };
  }
  static getConfigForm() {
    const number = (label) => ({ label, selector: { number: { step: "any", mode: "box" } } });
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "gauges",
          selector: {
            object: {
              multiple: true,
              label_field: "entity",
              description_field: "name",
              fields: {
                entity: { label: "Entity", selector: { entity: {} } },
                attribute: { label: "Attribute", selector: { text: {} } },
                name: { label: "Name", selector: { text: {} } },
                unit: { label: "Unit", selector: { text: {} } },
                min: number("Minimum"),
                max: number("Maximum"),
                step: number("Step"),
                interval: number("Small ticks every"),
                major: number("Thick ticks (numbers) every"),
                setpoint: { label: "Setpoint entity", selector: { entity: {} } },
                setpoint_value: number("Setpoint (fixed)"),
                value: number("Value (fixed)")
              }
            }
          }
        },
        { name: "interactive", selector: { boolean: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            dropdown("orientation", [["horizontal", "Horizontal"], ["vertical", "Vertical"]]),
            dropdown("title_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"]])
          ]
        },
        { name: "labels", selector: { boolean: {} } },
        dropdown("scale_side", [["normal", "Left, or below"], ["other", "Right, or above"], ["outside", "Outside: mirrored"]]),
        { name: "reverse", selector: { boolean: {} } },
        { name: "number", selector: { boolean: {} } },
        { name: "centre", selector: { boolean: {} } },
        ...layoutFields(),
        ...actionFields()
      ],
      computeLabel,
      computeHelper
    };
  }
  /** The scales. A gauge from before (one entity, set on the card itself) is one scale. */
  tracks() {
    var _a2;
    const c2 = this.config;
    if ((_a2 = c2.gauges) == null ? void 0 : _a2.length) return c2.gauges;
    return [{ entity: c2.entity, attribute: c2.attribute, name: c2.name, unit: c2.unit, min: c2.min, max: c2.max, step: c2.step, interval: c2.interval, major: c2.major, setpoint: c2.setpoint ?? c2.target_entity, setpoint_attribute: c2.target_attribute, setpoint_value: c2.setpoint_value, value: c2.value }];
  }
  view(t2) {
    const d2 = defaultRange(this.hass, t2.entity);
    const min = t2.min ?? d2.min, max = t2.max ?? d2.max, step = t2.step ?? d2.step;
    const span2 = max - min;
    const steps = t2.interval && t2.interval > 0 && span2 > 0 ? Math.min(200, Math.max(1, Math.round(span2 / t2.interval))) : 20;
    return { min, max, step, span: span2, steps };
  }
  frac(v2, min, max) {
    return v2 === void 0 ? void 0 : Math.min(1, Math.max(0, (v2 - min) / (max - min)));
  }
  fromPointer(e2, el, t2) {
    var _a2, _b;
    const r2 = this.view(t2);
    const box = el.getBoundingClientRect();
    const raw = ((_a2 = this.config) == null ? void 0 : _a2.orientation) === "vertical" ? Math.min(1, Math.max(0, 1 - (e2.clientY - box.top) / box.height)) : Math.min(1, Math.max(0, (e2.clientX - box.left) / box.width));
    const f2 = ((_b = this.config) == null ? void 0 : _b.reverse) ? 1 - raw : raw;
    return clamp(r2.min + f2 * (r2.max - r2.min), r2);
  }
  onDown(e2, i2, t2) {
    var _a2;
    if (!((_a2 = this.config) == null ? void 0 : _a2.interactive)) return;
    const el = e2.currentTarget;
    el.setPointerCapture(e2.pointerId);
    this.drag = { i: i2, v: this.fromPointer(e2, el, t2) };
  }
  onMove(e2, i2, t2) {
    var _a2;
    if (((_a2 = this.drag) == null ? void 0 : _a2.i) !== i2) return;
    this.drag = { i: i2, v: this.fromPointer(e2, e2.currentTarget, t2) };
  }
  /** Lets go: the value goes to the entity of the scale that was touched, and to no other. */
  onUp(t2) {
    if (this.drag !== void 0 && this.hass && t2.entity) void writeNumber(this.hass, t2.entity, this.drag.v);
    this.drag = void 0;
  }
  /** Whether this scale has its numbers and ticks on the other side. */
  flipped(i2, n3) {
    var _a2, _b;
    const side = (_a2 = this.config) == null ? void 0 : _a2.scale_side;
    if (side === "other") return true;
    if (side !== "outside") return false;
    return ((_b = this.config) == null ? void 0 : _b.orientation) === "vertical" ? i2 >= Math.ceil(n3 / 2) : i2 < Math.floor(n3 / 2);
  }
  lab(v2) {
    var _a2;
    return `${v2 > 0 && ((_a2 = this.config) == null ? void 0 : _a2.centre) ? "+" : ""}${Math.round(v2 * 100) / 100}`;
  }
  firstUpdated() {
    this.ro = new ResizeObserver(() => this.measure());
    this.ro.observe(this);
  }
  updated() {
    this.measure();
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    (_a2 = this.ro) == null ? void 0 : _a2.disconnect();
  }
  /** Gives each slot the size of the barrel and its own offset in it, so the metal's highlights line up. */
  alignSlots() {
    const barrel = this.renderRoot.querySelector(".wrap.barrel");
    if (!barrel) return;
    const b2 = barrel.getBoundingClientRect();
    this.renderRoot.querySelectorAll(".slot").forEach((sl) => {
      const r2 = sl.getBoundingClientRect();
      sl.style.setProperty("--ww", `${b2.width}px`);
      sl.style.setProperty("--wh", `${b2.height}px`);
      sl.style.setProperty("--sx", `${r2.left - b2.left + sl.clientLeft}px`);
      sl.style.setProperty("--sy", `${r2.top - b2.top + sl.clientTop}px`);
    });
  }
  /** The scales with their numbers are the object: centred in the cell, the title attached to it by the cell rules. */
  measure() {
    var _a2;
    const vertical2 = (x2) => x2.orientation === "vertical";
    const c2 = this.config;
    const el = this.renderRoot.querySelector(".cell");
    if (!c2 || !el) return;
    this.alignSlots();
    const wrap = this.renderRoot.querySelector(".frm");
    const probe = this.renderRoot.querySelector(".probe");
    const gap = parseFloat(getComputedStyle(this).getPropertyValue("--_gap")) || 8;
    const title = ((_a2 = c2.title) == null ? void 0 : _a2.trim()) ? c2.title_position ?? "below" : void 0;
    const sp = c2.frame === "black" ? 8 : 4;
    const next = layoutCell({
      width: el.clientWidth,
      height: el.clientHeight,
      gap,
      shape: "fill",
      text: title,
      textWidth: probe ? Math.ceil(probe.getBoundingClientRect().width) + 2 : 0,
      objectHeight: c2.orientation === "vertical" ? void 0 : wrap == null ? void 0 : wrap.offsetHeight
    });
    if (!vertical2(c2) && wrap && (title === "above" || title === "below")) {
      const H2 = el.clientHeight, W = el.clientWidth, wh = wrap.offsetHeight, TB = 12 + sp;
      const y0 = Math.max(0, (H2 - wh - TB) / 2);
      next.key = { x: 0, y: title === "above" ? y0 + TB : y0, w: W, h: wh };
      next.text = { x: 0, y: title === "above" ? y0 : y0 + wh + sp, w: W, h: 12, align: "center" };
    } else if (!vertical2(c2) && wrap) {
      next.key = { ...next.key, y: Math.max(0, (el.clientHeight - wrap.offsetHeight) / 2), h: wrap.offsetHeight };
    }
    if (JSON.stringify(next) !== JSON.stringify(this.cell)) this.cell = next;
    if (!vertical2(c2) && wrap) {
      const band = title === "above" || title === "below" ? 12 + sp : 0;
      const need = this.rowsFor(wrap.offsetHeight + band);
      this.reportRows(Math.max(need, this.rowsSet() ?? 1));
    }
  }
  /** One scale: its ticks, numbers, pointer or centre bar, and setpoint triangle. */
  scale(t2, i2, value, flip) {
    const c2 = this.config;
    const { min, max, span: span2, steps } = this.view(t2);
    const f2 = this.frac(value, min, max);
    const sp = t2.setpoint ? readNumber(this.hass, t2.setpoint, t2.setpoint_attribute) : t2.setpoint_value;
    const tf = this.frac(sp, min, max);
    const ticks = Array.from({ length: steps + 1 }, (_2, n3) => n3 / steps);
    const isMajor = (x2) => t2.major && t2.major > 0 ? Math.abs(Math.round(x2 * span2 / t2.major) * t2.major - x2 * span2) < span2 * 1e-6 || x2 === 0 || x2 === 1 : x2 === 0 || x2 === 0.5 || x2 === 1;
    const vertical2 = c2.orientation === "vertical";
    const side = vertical2 ? "bottom" : "left";
    const pos = (x2) => c2.reverse ? 1 - x2 : x2;
    const at2 = (x2) => `${side}:${pos(x2) * 100}%`;
    const bar = f2 === void 0 || !c2.centre ? A : b`<div class="bar" style="${side}:${Math.min(pos(f2), 0.5) * 100}%;${vertical2 ? "height" : "width"}:${Math.abs(f2 - 0.5) * 100}%"></div>`;
    const barrel = c2.frame === "black";
    const fill = !barrel || c2.centre || f2 === void 0 ? A : b`<div class="fill" style="${c2.reverse ? vertical2 ? "top" : "right" : side}:0;${vertical2 ? "height" : "width"}:${f2 * 100}%"></div>`;
    const widest = c2.labels ? Math.max(0, ...ticks.filter(isMajor).map((x2) => this.lab(min + x2 * span2).length)) : 0;
    const nums = widest ? Math.ceil(widest * 6.5) + 12 : 10;
    const ptr = tf === void 0 ? barrel ? 14 : 10 : 19;
    const room = `--L:${flip ? ptr : nums}px; --R:${flip ? nums : ptr}px`;
    return b`<div class="scale ${c2.interactive ? "interactive" : ""} ${flip ? "flip" : ""}" style=${room}
      @pointerdown=${(e2) => this.onDown(e2, i2, t2)} @pointermove=${(e2) => this.onMove(e2, i2, t2)}
      @pointerup=${() => this.onUp(t2)} @pointercancel=${this.onCancel}>
      ${barrel ? b`<div class="slot"></div><div class="line"></div>` : A}
      ${fill}
      <div class="axis"></div>
      ${ticks.map((x2) => b`<div class="tick ${isMajor(x2) ? "major" : ""}" style="${at2(x2)}"></div>`)}
      ${c2.labels ? ticks.filter(isMajor).map((x2) => b`<span class="lab" style="${at2(x2)}">${this.lab(min + x2 * span2)}</span>`) : A}
      ${bar}
      ${tf === void 0 ? A : b`<div class="sp" style="${at2(tf)}"></div>`}
      ${f2 === void 0 || c2.centre ? A : b`<div class="pointer" style="${at2(f2)}"></div>`}
    </div>`;
  }
  render() {
    var _a2;
    const c2 = this.config;
    if (!c2) return A;
    const vertical2 = c2.orientation === "vertical";
    const frame = c2.frame ?? "none";
    const black = frame === "black";
    const cls = [vertical2 ? "v" : "h", frame !== "none" && !black ? "framed" : "", black ? "barrel" : "", !c2.labels ? "nolabels" : ""].filter(Boolean).join(" ");
    const tracks = this.tracks();
    const parts = tracks.map((t2, i2) => {
      var _a3, _b, _c, _d;
      const flip = this.flipped(i2, tracks.length);
      const value = ((_a3 = this.drag) == null ? void 0 : _a3.i) === i2 ? this.drag.v : t2.entity ? readNumber(this.hass, t2.entity, t2.attribute) : t2.value;
      const head = ((_b = t2.name) == null ? void 0 : _b.trim()) || t2.unit || "";
      const text = value === void 0 ? A : b`${value > 0 && c2.centre ? "+" : ""}${shownNumber(this.hass, t2.entity, t2.attribute, value, ((_c = this.drag) == null ? void 0 : _c.i) === i2)}${t2.unit && ((_d = t2.name) == null ? void 0 : _d.trim()) ? b`<span class="unit">${t2.unit}</span>` : A}`;
      const scale = this.scale(t2, i2, value, flip);
      if (vertical2) return b`<div class="col"><div class="hd">${head}</div>${scale}${c2.number ? b`<div class="hd rd">${text}</div>` : A}</div>`;
      return b`<div class="hd ${flip ? "flip" : ""}">${head}${c2.number ? b`<span class="rd">${text}</span>` : A}</div>${scale}`;
    });
    const title = ((_a2 = c2.title) == null ? void 0 : _a2.trim()) ?? "";
    const L2 = this.cell;
    const box = (r2) => `left:${r2.x}px; top:${r2.y}px; width:${r2.w}px; height:${r2.h}px`;
    const objStyle = L2 ? vertical2 ? box(L2.key) : `left:${L2.key.x}px; top:${L2.key.y}px; width:${L2.key.w}px` : "left:0; top:0; right:0; visibility:hidden";
    return b`<div class="cell">
      ${title ? b`<span class="probe">${title}</span>` : A}
      ${title && (L2 == null ? void 0 : L2.text) ? b`<span class="outer ${L2.text.align}" style=${box(L2.text)}>${title}</span>` : A}
      <div class="obj" style=${objStyle}><div class="frm ${black ? "black" : ""} ${vertical2 ? "fv" : ""}"><div class="wrap ${cls}">${parts}</div></div></div>
    </div>`;
  }
};
RamsRuler.styles = [
  tokens,
  i$3`
      :host { display: block; height: 100%; min-width: 0; }
      .cell { position: relative; height: 100%; min-height: var(--_min, var(--_row)); }
      .obj { position: absolute; display: flex; flex-direction: column; justify-content: center; }
      .outer { position: absolute; height: 12px; line-height: 12px; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .outer.left { text-align: left; } .outer.right { text-align: right; } .outer.center { text-align: center; }
      .probe { position: absolute; visibility: hidden; white-space: nowrap; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; }

      /* Display: black is drawn here, round the gauge only, so the title and numbers outside it stay on the plate. The margin is the same on all four sides. */
      .frm { box-sizing: border-box; }
      .frm.fv { height: 100%; }
      .frm.black { padding: 4px; background: var(--_led-bg); border: var(--_border); border-radius: var(--_radius); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.35); }
      /* the whole gauge: every scale in the one frame. A framed gauge keeps some room inside it. */
      .wrap { box-sizing: border-box; padding: 0 2px; }
      .wrap.framed { padding: 8px; }
      /* Display: black. A barrel with square ends, brushed metal with black printing, in a black margin. It is lit from above by four LEDs;
         at night the metal is darker (the room is), so the light shows. */
      .wrap.barrel {
        --bd: 90deg; --bp: 180deg;
        --_ink: #14110d; --_muted: #14110d; text-shadow: none;
        border-radius: 0; padding: 8px 12px;
        background:
          var(--_barrel-glow),
          linear-gradient(var(--bp), rgba(0, 0, 0, 0.22), transparent 8%, transparent 92%, rgba(0, 0, 0, 0.22)),
          linear-gradient(var(--bd), transparent 18%, rgba(255, 255, 255, var(--_barrel-gloss)) 26%, transparent 36%),
          linear-gradient(var(--_barrel-shade), var(--_barrel-shade)),
          linear-gradient(var(--bd), #a09e95 0%, #bcb9af 8%, #d3d0c6 22%, #e6e3da 30%, #d2cfc5 40%, #c4c1b7 56%, #b6b3a9 76%, #a3a198 92%, #8f8d86 100%);
      }
      .wrap.barrel.v { --bd: 180deg; --bp: 90deg; }

      .scale { position: relative; touch-action: none; }
      .scale.interactive { cursor: pointer; }
      .axis, .tick, .bar { position: absolute; }
      .axis, .tick { background: var(--_ink); }
      .bar { background: var(--_ink); }
      .pointer { position: absolute; background: var(--_red); }
      .lab { position: absolute; font-size: 11px; line-height: 1; color: var(--_muted); white-space: nowrap; }
      .sp { position: absolute; width: 0; height: 0; }
      .hd { font-size: 12px; line-height: 14px; color: var(--_ink); white-space: nowrap; }
      .hd .rd { display: block; }
      .hd .unit { font-size: 11px; color: var(--_muted); margin-left: 2px; }

      /* horizontal: a grid of name and scale, one row for each scale; the scales line up */
      .wrap.h { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 8px; row-gap: 4px; align-items: start; --sh: 36px; }
      .wrap.h.nolabels { --sh: 24px; }
      .h .hd { min-height: var(--sh); padding-top: 3px; box-sizing: border-box; color: var(--_muted); }
      .h .scale { height: var(--sh); margin: 4px 12px 0; }
      .h .axis { left: 0; right: 0; top: 10px; height: 1.2px; }
      .h .tick { top: 10px; width: 1px; height: 5px; }
      .h .tick.major { height: 9px; }
      .h .lab { top: 22px; transform: translateX(-50%); }
      .h .pointer { top: 3px; width: 3.6px; height: 15px; margin-left: -1.8px; }
      .h .bar { top: 10px; height: 4px; transform: translateY(-50%); }
      .h .sp { top: -4px; margin-left: -4px; border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 6px solid var(--_ink); }

      /* vertical: a column for each scale, lowest value at the bottom, the numbers left of the thick ticks */
      .wrap.v { display: flex; justify-content: center; align-items: stretch; gap: 10px; height: 100%; }
      /* a column is as wide as its widest text (name or reading) and never narrower than its scale. The scale is only as wide as its numbers, axis, pointer and (if there is one) setpoint triangle, and that whole width is centred under the text. */
      .v .col { display: flex; flex-direction: column; align-items: center; min-height: 0; }
      .v .hd { height: 14px; max-width: 100%; text-align: center; overflow: hidden; text-overflow: ellipsis; }
      .v .hd.rd { margin-top: 4px; }
      .v .scale { flex: 1; width: calc(var(--L) + var(--R)); min-height: 40px; margin: 12px 0 8px; }
      .v .axis { left: var(--L); top: 0; bottom: 0; width: 1.2px; }
      .v .tick { left: var(--L); width: 5px; height: 1px; transform: translate(-100%, 50%); }
      .v .tick.major { width: 9px; }
      .v .lab { right: calc(var(--R) + 12px); transform: translateY(50%); }
      .v .pointer { left: calc(var(--L) - 7px); width: 15px; height: 3.6px; margin-bottom: -1.8px; }
      .v .bar { left: var(--L); width: 4px; transform: translateX(-50%); }
      .v .sp { left: calc(var(--L) + 11px); margin-bottom: -4px; border-top: 4px solid transparent; border-bottom: 4px solid transparent; border-right: 6px solid var(--_ink); }
      .v .flip .tick { transform: translate(0, 50%); }
      .v .flip .lab { right: auto; left: calc(var(--L) + 12px); }
      .v .flip .pointer { left: calc(var(--L) - 8px); }
      .v .flip .sp { left: calc(var(--L) - 17px); border-right: 0; border-left: 6px solid var(--_ink); }
      .h .flip .axis { top: auto; bottom: 10px; }
      .h .flip .tick { top: auto; bottom: 10px; }
      .h .flip .lab { top: auto; bottom: 22px; }
      .h .flip .pointer { top: auto; bottom: 3px; }
      .h .flip .sp { top: auto; bottom: -4px; border-top: 0; border-bottom: 6px solid var(--_ink); }
      .h .hd.flip { padding-top: calc(var(--sh) - 17px); }
      .h .scale.flip { margin: 0 12px 4px; }
      /* the barrel: the pointer runs in a recessed slot beside the ticks; the red line fills it from zero to the value */
      .slot {
        position: absolute;
        /* the same metal as the barrel, sized to the whole barrel and shifted by measure(), so the highlights run on through the slot; darker, being recessed */
        background:
          linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
          var(--_barrel-glow),
          linear-gradient(var(--bd), transparent 18%, rgba(255, 255, 255, var(--_barrel-gloss)) 26%, transparent 36%),
          linear-gradient(var(--_barrel-shade), var(--_barrel-shade)),
          linear-gradient(var(--bd), #a09e95 0%, #bcb9af 8%, #d3d0c6 22%, #e6e3da 30%, #d2cfc5 40%, #c4c1b7 56%, #b6b3a9 76%, #a3a198 92%, #8f8d86 100%);
        background-size: auto, var(--ww, 100%) var(--wh, 100%), var(--ww, 100%) var(--wh, 100%), auto, var(--ww, 100%) var(--wh, 100%);
        background-position: 0 0, calc(var(--sx, 0px) * -1) calc(var(--sy, 0px) * -1), calc(var(--sx, 0px) * -1) calc(var(--sy, 0px) * -1), 0 0, calc(var(--sx, 0px) * -1) calc(var(--sy, 0px) * -1);
        background-repeat: no-repeat;
        /* no border: only a thin light edge, lighter than the surface, as on a recessed part */
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.4);
      }
      .v .slot { left: calc(var(--L) + 1px); width: 11px; top: 0; bottom: 0; }
      .v .flip .slot { left: calc(var(--L) - 12px); }
      .v.barrel .pointer { left: calc(var(--L) - 1px); width: 15px; }
      .v.barrel .flip .pointer { left: calc(var(--L) - 14px); }
      .h .slot { left: 0; right: 0; top: 0; height: 10px; }
      .h .flip .slot { top: auto; bottom: 0; }
      /* only the line above the slot is a tick line; below it the light edge of the slot takes its place */
      .h.barrel .scale:not(.flip) .axis { display: none; }
      /* from zero to the value, a darker red line in the slot, leading to the marker */
      .fill { position: absolute; background: color-mix(in srgb, var(--_red) 62%, #000); }
      .v .fill { left: calc(var(--L) + 5px); width: 3px; }
      .v .flip .fill { left: calc(var(--L) - 8px); }
      .h .fill { top: 3px; height: 3px; }
      .h .flip .fill { top: auto; bottom: 3px; }
      .h.barrel .pointer { top: -2px; height: 14px; }
      .h.barrel .flip .pointer { top: auto; bottom: -2px; }
      /* the marker stands out from the slot with a white edge */
      .barrel .pointer { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.9); }
      /* a black line runs the length of the slot; the dark red covers it from zero to the value */
      .line { position: absolute; background: #000; }
      .v .line { left: calc(var(--L) + 5px); width: 3px; top: 0; bottom: 0; }
      .v .flip .line { left: calc(var(--L) - 8px); }
      .h .line { top: 3px; height: 3px; left: 0; right: 0; }
      .h .flip .line { top: auto; bottom: 3px; }
    `
];
__decorateClass$6([
  r()
], RamsRuler.prototype, "drag", 2);
__decorateClass$6([
  r()
], RamsRuler.prototype, "cell", 2);
RamsRuler = __decorateClass$6([
  t("rams-ruler")
], RamsRuler);
var __getOwnPropDesc$5 = Object.getOwnPropertyDescriptor;
var __decorateClass$5 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$5(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(result) || result;
  return result;
};
const RATIO = { square: 1, "4:3": 4 / 3, "3:2": 3 / 2, "16:9": 16 / 9, "3:4": 3 / 4, "2:3": 2 / 3 };
let RamsArtwork = class extends Piece {
  constructor() {
    super(...arguments);
    this.defaultFrame = "raised";
    this.hostFrame = false;
    this.honourRows = true;
    this.still = "";
    this.onVisible = () => this.schedule();
    this.onTap = () => {
      if (this.config) fireAction(this, this.config, "tap");
    };
  }
  /** The cover of a media player that has one, with transport keys; else an empty frame with a caption. */
  static getStubConfig(hass) {
    const e2 = pick(hass, ["media_player"], (x2) => typeof x2.attributes.entity_picture === "string");
    return e2 ? { type: "custom:rams-artwork", entity: e2.entity_id, controls: true, columns: 4, rows: 3 } : { type: "custom:rams-artwork", caption: "Now playing", columns: 4, rows: 3 };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "caption", selector: { text: {} } },
        { name: "entity", selector: { entity: {} } },
        { name: "image", selector: { text: {} } },
        { name: "playing_entity", selector: { entity: {} } },
        { name: "live", selector: { boolean: {} } },
        { name: "refresh", selector: { number: { min: 0, max: 600, step: 1, mode: "box", unit_of_measurement: "s" } } },
        { name: "controls", selector: { boolean: {} } },
        dropdown("proportion", [["square", "Square"], ["4:3", "4:3"], ["3:2", "3:2"], ["16:9", "16:9"], ["3:4", "3:4 portrait"], ["2:3", "2:3 portrait"]]),
        { name: "screen", selector: { boolean: {} } },
        ...layoutFields(true, false),
        ...actionFields()
      ],
      computeLabel,
      computeHelper
    };
  }
  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisible);
    this.schedule();
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisible);
    window.clearInterval(this.timer);
    this.timer = void 0;
    (_a2 = this.observer) == null ? void 0 : _a2.disconnect();
  }
  cameraStill() {
    var _a2, _b, _c;
    const c2 = this.config;
    if (!((_a2 = c2 == null ? void 0 : c2.entity) == null ? void 0 : _a2.startsWith("camera.")) || c2.live) return "";
    return ((_c = (_b = this.hass) == null ? void 0 : _b.states[c2.entity]) == null ? void 0 : _c.attributes.entity_picture) ?? "";
  }
  /** Refresh the still while the page is visible; a hidden tab or a closed view fetches nothing. */
  schedule() {
    var _a2;
    window.clearInterval(this.timer);
    this.timer = void 0;
    const every = ((_a2 = this.config) == null ? void 0 : _a2.refresh) ?? 10;
    if (!this.isConnected || document.hidden || every <= 0 || !this.cameraStill()) return;
    this.load();
    this.timer = window.setInterval(() => this.load(), every * 1e3);
  }
  load() {
    const base = this.cameraStill();
    if (!base) return;
    const url = `${base}${base.includes("?") ? "&" : "?"}_t=${Date.now()}`;
    const img = new Image();
    img.onload = () => {
      this.still = url;
      this.requestUpdate();
    };
    img.src = url;
  }
  willUpdate(changed) {
    super.willUpdate(changed);
    if (changed.has("config") || changed.has("hass") && !this.timer && !document.hidden && this.cameraStill()) this.schedule();
  }
  actionable() {
    var _a2;
    return !!((_a2 = this.config) == null ? void 0 : _a2.entity) || super.actionable();
  }
  firstUpdated(_c) {
    this.observer = new ResizeObserver(() => this.fit());
    this.observer.observe(this);
  }
  updated(_c) {
    this.fit();
  }
  fit() {
    if (this.config && typeof this.config.rows !== "number") this.reportRows(this.rowsFor(this.offsetWidth / (RATIO[this.config.proportion ?? "square"] ?? 1) + (this.config.caption ? 16 : 0)));
  }
  /** One transport key: a Rams wide key that runs a media_player service on the entity. Pressed while the player plays, when it is the play key. */
  key(icon, title, service, lit = false) {
    var _a2, _b;
    const entity = (_a2 = this.config) == null ? void 0 : _a2.entity;
    const config = {
      type: "custom:rams-button",
      icon,
      name: "",
      shape: "wide",
      light: "none",
      label_position: "inside",
      rows: 0.5,
      ...lit ? { entity: ((_b = this.config) == null ? void 0 : _b.playing_entity) ?? entity, selected_when: ["playing"] } : {},
      tap_action: { action: "perform-action", perform_action: `media_player.${service}`, target: { entity_id: entity } }
    };
    return b`<span title=${title}><rams-button .hass=${this.hass} .config=${config}></rams-button></span>`;
  }
  render() {
    var _a2, _b, _c, _d, _e;
    const c2 = this.config;
    if (!c2) return A;
    const picture = c2.entity && ((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity]) == null ? void 0 : _b.attributes.entity_picture) || c2.image || "";
    const playing = ((_d = (_c = this.hass) == null ? void 0 : _c.states[c2.playing_entity ?? c2.entity ?? ""]) == null ? void 0 : _d.state) === "playing";
    const stream = c2.live && ((_e = c2.entity) == null ? void 0 : _e.startsWith("camera.")) && picture ? picture.replace("/camera_proxy/", "/camera_proxy_stream/") : "";
    const frame = c2.frame ?? this.defaultFrame;
    const shown = this.cameraStill() && this.still || picture;
    return b`<div class="aw"><div class="art ${c2.screen ? "screen" : ""} ${frame === "none" ? "" : `face ${frame}`}" style=${shown && !stream ? `background-image:url('${shown}')` : ""} @click=${this.onTap}>
      ${stream ? b`<img src=${stream} alt="" />` : A}
      ${playing ? b`<span class="led"></span>` : A}
      ${c2.controls ? b`<div class="ctl" @click=${(e2) => e2.stopPropagation()}>
        ${this.key("mdi:skip-previous", "Previous", "media_previous_track")}
        ${this.key(playing ? "mdi:pause" : "mdi:play", playing ? "Pause" : "Play", "media_play_pause", true)}
        ${this.key("mdi:skip-next", "Next", "media_next_track")}
      </div>` : A}
    </div>${c2.caption ? b`<span class="cap">${c2.caption}</span>` : A}</div>`;
  }
};
RamsArtwork.styles = [
  tokens,
  faceStyles,
  i$3`
      :host { --_fpad: 0px; overflow: hidden; }
      .art { position: relative; box-sizing: border-box; height: 100%; min-height: var(--_min, 0px); background: var(--_field) center / cover no-repeat; cursor: pointer; }
      .art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .art.screen { border: 9px solid var(--_bezel); border-radius: var(--_card-radius); background-color: #8a9a88; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08), inset 0 0 18px rgba(0, 0, 0, 0.45); overflow: hidden; }
      .art.screen::after { content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: max(0px, calc(var(--_card-radius) - 9px)); background: linear-gradient(160deg, rgba(150, 175, 150, 0.28), rgba(90, 110, 95, 0.22)); mix-blend-mode: multiply; box-shadow: inset 0 0 22px rgba(0, 0, 0, 0.4); }
      /* the caption is a label like any other: a 16 px band under the picture, centred */
      .aw { height: 100%; display: flex; flex-direction: column; min-height: 0; }
      .aw > .art { flex: 1; min-height: 0; height: auto; }
      .art.face { padding: 0; background-position: center; background-size: cover; background-repeat: no-repeat; }
      .cap { flex: none; display: block; box-sizing: border-box; height: 16px; padding-top: 4px; line-height: 12px; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; text-align: center; color: var(--_muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      /* the transport keys are the Rams wide keys, on the picture */
      .ctl { position: absolute; left: 8px; right: 8px; bottom: 8px; display: flex; gap: 8px; justify-content: center; }
      .ctl > span { flex: 1; max-width: 96px; height: 30px; display: block; }
      .ctl rams-button { height: 100%; }
      .led { position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--_active); box-shadow: 0 0 var(--_glow) color-mix(in srgb, var(--_active) 80%, transparent); }
    `
];
RamsArtwork = __decorateClass$5([
  t("rams-artwork")
], RamsArtwork);
var __defProp$2 = Object.defineProperty;
var __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
var __decorateClass$4 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$2(target, key, result);
  return result;
};
let RamsClock = class extends Piece {
  constructor() {
    super(...arguments);
    this.defaultFrame = "none";
    this.hostFrame = false;
    this.now = /* @__PURE__ */ new Date();
    this.toggleAlarm = (e2) => {
      var _a2;
      e2.stopPropagation();
      if ((_a2 = this.config) == null ? void 0 : _a2.alarm_entity) fireAction(this, { entity: this.config.alarm_entity, tap_action: { action: "toggle" } }, "tap");
    };
  }
  static getStubConfig() {
    return { type: "custom:rams-clock", variant: "analog", seconds: true, title: "Local time", columns: 6, rows: 3 };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "variant", selector: { select: { mode: "dropdown", options: [{ value: "analog", label: "Analogue" }, { value: "digital", label: "Digital" }] } } },
        { name: "seconds", selector: { boolean: {} } },
        { name: "alarm_entity", selector: { entity: { domain: ["input_boolean", "switch"] } } },
        dropdown("title_position", [["above", "Above"], ["below", "Below"], ["left", "Left"], ["right", "Right"]]),
        ...layoutFields()
      ],
      computeLabel,
      computeHelper
    };
  }
  connectedCallback() {
    super.connectedCallback();
    this.timer = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 1e3);
  }
  disconnectedCallback() {
    window.clearInterval(this.timer);
    super.disconnectedCallback();
  }
  /** Wall-clock parts in the Home Assistant time zone (falls back to the browser's). */
  parts() {
    var _a2, _b;
    const tz = (_b = (_a2 = this.hass) == null ? void 0 : _a2.config) == null ? void 0 : _b.time_zone;
    const f2 = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" });
    const p2 = Object.fromEntries(f2.formatToParts(this.now).map((x2) => [x2.type, Number(x2.value)]));
    return { h: p2.hour ?? 0, m: p2.minute ?? 0, s: p2.second ?? 0 };
  }
  render() {
    var _a2, _b;
    const c2 = this.config;
    if (!c2) return A;
    const { h: h2, m: m2, s: s2 } = this.parts();
    const digital = c2.variant === "digital";
    const alarm = c2.alarm_entity ? ((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.alarm_entity]) == null ? void 0 : _b.state) === "on" : false;
    const led = c2.alarm_entity ? b`<button class="led ${alarm ? "on" : ""}" aria-label="Alarm" @click=${this.toggleAlarm}></button>` : A;
    const frame = c2.frame ?? (digital ? "recessed" : this.defaultFrame);
    const pos = c2.title ? c2.title_position ?? "below" : "";
    const hourDeg = (h2 % 12 + m2 / 60) * 30;
    const minDeg = (m2 + s2 / 60) * 6;
    const pad = (n3) => String(n3).padStart(2, "0");
    const dial = digital ? b`<span class="digital ${c2.seconds ? "sec" : ""}">${pad(h2)}:${pad(m2)}${c2.seconds ? `:${pad(s2)}` : ""}</span>` : w$1`<svg viewBox="0 0 120 120">
      <circle class="dots" cx="60" cy="60" r="50" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 26.18" transform="rotate(-90 60 60)" />
      <line class="hand" x1="60" y1="60" x2="60" y2="38" stroke-width="4" style="transform: rotate(${hourDeg}deg)" />
      <line class="hand" x1="60" y1="60" x2="60" y2="22" stroke-width="3" style="transform: rotate(${minDeg}deg)" />
      ${c2.seconds ? w$1`<line class="sec" x1="60" y1="68" x2="60" y2="12" stroke-width="1" style="transform: rotate(${s2 * 6}deg)" />` : A}
      <circle class="hub" cx="60" cy="60" r="4.5" />
    </svg>`;
    return b`<div class="wrap ${pos}">
      ${pos ? b`<span class="outer">${c2.title}</span>` : A}
      <div class="face ${frame === "none" ? "" : frame}">${dial}${led}</div>
      ${pos === "above" || pos === "below" ? b`<span class="outer ghost" aria-hidden="true">${c2.title}</span>` : A}
    </div>`;
  }
};
RamsClock.styles = [
  tokens,
  faceStyles,
  i$3`
      .face { position: relative; display: grid; place-items: center; overflow: hidden; container-type: inline-size; }
      svg { height: 100%; max-width: 100%; aspect-ratio: 1; }
      .dots { stroke: var(--_ink); }
      .hand { stroke: var(--_ink); stroke-linecap: round; transform-origin: 60px 60px; }
      .sec { stroke: var(--_honey); transform-origin: 60px 60px; }
      .hub { fill: var(--_ink); }
      .digital { font-family: var(--rams-mono, ui-monospace, "SF Mono", Menlo, monospace); font-size: clamp(14px, 24cqw, 40px); letter-spacing: 0.02em; white-space: nowrap; }
      .digital.sec { font-size: clamp(12px, 15cqw, 34px); }
      /* the alarm lamp: dark glass, lit while the alarm is on */
      .led { position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; padding: 0; border: 0; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); cursor: pointer; }
      .led.on { background: var(--_active); box-shadow: 0 0 max(var(--_glow), 5px) 1px color-mix(in srgb, var(--_active) 85%, transparent); }
    `
];
__decorateClass$4([
  r()
], RamsClock.prototype, "now", 2);
RamsClock = __decorateClass$4([
  t("rams-clock")
], RamsClock);
var __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
var __decorateClass$3 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(result) || result;
  return result;
};
const parse = (e2) => typeof e2 === "string" ? { entity: e2 } : e2;
const states = (a2) => {
  const l2 = (Array.isArray(a2) ? a2 : (a2 ?? "").split(",")).map((x2) => String(x2).trim()).filter(Boolean);
  return l2.length ? l2 : void 0;
};
let RamsList = class extends Piece {
  constructor() {
    super(...arguments);
    this.hostFrame = false;
    this.entries = [];
  }
  /** Up to four of your lights with a switch key on each (else number sensors), so the preview shows a live list. */
  static getStubConfig(hass) {
    const lights = pickAll(hass, ["light", "switch"], 4);
    if (lights.length) return { type: "custom:rams-list", title: "Lights", entities: lights.map((e2) => e2.entity_id), keys: "toggle", compact: true, columns: 6, rows: 3 };
    const sensors = pickAll(hass, ["sensor"], 4, numeric);
    return { type: "custom:rams-list", title: sensors.length ? "Sensors" : void 0, entities: sensors.map((e2) => e2.entity_id), empty_text: "Add entities", columns: 6, rows: 3 };
  }
  static getConfigForm() {
    return {
      schema: [
        dropdown("source", [["entities", "Entities listed below"], ["offline", "Offline devices"], ["battery", "Batteries, lowest first"]]),
        { name: "title", selector: { text: {} } },
        {
          name: "entities",
          selector: {
            object: {
              multiple: true,
              label_field: "entity",
              fields: {
                entity: { required: true, selector: { entity: {} } },
                name: { selector: { text: {} } },
                icon: { selector: { icon: {} } },
                show: { label: "show", selector: { select: { mode: "dropdown", options: [{ value: "all", label: "Name and value" }, { value: "name", label: "Name only" }, { value: "value", label: "Value only" }, { value: "none", label: "Icon and lamp only" }] } } },
                lamp: { label: "lamp", selector: { boolean: {} } },
                alert_when: { label: "lamp lights when", selector: { text: {} } },
                lamp_tone: { label: "lamp colour", selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } },
                category: { selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } }
              }
            }
          }
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "attribute", selector: { text: {} } },
            { name: "value_attribute", selector: { text: {} } },
            { name: "unit", selector: { text: {} } },
            num$1("max_items", 1, 200),
            num$1("list_columns", 1, 6),
            num$1("only_below", 0, 100),
            { name: "empty_text", selector: { text: {} } },
            dropdown("size", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]]),
            dropdown("keys", [["none", "None"], ["toggle", "Toggle key"], ["cover", "Up / down keys"]]),
            { name: "compact", selector: { boolean: {} } }
          ]
        },
        { name: "exclude_labels", selector: { label: { multiple: true } } },
        { name: "exclude_integrations", selector: { text: {} } },
        { name: "lamp", label: "lamp on every row", selector: { boolean: {} } },
        { name: "alert_when", label: "lamp lights when", selector: { text: {} } },
        valueRulesField("lamp colour by number"),
        ...layoutFields(false)
      ],
      computeLabel,
      computeHelper
    };
  }
  more(entity) {
    fireAction(this, { entity, tap_action: { action: "more-info" } }, "tap");
  }
  /** A small round Rams key on a row. It runs the service on the entity; pressed while the entity is on, when `lit`. */
  key(icon, title, domain, service, entity, lit = false) {
    const config = {
      type: "custom:rams-button",
      icon,
      name: "",
      shape: "round",
      light: "none",
      label_position: "inside",
      rows: 0.5,
      ...lit ? { entity } : {},
      tap_action: { action: "perform-action", perform_action: `${domain}.${service}`, target: { entity_id: entity } }
    };
    return b`<span class="k" title=${title} @click=${(e2) => e2.stopPropagation()}><rams-button .hass=${this.hass} .config=${config}></rams-button></span>`;
  }
  value(hass, e2) {
    var _a2, _b;
    const a2 = (_a2 = this.config) == null ? void 0 : _a2.value_attribute;
    if (a2) {
      const v2 = e2.attributes[a2];
      if (v2 === void 0 || v2 === null || v2 === "") return "–";
      return `${formatValue(hass, e2.entity_id, a2)}${((_b = this.config) == null ? void 0 : _b.unit) ?? ""}`;
    }
    return hass.formatEntityState ? hass.formatEntityState(e2) : `${e2.state}${e2.attributes.unit_of_measurement ? ` ${e2.attributes.unit_of_measurement}` : ""}`;
  }
  firstUpdated() {
    this.observer = new ResizeObserver(() => this.fit());
    this.observer.observe(this);
  }
  disconnectedCallback() {
    var _a2;
    (_a2 = this.observer) == null ? void 0 : _a2.disconnect();
    super.disconnectedCallback();
  }
  willUpdate(changed) {
    var _a2;
    super.willUpdate(changed);
    if (changed.has("config")) this.setAttribute("size", ((_a2 = this.config) == null ? void 0 : _a2.size) ?? "medium");
    if (changed.has("config") || changed.has("hass")) this.entries = this.build();
  }
  build() {
    var _a2, _b, _c;
    const c2 = this.config;
    const hass = this.hass;
    const source = (c2 == null ? void 0 : c2.source) ?? "entities";
    if (!c2 || source === "entities") return (c2 == null ? void 0 : c2.entities) ?? [];
    if (!hass) return [];
    const labels = new Set(c2.exclude_labels ?? []);
    const integrations = new Set((c2.exclude_integrations ?? "").split(",").map((x2) => x2.trim()).filter(Boolean));
    const reg = hass.entities ?? {};
    const dev = hass.devices ?? {};
    const skip = (id) => {
      var _a3, _b2;
      const r2 = reg[id];
      if (!r2) return false;
      if (r2.hidden) return true;
      if (r2.platform && integrations.has(r2.platform)) return true;
      if ((_a3 = r2.labels) == null ? void 0 : _a3.some((l2) => labels.has(l2))) return true;
      const d2 = r2.device_id ? dev[r2.device_id] : void 0;
      return !!((_b2 = d2 == null ? void 0 : d2.labels) == null ? void 0 : _b2.some((l2) => labels.has(l2)));
    };
    const friendly = (e2) => String(e2.attributes.friendly_name ?? e2.entity_id);
    const all = Object.values(hass.states);
    if (source === "battery") {
      return all.filter((e2) => e2.entity_id.startsWith("sensor.") && e2.attributes.device_class === "battery" && numeric(e2) && (c2.only_below == null || Number(e2.state) < c2.only_below) && !skip(e2.entity_id)).sort((a2, b2) => Number(a2.state) - Number(b2.state) || friendly(a2).localeCompare(friendly(b2))).map((e2) => ({ entity: e2.entity_id, name: friendly(e2).replace(/ battery$/i, ""), sub: "" }));
    }
    const byDevice = /* @__PURE__ */ new Map();
    for (const e2 of all) {
      const deviceId = (_a2 = reg[e2.entity_id]) == null ? void 0 : _a2.device_id;
      if (!deviceId || skip(e2.entity_id)) continue;
      const list = byDevice.get(deviceId) ?? [];
      list.push(e2);
      byDevice.set(deviceId, list);
    }
    const rows = [];
    for (const [deviceId, ents] of byDevice) {
      if (!ents.every((e2) => e2.state === "unavailable")) continue;
      const d2 = dev[deviceId];
      const areaId = (d2 == null ? void 0 : d2.area_id) ?? ents.map((e2) => {
        var _a3;
        return (_a3 = reg[e2.entity_id]) == null ? void 0 : _a3.area_id;
      }).find(Boolean);
      rows.push({ entity: ents[0].entity_id, name: (d2 == null ? void 0 : d2.name_by_user) ?? (d2 == null ? void 0 : d2.name) ?? friendly(ents[0]), sub: areaId && ((_c = (_b = hass.areas) == null ? void 0 : _b[areaId]) == null ? void 0 : _c.name) || "", text: "offline" });
    }
    return rows.sort((a2, b2) => a2.name.localeCompare(b2.name));
  }
  updated() {
    this.fit();
  }
  /** No height set: report the content height to the panel. Height set: clip what does not fit and say how many are hidden. */
  fit() {
    var _a2;
    const list = this.renderRoot.querySelector(".list");
    if (!list) return;
    const rows = Array.from(list.querySelectorAll(".row"));
    const more = list.querySelector(".more");
    rows.forEach((r2) => r2.hidden = false);
    if (more) more.hidden = true;
    if (typeof ((_a2 = this.config) == null ? void 0 : _a2.rows) !== "number") {
      list.style.height = "auto";
      this.reportRows(this.rowsFor(list.offsetHeight + 2));
      return;
    }
    list.style.height = "100%";
    if (list.scrollHeight <= list.clientHeight + 1 || !more) return;
    more.hidden = false;
    more.textContent = "+0 more";
    let hidden = 0;
    for (let i2 = rows.length - 1; i2 >= 0 && list.scrollHeight > list.clientHeight + 1; i2--) {
      rows[i2].hidden = true;
      hidden++;
      more.textContent = `+${hidden} more`;
    }
  }
  /** When some rows have a category dot, the others keep the same indent so the names stay aligned. */
  get categorised() {
    return this.entries.some((e2) => !!parse(e2).category);
  }
  any(key) {
    var _a2;
    if (key === "lamp" && ((_a2 = this.config) == null ? void 0 : _a2.lamp)) return true;
    return this.entries.some((e2) => !!parse(e2)[key]);
  }
  row(entry) {
    var _a2, _b;
    const c2 = this.config;
    const r2 = parse(entry);
    const { entity: id, name: own, category } = r2;
    const show = r2.show ?? "all";
    const e2 = (_a2 = this.hass) == null ? void 0 : _a2.states[id];
    const dot = category && TONE_VAR[category] ? b`<span class="dot" style="--c:${TONE_VAR[category]}"></span>` : this.categorised ? b`<span class="dot spacer"></span>` : A;
    const icon = r2.icon ? b`<ha-icon class="ico" .icon=${r2.icon}></ha-icon>` : this.any("icon") ? b`<span class="ico spacer"></span>` : A;
    if (!this.hass || !e2) return b`<div class="row">${dot}${icon}<span class="name">${own || id}</span><span class="val">\u2013</span></div>`;
    const name = own || String(e2.attributes.friendly_name ?? id);
    const small = r2.sub !== void 0 ? r2.sub : c2.compact ? "" : c2.attribute ? String(e2.attributes[c2.attribute] ?? "") : String(e2.attributes.device_class ?? "");
    const view = readState(this.hass, id, { alert_when: states(r2.alert_when ?? c2.alert_when), value_colours: c2.value_colours });
    const alert = r2.text !== void 0 ? true : view.alert;
    const numeric2 = !!((_b = c2.value_colours) == null ? void 0 : _b.length) && e2.state !== "" && !Number.isNaN(Number(e2.state));
    const tone = view.tone ?? (alert ? r2.lamp_tone ?? "red" : numeric2 ? "grey" : void 0);
    const lamp = r2.lamp ?? c2.lamp ? b`<i class="lamp ${tone ? "on" : ""}" style="--l:${TONE_VAR[tone ?? "red"] ?? TONE_VAR.red}"></i>` : this.any("lamp") ? b`<i class="lamp spacer"></i>` : A;
    const keys = c2.keys === "toggle" ? this.key("mdi:power", "Toggle", "homeassistant", "toggle", id, true) : c2.keys === "cover" ? b`${this.key("mdi:arrow-up", "Open", "cover", "open_cover", id)}${this.key("mdi:arrow-down", "Close", "cover", "close_cover", id)}` : A;
    return b`<div class="row" actionable @click=${() => this.more(id)}>
      ${dot}${icon}${lamp}
      ${show === "all" || show === "name" ? b`<span class="name">${small ? b`<small>${small.replace(/_/g, " ")}</small>` : A}${name}</span>` : A}
      ${show === "all" || show === "value" ? b`<span class="val ${alert ? "alert" : ""}" style=${show === "value" ? "margin-left:auto" : ""}>${r2.text ?? this.value(this.hass, e2)}</span>` : A}${keys}
    </div>`;
  }
  render() {
    const c2 = this.config;
    if (!c2) return A;
    const all = this.entries;
    const shown = all.slice(0, c2.max_items ?? all.length);
    const valonly = all.length > 0 && all.every((e2) => parse(e2).show === "value");
    const empty = c2.empty_text ?? (c2.source === "offline" && this.hass ? "All devices online" : void 0);
    const cols = Math.min(6, Math.max(1, Math.round(c2.list_columns ?? 1)));
    return b`<div class="list ${valonly ? "valonly" : ""}" style="--cols:${cols}">
      ${c2.title ? b`<div class="title">${c2.title}</div>` : A}
      ${shown.length === 0 && empty ? b`<div class="empty">${empty}</div>` : A}
      ${shown.map((id) => this.row(id))}
      <div class="more" hidden></div>
      ${all.length > shown.length ? b`<div class="more">+${all.length - shown.length} more</div>` : A}
    </div>`;
  }
};
RamsList.styles = [
  tokens,
  i$3`
      :host { --sz: 14px; }
      :host([size="small"]) { --sz: 12px; }
      :host([size="large"]) { --sz: 18px; }
      /* the list has no box of its own, so its text is inset by one gap from the plate edge; the extra 6 px keep a lit lamp's glow inside the clipped area */
      .list { display: grid; grid-template-columns: repeat(var(--cols, 1), minmax(0, 1fr)); column-gap: calc(var(--_gap) * 2); align-content: start; height: 100%; overflow: hidden; padding: 0 calc(6px + var(--_gap)); margin: 0 -6px; font-size: var(--sz); }
      .title, .empty, .more { grid-column: 1 / -1; }
      /* the title takes one half row and its gap; every row takes the same pitch (half a row and a gap, 32 px), with or without keys, so rows line up with the grid beside the list */
      .title { box-sizing: border-box; height: calc((var(--_row) - var(--_gap)) / 2); margin-bottom: var(--_gap); display: flex; align-items: center; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); flex: none; }
      /* a column of values only: its title sits over the numbers */
      .list.valonly .title { text-align: right; }
      .row { display: flex; align-items: center; gap: var(--_gap); box-sizing: border-box; height: calc((var(--_row) + var(--_gap)) / 2); padding: 0; cursor: pointer; flex: none; }
      .list.valonly .title { justify-content: flex-end; }
      .dot.spacer, .lamp.spacer { background: none; box-shadow: none; }
      .lamp { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); }
      .lamp.on { background: var(--l); box-shadow: 0 0 max(var(--_glow), 5px) 1px color-mix(in srgb, var(--l) 85%, transparent), inset 0 0 2px rgba(255, 255, 255, 0.6); }
      .ico { --mdc-icon-size: 1.1em; flex: none; color: var(--_ink); }
      .ico.spacer { display: inline-block; width: 1.1em; }
      .row[hidden], .more[hidden] { display: none; }
      .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--c); }
      .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .name small { display: block; font-size: 0.72em; letter-spacing: 0.06em; text-transform: uppercase; color: var(--_muted); line-height: 1.3; }
      .val { color: var(--_muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .val.alert { color: var(--_alert); }
      /* the row keys are small round Rams keys */
      .k { flex: none; width: 32px; height: 28px; display: block; }
      .k rams-button { height: 100%; }
      .empty, .more { font-size: 0.85em; color: var(--_muted); padding: 4px 0; flex: none; }
    `
];
RamsList = __decorateClass$3([
  t("rams-list")
], RamsList);
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$1(target, key, result);
  return result;
};
const MODES = [["home", "Home"], ["away", "Away"], ["night", "Night"], ["vacation", "Vacation"], ["disarm", "Disarm"]];
const IDLE_MS = 3e4;
let RamsKeypad = class extends Piece {
  constructor() {
    super(...arguments);
    this.hostFrame = false;
    this.code = "";
  }
  static getStubConfig(hass) {
    const e2 = pick(hass, ["alarm_control_panel"]);
    return { type: "custom:rams-keypad", ...e2 ? { entity: e2.entity_id } : {}, columns: 12 };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", selector: { entity: { domain: "alarm_control_panel" } } },
        { name: "modes", selector: { select: { multiple: true, mode: "list", options: MODES.map(([value, label]) => ({ value, label })) } } },
        stateColoursField(),
        ...layoutFields(false)
      ],
      computeLabel,
      computeHelper
    };
  }
  touch() {
    window.clearTimeout(this.idle);
    this.idle = window.setTimeout(() => this.code = "", IDLE_MS);
  }
  press(d2) {
    this.code = (this.code + d2).slice(0, 8);
    this.touch();
  }
  call(service) {
    const c2 = this.config;
    if (!(c2 == null ? void 0 : c2.entity) || !this.hass) return;
    const data = { entity_id: c2.entity };
    if (this.code) data.code = this.code;
    void this.hass.callService("alarm_control_panel", service, data);
    this.code = "";
  }
  updated(_c) {
    const pad = this.renderRoot.querySelector(".pad");
    if (pad) this.reportRows(this.rowsFor(pad.offsetHeight));
  }
  cap(legend, onTap, tone = "", disabled = false, small = false) {
    return b`<div class="keyarea"><button class="key round ${tone ? `filled ${tone}` : ""}" ?disabled=${disabled} @click=${onTap}><span class="legend ${small ? "sm" : ""}">${legend}</span></button></div>`;
  }
  render() {
    var _a2, _b, _c, _d, _e;
    const c2 = this.config;
    if (!c2) return A;
    const alarm = c2.entity && ((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity]) == null ? void 0 : _b.state) || "";
    const rows = [...c2.state_colours ?? [], ...["triggered", "pending", "armed_away"].map((state2) => ({ state: state2, tone: "red" }))];
    const view = readState(this.hass, c2.entity, { state_colours: rows });
    const modes = MODES.filter(([m2]) => (c2.modes ?? ["home", "away", "night"]).includes(m2));
    const needCode = !!((_d = (_c = this.hass) == null ? void 0 : _c.states[c2.entity ?? ""]) == null ? void 0 : _d.attributes.code_arm_required);
    return b`<div class="pad">
      <div class="screen ${view.signal ? `sig ${view.signal}` : ""}">
        <div class="dots">${Array.from({ length: Math.max(4, this.code.length) }, (_2, i2) => b`<b class=${i2 < this.code.length ? "f" : ""}></b>`)}</div>
        <span class="state">${((_e = this.hass) == null ? void 0 : _e.formatEntityState) && this.hass.states[c2.entity ?? ""] ? this.hass.formatEntityState(this.hass.states[c2.entity ?? ""]) : alarm.replace(/_/g, " ")}</span>
      </div>
      ${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d2) => this.cap(d2, () => this.press(d2)))}
      ${this.cap("✕", () => this.code = "")}
      ${this.cap("0", () => this.press("0"))}
      ${this.cap("✓", () => this.call("alarm_disarm"), "green", !this.code || alarm === "disarmed")}
      ${modes.map(([m2, label]) => m2 === "disarm" ? this.cap(label, () => this.call("alarm_disarm"), "", alarm === "disarmed" || !this.code, true) : this.cap(label, () => this.call(`alarm_arm_${m2}`), alarm === `armed_${m2}` ? "orange" : "", alarm !== "disarmed" || needCode && !this.code, true))}
    </div>`;
  }
};
RamsKeypad.styles = [
  tokens,
  keyStyles,
  i$3`
      :host { display: flex; flex-direction: column; justify-content: flex-start; min-width: 0; }
      /* one centred block on the panel's grid: the screen and each row of keys take one row each, with the panel's gap between them,
         so they line up with the pieces beside the keypad (no inner margin: it would shift every row off the grid lines) */
      .pad { box-sizing: border-box; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: var(--_row); gap: var(--_gap); width: min(100%, calc(3 * var(--_row) + 2 * var(--_gap))); margin: 0 auto; }
      .key:disabled { opacity: 0.4; pointer-events: none; }
      .key.filled.orange:disabled { opacity: 1; }
      /* the screen is the display: the same recessed LCD, filled with a tone for a state */
      .screen { grid-column: 1 / -1; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; border-radius: var(--_radius); background: var(--_lcd-bg); color: var(--_lcd-ink); border: var(--_border); box-shadow: var(--_inset); font-size: 12px; }
      .screen.sig { background: var(--_sig); color: var(--_ink-on); border-color: rgba(0, 0, 0, 0.25); box-shadow: 0 0 calc(var(--_glow) * 1.5) color-mix(in srgb, var(--_sig) 50%, transparent); }
      ${toneVars(".sig", "--_sig", { red: "var(--_alert)" })}
      .dots { display: flex; gap: 10px; }
      .dots b { width: 10px; height: 10px; border-radius: 50%; border: 2px solid currentColor; box-sizing: border-box; }
      .dots b.f { background: currentColor; }
      .state { text-transform: lowercase; opacity: 0.8; }
      /* each key in its own cell; the key is always a circle, the biggest that fits */
      .keyarea { min-height: 0; }
      .legend { font-size: 18px; font-weight: 400; }
      .legend.sm { font-size: 11px; font-weight: 500; letter-spacing: 0.02em; }
    `
];
__decorateClass$2([
  r()
], RamsKeypad.prototype, "code", 2);
RamsKeypad = __decorateClass$2([
  t("rams-keypad")
], RamsKeypad);
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = decorator(result) || result;
  return result;
};
let RamsShelf = class extends Piece {
  constructor() {
    super(...arguments);
    this.hostFrame = false;
  }
  /** A new shelf starts on the first input_select whose options look like "kind|title|id|picture". */
  static getStubConfig(hass) {
    const found = Object.keys((hass == null ? void 0 : hass.states) ?? {}).find(
      (id) => {
        var _a2;
        return id.startsWith("input_select.") && ((_a2 = hass.states[id].attributes.options) == null ? void 0 : _a2.some((o2) => o2.split("|").length >= 3));
      }
    );
    return { type: "custom:rams-shelf", columns: 12, per_row: 4, ...found ? { entity: found } : {} };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", selector: { entity: {} } },
        { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
        { name: "player", selector: { entity: { domain: "media_player" } } },
        { name: "player_from", selector: { entity: { domain: ["input_select", "select"] } } },
        {
          name: "players",
          selector: {
            object: {
              multiple: true,
              label_field: "option",
              description_field: "player",
              fields: {
                option: { label: "Option", required: true, selector: { text: {} } },
                player: { label: "Player", required: true, selector: { entity: { domain: "media_player" } } }
              }
            }
          }
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "kind", selector: { text: {} } },
            { name: "per_row", selector: { number: { min: 1, max: 8, mode: "box" } } }
          ]
        },
        ...layoutFields(false)
      ],
      computeLabel,
      computeHelper
    };
  }
  items() {
    var _a2, _b;
    const c2 = this.config;
    const e2 = c2.entity ? (_a2 = this.hass) == null ? void 0 : _a2.states[c2.entity] : void 0;
    if (!e2) return [];
    const attr = c2.attribute ?? (((_b = c2.entity) == null ? void 0 : _b.startsWith("input_select.")) ? "options" : void 0);
    let raw = attr ? e2.attributes[attr] : e2.state;
    if (typeof raw === "string") {
      try {
        raw = JSON.parse(raw);
      } catch {
        return [];
      }
    }
    if (!Array.isArray(raw)) return [];
    const list = [];
    for (const r2 of raw) {
      if (typeof r2 === "string") {
        const [kind, title, id, ...pic] = r2.split("|");
        if (!kind || !id) continue;
        list.push({ kind: kind.trim(), title: title == null ? void 0 : title.trim(), media_content_id: id.trim(), media_content_type: kind.trim(), picture: pic.join("|").trim() || void 0 });
      } else if (r2 && typeof r2 === "object") {
        list.push(r2);
      }
    }
    return c2.kind ? list.filter((i2) => i2.kind === c2.kind) : list;
  }
  /** The player a tile plays on: the one the selector names, else the fixed player. */
  target() {
    var _a2, _b, _c, _d;
    const c2 = this.config;
    const sel = (c2 == null ? void 0 : c2.player_from) ? (_b = (_a2 = this.hass) == null ? void 0 : _a2.states[c2.player_from]) == null ? void 0 : _b.state : void 0;
    if (sel) {
      const mapped = (_d = (_c = c2 == null ? void 0 : c2.players) == null ? void 0 : _c.find((p2) => p2.option === sel)) == null ? void 0 : _d.player;
      if (mapped) return mapped;
      const slug = sel.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
      const guess = [`media_player.${slug}_ma`, `media_player.${slug}`].find((id) => {
        var _a3;
        return (_a3 = this.hass) == null ? void 0 : _a3.states[id];
      });
      if (guess) return guess;
    }
    return c2 == null ? void 0 : c2.player;
  }
  play(item) {
    const player = this.target();
    if (!player || !this.hass || !item.media_content_id) return;
    void this.hass.callService("media_player", "play_media", {
      entity_id: player,
      media_content_id: item.media_content_id,
      media_content_type: item.media_content_type ?? "music"
    });
  }
  updated(_changed) {
    const grid = this.renderRoot.querySelector(".grid");
    if (grid) this.reportRows(this.rowsFor(grid.offsetHeight));
  }
  render() {
    var _a2, _b, _c, _d, _e;
    const c2 = this.config;
    if (!c2) return A;
    const items = this.items();
    const player = this.target();
    const playingId = player ? (_b = (_a2 = this.hass) == null ? void 0 : _a2.states[player]) == null ? void 0 : _b.attributes.media_content_id : void 0;
    const playing = player && ((_d = (_c = this.hass) == null ? void 0 : _c.states[player]) == null ? void 0 : _d.state) === "playing";
    if (items.length === 0) {
      const why = !c2.entity ? "Choose an entity" : !((_e = this.hass) == null ? void 0 : _e.states[c2.entity]) ? `${c2.entity} not found` : `No items in ${c2.entity}`;
      return b`<div class="empty">${why}</div>`;
    }
    return b`<div class="grid" style="grid-template-columns: repeat(${c2.per_row ?? 3}, minmax(0, 1fr))">
      ${items.map(
      (i2) => b`<div class="tile" style=${i2.picture ? `background-image:url('${i2.picture}')` : ""} @click=${() => this.play(i2)}>
          ${playing && playingId && playingId === i2.media_content_id ? b`<span class="led"></span>` : A}
        </div>`
    )}
    </div>`;
  }
};
RamsShelf.styles = [
  tokens,
  i$3`
      :host { display: block; min-width: 0; }
      .grid { display: grid; gap: var(--_gap); }
      /* square covers: the picture is the object, a rounded corner would show the picture behind its edge */
      .tile { aspect-ratio: 1; box-sizing: border-box; position: relative; overflow: hidden; border-radius: 0; box-shadow: var(--_raised); background: var(--_field) center / cover no-repeat; cursor: pointer; }
      .led { position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--_active); box-shadow: 0 0 var(--_glow) color-mix(in srgb, var(--_active) 80%, transparent); }
      .empty { font-size: 12px; color: var(--_muted); }
    `
];
RamsShelf = __decorateClass$1([
  t("rams-shelf")
], RamsShelf);
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};
const rad = (deg) => deg * Math.PI / 180;
const VALUE_SIZE = 24;
const at = (deg, r2) => [r2 * Math.sin(rad(deg)), -r2 * Math.cos(rad(deg))];
const MINOR = 7;
const MAJOR = 12;
const MARK_OUT = 4;
const POINTER = 10;
const MARK_IN = 14;
const NUMBER_H = 28;
const TITLE_H = 16;
const END_GAP = 8;
let RamsDial = class extends Piece {
  constructor() {
    super();
    this.press = new Press(this, () => this.actionable() ? this.config : void 0);
    this.honourRows = true;
    this.lastNatural = 0;
    this.room = { w: 0, h: 0 };
    this.origin = [0, 0];
    this.onDown = (e2) => {
      var _a2;
      if (!((_a2 = this.config) == null ? void 0 : _a2.interactive)) return;
      e2.currentTarget.setPointerCapture(e2.pointerId);
      this.drag = this.fromPointer(e2);
    };
    this.onMove = (e2) => {
      if (this.drag !== void 0) this.drag = this.fromPointer(e2);
    };
    this.onCancel = () => {
      this.drag = void 0;
    };
    this.onUp = () => {
      if (this.drag !== void 0 && this.hass) for (const e2 of this.all()) void writeNumber(this.hass, e2, this.drag);
      this.drag = void 0;
    };
    this.addEventListener("pointerdown", this.press.down);
    this.addEventListener("pointerup", this.press.up);
    this.addEventListener("pointerleave", this.press.up);
    this.addEventListener("click", this.press.click);
  }
  /** Tap and hold actions work unless touch to set is on: then a touch sets the value. */
  actionable() {
    var _a2;
    return !((_a2 = this.config) == null ? void 0 : _a2.interactive) && super.actionable();
  }
  /** Your thermostat if there is one (the red mark is the room temperature, the dark pointer the target), else a fixed example. */
  static getStubConfig(hass) {
    const e2 = pick(hass, ["climate"], (x2) => typeof x2.attributes.current_temperature === "number");
    const arc = { start_angle: -120, end_angle: 120, columns: 6, rows: 3 };
    if (e2) return { type: "custom:rams-dial", entity: e2.entity_id, attribute: "current_temperature", setpoint: e2.entity_id, min: Number(e2.attributes.min_temp ?? 7), max: Number(e2.attributes.max_temp ?? 35), interval: 1, major: 5, unit: "°C", title: String(e2.attributes.friendly_name ?? "Temperature"), ...arc };
    return { type: "custom:rams-dial", title: "Temperature", unit: "°C", min: 10, max: 30, interval: 1, major: 5, value: 21, ...arc };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "entity", selector: { entity: {} } },
        { name: "entities", selector: { entity: { multiple: true } } },
        { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
        { name: "setpoint", selector: { entity: {} } },
        num$1("setpoint_value", void 0, void 0, { step: "any" }),
        { name: "interactive", selector: { boolean: {} } },
        { name: "reverse", selector: { boolean: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            num$1("min", void 0, void 0, { step: "any" }),
            num$1("max", void 0, void 0, { step: "any" }),
            { name: "unit", selector: { text: {} } },
            num$1("value", void 0, void 0, { step: "any" }),
            num$1("interval", void 0, void 0, { step: "any" }),
            num$1("major", void 0, void 0, { step: "any" })
          ]
        },
        {
          type: "grid",
          name: "",
          schema: [
            num$1("start_angle", -360, 360, { step: 5 }),
            num$1("end_angle", -360, 360, { step: 5 }),
            dropdown("show", [["all", "Scale and number"], ["none", "Scale only"]]),
            dropdown("title_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"], ["inside", "Inside the arc"]]),
            dropdown("align", [["center", "Below the arc"], ["inside", "Centre of the gauge"]], { label: "Number position" })
          ]
        },
        ...layoutFields(),
        ...actionFields()
      ],
      computeLabel,
      computeHelper
    };
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    (_a2 = this.watcher) == null ? void 0 : _a2.disconnect();
    this.watcher = this.watched = void 0;
  }
  updated() {
    const el = this.renderRoot.querySelector(".room");
    if (!el || el === this.watched) return;
    this.watcher ?? (this.watcher = new ResizeObserver(([e2]) => {
      const w2 = Math.round(e2.contentRect.width), h2 = Math.round(e2.contentRect.height);
      if (w2 !== this.room.w || h2 !== this.room.h) this.room = { w: w2, h: h2 };
    }));
    if (this.watched) this.watcher.unobserve(this.watched);
    this.watcher.observe(el);
    this.watched = el;
  }
  range() {
    const c2 = this.config;
    return { min: c2.min ?? 0, max: c2.max ?? 100, step: c2.interval ?? 1 };
  }
  /** Start and end angle; the end is always after the start and the arc at most a full circle. */
  angles() {
    const c2 = this.config;
    const start = c2.start_angle ?? -90;
    const end = c2.end_angle ?? 90;
    return [start, Math.min(start + 360, Math.max(start + 1, end))];
  }
  at(f2, r2) {
    var _a2;
    const [a0, a1] = this.angles();
    return at(a0 + (((_a2 = this.config) == null ? void 0 : _a2.reverse) ? 1 - f2 : f2) * (a1 - a0), r2);
  }
  text() {
    var _a2, _b;
    return (((_a2 = this.config) == null ? void 0 : _a2.title) ?? ((_b = this.config) == null ? void 0 : _b.label) ?? "").trim();
  }
  inside() {
    var _a2;
    return ((_a2 = this.config) == null ? void 0 : _a2.title_position) === "inside";
  }
  /** Text size of the end numbers: it follows the dial a little, within limits. */
  endSize(r2) {
    return Math.min(13, Math.max(10, r2 * 0.13));
  }
  /** The bounding box of everything drawn at radius r: the arc, the marks, the end numbers, an inside title. */
  bounds(r2) {
    var _a2, _b;
    const [a0, a1] = this.angles();
    const { min, max } = this.range();
    const fs = this.endSize(r2);
    const pts = [];
    const angles = [a0, a1];
    for (let a2 = Math.ceil(a0 / 90) * 90; a2 < a1; a2 += 90) angles.push(a2);
    for (let a2 = a0; a2 < a1; a2 += 5) angles.push(a2);
    const out = ((_a2 = this.config) == null ? void 0 : _a2.setpoint) || typeof ((_b = this.config) == null ? void 0 : _b.setpoint_value) === "number" ? POINTER + 1 : MARK_OUT;
    for (const a2 of angles) {
      pts.push(at(a2, r2 + out), at(a2, r2 - MAJOR));
    }
    const arcXs = pts.map((p2) => p2[0]);
    const mx = (Math.min(...arcXs) + Math.max(...arcXs)) / 2;
    const label = (a2, value) => {
      const [x2, y3] = at(a2, r2 + END_GAP);
      const sin = Math.sin(rad(a2));
      const w2 = String(value).length * fs * 0.72;
      const left = sin > 0.4 ? x2 : sin < -0.4 ? x2 - w2 : x2 - w2 / 2;
      pts.push([left, y3 - fs * 0.65], [left + w2, y3 + fs * 0.35]);
    };
    label(a0, min);
    label(a1, max);
    if (this.centred !== void 0) {
      const n3 = this.numberBox(r2);
      pts.push([n3.x - n3.w / 2, n3.y - n3.size * 0.5], [n3.x + n3.w / 2, n3.y + n3.size * 0.4]);
    }
    const title = this.inside() ? this.text() : "";
    if (title) {
      const top = Math.min(...pts.map((p2) => p2[1]));
      const cx = (at(a0, r2)[0] + at(a1, r2)[0]) / 2;
      const w2 = title.length * 6.4;
      pts.push([cx - w2 / 2, top - 18], [cx + w2 / 2, top - 8]);
    }
    const xs = pts.map((p2) => p2[0]), ys = pts.map((p2) => p2[1]);
    const half = Math.max(mx - Math.min(...xs), Math.max(...xs) - mx);
    return [mx - half, Math.min(...ys), mx + half, Math.max(...ys)];
  }
  /** The largest radius whose drawing fits the room. */
  radius(w2, h2) {
    let lo = 12, hi = 4e3;
    for (let i2 = 0; i2 < 24; i2++) {
      const mid = (lo + hi) / 2;
      const [x0, y0, x1, y1] = this.bounds(mid);
      if (x1 - x0 <= w2 && y1 - y0 <= h2) lo = mid;
      else hi = mid;
    }
    return lo;
  }
  fromPointer(e2) {
    var _a2;
    const rect = e2.currentTarget.getBoundingClientRect();
    const px = e2.clientX - rect.left + this.origin[0];
    const py = e2.clientY - rect.top + this.origin[1];
    const [a0, a1] = this.angles();
    let a2 = Math.atan2(px, -py) * 180 / Math.PI;
    while (a2 < a0) a2 += 360;
    while (a2 >= a0 + 360) a2 -= 360;
    if (a2 > a1) a2 = a2 - a1 < a0 + 360 - a2 ? a1 : a0;
    const r2 = this.range();
    const g2 = (a2 - a0) / (a1 - a0);
    return clamp(r2.min + (((_a2 = this.config) == null ? void 0 : _a2.reverse) ? 1 - g2 : g2) * (r2.max - r2.min), r2);
  }
  /** The scale, in a room of w x h pixels (the number's line already taken off). */
  scale(w2, h2, value, numberText) {
    const c2 = this.config;
    const { min, max, step } = this.range();
    const [a0, a1] = this.angles();
    const r2 = this.radius(w2, h2);
    const [bx0, by0, bx1, by1] = this.bounds(r2);
    const height = Math.ceil(by1 - by0) + 4;
    const vx = (bx0 + bx1) / 2 - w2 / 2, vy = by0 - 2;
    this.origin = [vx, vy];
    const span2 = max - min;
    const frac = (v2) => (v2 - min) / span2;
    const count = Math.min(100, Math.max(1, Math.round(span2 / step)));
    const majors = [0, 1];
    if (c2.major && c2.major > 0) for (let v2 = min + c2.major; v2 < max - span2 * 1e-6; v2 += c2.major) majors.push(frac(v2));
    const isMajor = (f22) => majors.some((m2) => Math.abs(m2 - f22) < 1e-6);
    const minors = Array.from({ length: count + 1 }, (_2, i2) => i2 / count).filter((f22) => !isMajor(f22));
    const tick = (f22, len, cls) => {
      const [x1, y1] = this.at(f22, r2);
      const [x2, y22] = this.at(f22, r2 - len);
      return w$1`<line class="tick ${cls}" x1=${x1} y1=${y1} x2=${x2} y2=${y22} />`;
    };
    const [sx, sy] = at(a0, r2), [ex, ey] = at(a1, r2);
    const large = a1 - a0 > 180 ? 1 : 0;
    const fs = this.endSize(r2);
    const endLabel = (a2, text) => {
      const [x2, y3] = at(a2, r2 + END_GAP);
      const s2 = Math.sin(rad(a2));
      return w$1`<text class="end" style="font-size:${fs}px" x=${x2} y=${y3 + fs * 0.35} text-anchor=${s2 > 0.4 ? "start" : s2 < -0.4 ? "end" : "middle"}>${text}</text>`;
    };
    const top = Math.min(...[a0, a1, ...[...Array(4).keys()].map((k2) => k2 * 90).filter((a2) => a2 > a0 && a2 < a1)].map((a2) => at(a2, r2 + MARK_OUT)[1]));
    const f2 = value === void 0 ? void 0 : Math.min(1, Math.max(0, frac(value)));
    const sp = c2.setpoint ? readNumber(this.hass, c2.setpoint) : c2.setpoint_value;
    const pointer = (v2) => {
      const g2 = Math.min(1, Math.max(0, frac(v2)));
      const a2 = a0 + (c2.reverse ? 1 - g2 : g2) * (a1 - a0);
      const t2 = [Math.cos(rad(a2)), Math.sin(rad(a2))];
      const [ax, ay] = at(a2, r2 + 1), [bx, by] = at(a2, r2 + POINTER);
      return w$1`<polygon class="pointer" points="${ax},${ay} ${bx + t2[0] * 4.5},${by + t2[1] * 4.5} ${bx - t2[0] * 4.5},${by - t2[1] * 4.5}" />`;
    };
    const [m1x, m1y] = f2 === void 0 ? [0, 0] : this.at(f2, r2 + MARK_OUT);
    const [m2x, m2y] = f2 === void 0 ? [0, 0] : this.at(f2, r2 - MARK_IN);
    return {
      height,
      svg: b`<svg viewBox="${vx} ${vy} ${w2} ${height}" style="height:${height}px" class=${c2.interactive ? "interactive" : ""} @pointerdown=${this.onDown} @pointermove=${this.onMove} @pointerup=${this.onUp} @pointercancel=${this.onCancel}>
        ${w$1`<path class="arc" d="M ${sx} ${sy} A ${r2} ${r2} 0 ${large} 1 ${ex} ${ey}" />
        ${minors.map((t2) => tick(t2, MINOR, ""))}
        ${majors.map((t2) => tick(t2, MAJOR, "major"))}
        ${f2 === void 0 ? A : w$1`<line class="mark" x1=${m1x} y1=${m1y} x2=${m2x} y2=${m2y} />`}
        ${sp === void 0 ? A : pointer(sp)}
        ${endLabel(a0, c2.reverse ? max : min)}${endLabel(a1, c2.reverse ? min : max)}
        ${numberText === void 0 ? A : this.centreNumber(r2, numberText)}
        ${this.inside() && this.text() ? w$1`<text class="lab" x=${(sx + ex) / 2} y=${top - 10}>${this.text()}</text>` : A}`}
      </svg>`
    };
  }
  /** Where the centred number goes: for a half circle or less, centred between the arc's ends with its bottom on the line between them, as large as fits inside the scale; for a bigger arc, the middle of the circle. */
  numberBox(r2, capped = true) {
    var _a2;
    const cap = capped && this.valueCap ? this.valueCap : VALUE_SIZE;
    const [a0, a1] = this.angles();
    const text = this.centred ?? "";
    const unit = ((_a2 = this.config) == null ? void 0 : _a2.unit) ? this.config.unit.length * 7 + 6 : 0;
    const wide = (s2) => text.length * s2 * 0.58 + unit;
    const fit = (chord2) => Math.max(0, (chord2 - unit) / Math.max(1, text.length * 0.58));
    if (a1 - a0 > 180) {
      const size2 = Math.max(14, Math.min(cap, r2 * 0.55, fit(r2 * 1.3)));
      return { x: 0, y: 0, size: size2, w: wide(size2) };
    }
    const down = Math.cos(rad((a0 + a1) / 2)) < 0;
    const x2 = (at(a0, r2)[0] + at(a1, r2)[0]) / 2;
    const ys = [at(a0, r2)[1], at(a1, r2)[1]];
    const base = down ? Math.min(...ys) : Math.max(...ys);
    const crest = [a0, a1, ...[0, 180, 360, -180].filter((k2) => a0 < k2 && k2 < a1)].map((a2) => at(a2, r2 - MAJOR)[1]);
    const room = down ? Math.max(...crest) - base : base - Math.min(...crest);
    const chord = Math.abs(at(a1, r2)[0] - at(a0, r2)[0]) - 2 * MAJOR;
    const size = Math.max(12, Math.min(cap, room * 0.85, fit(chord * 0.92)));
    return { x: x2, y: down ? base + size * 0.5 : base - size * 0.36, size, w: wide(size) };
  }
  /** The number in the centre of the gauge: in the middle of the arc, or for a half circle or less, in the middle of the half disc. */
  centreNumber(r2, text) {
    const c2 = this.config;
    const natural = this.numberBox(r2, false).size;
    if (Math.abs(natural - this.lastNatural) > 0.5) {
      this.lastNatural = natural;
      this.dispatchEvent(new CustomEvent("rams-value-size", { detail: { size: natural }, bubbles: true, composed: true }));
    }
    const { x: x2, y: y3, size } = this.numberBox(r2);
    return w$1`<text class="cnum" x=${x2} y=${y3} text-anchor="middle" dominant-baseline="central" style="font-size:${size}px">${text}${c2.unit ? w$1`<tspan class="cunit" dx="3">${c2.unit}</tspan>` : A}</text>`;
  }
  /** The entities the dial stands for. */
  all() {
    var _a2;
    const c2 = this.config;
    return ((_a2 = c2 == null ? void 0 : c2.entities) == null ? void 0 : _a2.length) ? c2.entities : (c2 == null ? void 0 : c2.entity) ? [c2.entity] : [];
  }
  /** The one whose value is shown: the first that is playing or on, else the first. */
  lead() {
    const list = this.all();
    return list.find((e2) => {
      var _a2, _b;
      return ["playing", "paused", "buffering", "on"].includes(((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[e2]) == null ? void 0 : _b.state) ?? "");
    }) ?? list[0];
  }
  render() {
    const c2 = this.config;
    if (!c2) return A;
    const value = this.drag ?? (this.all().length ? readNumber(this.hass, this.lead(), c2.attribute) : c2.value);
    const showNumber = c2.show !== "none";
    const centred = showNumber && c2.align === "inside";
    const { w: w2, h: h2 } = this.room;
    const shown = value === void 0 ? "–" : shownNumber(this.hass, this.lead(), c2.attribute, value, this.drag !== void 0);
    const ready = w2 > 0 && h2 > 0;
    this.centred = centred ? shown : void 0;
    const pos = c2.title_position ?? "below";
    const stacked = !this.inside() && !!this.text() && (pos === "below" || pos === "above");
    const title = stacked ? b`<div class="outer vt ${pos}">${this.text()}</div>` : A;
    const above = stacked && pos === "above" ? TITLE_H : 0;
    const below = (stacked && pos === "below" ? TITLE_H : 0) + (showNumber && !centred ? NUMBER_H + 4 : 0);
    const dial = b`<div class="dial"><div class="room">
      ${pos === "above" ? title : A}
      ${ready ? this.scale(w2, Math.max(20, h2 - 8 - above - below), value, centred ? shown : void 0).svg : A}
      ${ready && showNumber && !centred ? b`<div class="num center">${shown}${c2.unit ? b`<small>${c2.unit}</small>` : A}</div>` : A}
      ${pos === "below" ? title : A}
    </div></div>`;
    const outside = !this.inside() && !!this.text() && !stacked;
    if (!outside) return dial;
    return b`<div class="wrap ${c2.title_position ?? "below"}"><div class="outer">${this.text()}</div><div class="face">${dial}</div></div>`;
  }
};
RamsDial.styles = [
  tokens,
  faceStyles,
  i$3`
      :host([frame="black"]) { background: var(--_led-bg); color: var(--_led-ink); --_ink: var(--_led-ink); --_muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); }
      :host([frame="recessed"]) { background: var(--_lcd-bg); color: var(--_lcd-ink); --_ink: var(--_lcd-ink); --_muted: var(--_lcd-muted); }
      .dial { height: 100%; min-height: max(72px, var(--_min, 0px)); display: flex; flex-direction: column; }
      .room { box-sizing: border-box; flex: 1; min-height: 0; padding: 4px 0; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
      .spacer { flex: none; }
      svg { display: block; flex: none; width: 100%; touch-action: none; }
      .face { display: block; }
      .arc { fill: none; stroke: var(--_muted); stroke-width: 1.5; }
      .tick { stroke: var(--_muted); stroke-width: 1.5; }
      .tick.major { stroke: var(--_ink); stroke-width: 2.5; }
      .pointer { fill: var(--_ink); }
      .mark { stroke: var(--_red); stroke-width: 3.5; stroke-linecap: butt; }
      .unit, .lab, .end { fill: var(--_muted); letter-spacing: 0.1em; text-transform: uppercase; }
      .lab { font-size: 10px; text-anchor: middle; }
      .vt { flex: none; height: 12px; line-height: 12px; } .vt.below { margin-top: 4px; } .vt.above { margin-bottom: 4px; }
      .cnum { fill: var(--_ink); }
      .cunit { font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; fill: var(--_muted); }
      .num { flex: none; box-sizing: border-box; height: ${NUMBER_H}px; margin-top: 4px; padding: 0 2px; display: flex; align-items: baseline; justify-content: center; gap: 3px; font-size: 24px; line-height: ${NUMBER_H}px; color: var(--_ink); }
      .num.start { justify-content: flex-start; } .num.end { justify-content: flex-end; }
      .num small { font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--_muted); }
      .interactive { cursor: pointer; }
    `
];
__decorateClass([
  r()
], RamsDial.prototype, "drag", 2);
__decorateClass([
  r()
], RamsDial.prototype, "valueCap", 2);
__decorateClass([
  r()
], RamsDial.prototype, "room", 2);
RamsDial = __decorateClass([
  t("rams-dial")
], RamsDial);
console.info(`%c RAMS CARDS %c built ${"2026-12-03 14:11 UTC"}`, "background:#261201;color:#fff", "");
const w = window;
w.customCards = w.customCards ?? [];
w.customCards.push(
  { type: "rams-panel", name: "Dieter Rams Panel", description: "Container: a plate with pieces on an N-column grid", preview: true },
  { type: "rams-display", name: "Dieter Rams Display", description: "Text block: one or two lines, optional frame", preview: true },
  { type: "rams-label", name: "Dieter Rams Label", description: "Heading for a group of pieces: half a row high, optional hairline", preview: true },
  { type: "rams-ruler", name: "Dieter Rams Ruler", description: "One or more scales with pointer or centre bar, each with its own range and setpoint; optional touch to set", preview: true },
  { type: "rams-artwork", name: "Dieter Rams Artwork", description: "Picture with playing LED and optional media keys", preview: true },
  { type: "rams-clock", name: "Dieter Rams Clock", description: "Analogue or digital clock", preview: true },
  { type: "rams-list", name: "Dieter Rams List", description: "List of entities with state and optional keys", preview: true },
  { type: "rams-keypad", name: "Dieter Rams Keypad", description: "Alarm code entry and mode keys", preview: true },
  { type: "rams-shelf", name: "Dieter Rams Shelf", description: "Artwork tiles generated from a list", preview: true },
  { type: "rams-button", name: "Dieter Rams Button", description: "Key in three shapes (square, wide, round) with an optional lamp and state colours", preview: true },
  { type: "rams-selector", name: "Dieter Rams Selector", description: "Knob or lever with one stop per option: a select, an input_select, or an on/off switch", preview: true },
  { type: "rams-dial", name: "Dieter Rams Dial", description: "Round scale with a needle, a red mark and a target pointer; any arc, value from an entity or fixed", preview: true }
);
