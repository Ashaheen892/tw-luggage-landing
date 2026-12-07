var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "lg-dark" : scheme === "light" ? "lg-light" : "lg-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Rakkas&family=Beiruti:wght@300;400;500;600;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("lg-kit-font", on), document.getElementById("lg-fonts")) return;
  const link = document.createElement("link");
  link.id = "lg-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("lg-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--lg-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".lg-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".lg-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#1b2a4a; --ink-soft:#3c4a68; --muted:#7d879d; --line:#e0dbd1; --page:#f5f2ec; --card:#ffffff; --soft:#ebe6dc; --soft-2:#dcd5c7; --accent:#ef6c33; --accent-2:#2a9d8f;", DARK = "--ink:#eef2fa; --ink-soft:#cdd5e6; --muted:#98a3bb; --line:rgba(238,242,250,.13); --page:#0f1522; --card:#172033; --soft:#1e293f; --soft-2:#28344d; --accent:#f58450; --accent-2:#45bfb0;", baseCss = `
html[data-lp-editing="0"] .lg-empty, html[data-lp-editing="0"] .lg-hint { display: none !important; }
.lg-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.lg-host) { background: #f5f2ec; }
html.lg-mode-light { ${LIGHT} }
html.lg-mode-dark { ${DARK} }
html.lg-mode-dark body:has(.lg-host) { background: #0f1522; }
.component-card:has(> .lg-host:not(:empty)) { min-height: 0; }
.lg-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--lg-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.lg-kit-font .lg-root { --display:'Rakkas', serif; --sans:'Beiruti', system-ui, sans-serif; font-family: var(--sans); }
.lg-root.lg-light { ${LIGHT} }
.lg-root.lg-dark, html.lg-mode-dark .lg-root.lg-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.lg-mode-light) body:has(.lg-host) { background: #0f1522; }
  html:not(.lg-mode-light) .lg-root.lg-auto { ${DARK} }
}
.lg-root *, .lg-root *::before, .lg-root *::after { box-sizing: border-box; }
.lg-root img { max-width: 100%; display: block; }
.lg-root :where(a) { color: inherit; text-decoration: none; }
.lg-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.lg-root :where(ul, ol) { padding: 0; list-style: none; }
.lg-root :where(button, a, input, select, textarea) { font: inherit; }
.lg-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.lg-sec { padding-block: clamp(56px, 8vw, 112px); }
.lg-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.lg-head.is-start { margin-inline: 0; text-align: start; }
.lg-lead { color: var(--muted); margin-top: 10px; }
.lg-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.lg-root a.lg-btn, .lg-root button.lg-btn { color: var(--color-primary-reverse, #fff); }
.lg-root a.lg-btn.ghost, .lg-root button.lg-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.lg-root a.lg-btn.ghost:hover, .lg-root button.lg-btn.ghost:hover { border-color: var(--ink); }
.lg-root a.lg-btn.light, .lg-root button.lg-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.lg-btn:focus-visible, .lg-root a:focus-visible, .lg-root button:focus-visible, .lg-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.lg-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.lg-rev.in { opacity: 1; transform: none; }
.lg-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.lg-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.lg-hint { font-size: .72rem; color: var(--muted); }
.lg-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--accent); font-size: .82rem; font-weight: 800; letter-spacing: .08em; }
.lg-kicker::before { content: ""; width: 18px; height: 10px; background: currentColor; clip-path: polygon(30% 0, 100% 0, 100% 100%, 30% 100%, 0 50%); }
.lg-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2.1rem, 4.8vw, 3.4rem); line-height: 1.3; }
.lg-btn { border-radius: 12px; padding-inline: 28px; font-weight: 800; }
.lg-btn:hover { transform: translateY(-2px); }
.lg-card { background: var(--card); border-radius: 20px; }
@media (prefers-reduced-motion: reduce) {
  .lg-rev { opacity: 1; transform: none; transition: none; }
  .lg-root *, .lg-root *::before, .lg-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="lg-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="lg-head ${extra}">
    ${kicker ? html`<p class="lg-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="lg-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="lg-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function mount(host, id, css2) {
  host.classList.add("lg-host"), injectFonts(), injectStyles("lg-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.lg-cc { display: grid; gap: 22px; }
@container (min-width: 900px) { .lg-cc { grid-template-columns: 320px 1fr; align-items: start; } }
.lg-cc-rules { display: grid; gap: 8px; }
.lg-cc-rules button { display: grid; gap: 2px; padding: 14px 16px; border-radius: 14px; border: 1.5px solid var(--line); background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.lg-cc-rules button small { color: var(--muted); font-size: .78rem; }
.lg-cc-rules button.is-on { border-color: var(--ink); box-shadow: 4px 4px 0 var(--accent); }
.lg-cc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.lg-cc-bag { position: relative; display: grid; gap: 8px; padding: 18px; border-radius: 18px; background: var(--card); border: 2px solid transparent; }
.lg-cc-bag.is-ok { border-color: var(--accent-2); }
.lg-cc-bag.is-no { opacity: .55; }
.lg-cc-bag em { position: absolute; top: 14px; inset-inline-end: 14px; padding: 2px 10px; border-radius: 999px; font-style: normal; font-size: .72rem; font-weight: 800; background: var(--accent-2); color: #fff; }
.lg-cc-bag.is-no em { background: var(--soft-2); color: var(--ink-soft); }
.lg-cc-bag b { font-family: var(--display); font-size: 1.4rem; }
.lg-cc-bag small { color: var(--muted); font-size: .82rem; }
.lg-cc-box { position: relative; height: 90px; margin-top: 6px; border-radius: 8px; background: var(--soft); }
.lg-cc-box i { position: absolute; bottom: 0; inset-inline-start: 50%; width: var(--w); height: var(--h); transform: translateX(-50%); border-radius: 8px 8px 4px 4px; background: var(--ink); }
html[dir="rtl"] .lg-cc-box i { transform: translateX(50%); }
.lg-cc-box span { position: absolute; bottom: 0; inset-inline-start: 50%; width: var(--lw); height: var(--lh); transform: translateX(-50%); border: 2px dashed var(--accent); border-radius: 8px; }
html[dir="rtl"] .lg-cc-box span { transform: translateX(50%); }`, _CabinCheck = class _CabinCheck extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.rule = 0;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "lg-cabin-check", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), rules = rows(cfg, "rules").map((row) => ({ name: localizedString(row.name), h: numOf(row.h, 55), w: numOf(row.w, 40), d: numOf(row.d, 20), kg: numOf(row.kg, 7) })).filter((row) => row.name), bags = rows(cfg, "bags").map((row) => ({ name: localizedString(row.name), h: numOf(row.h), w: numOf(row.w), d: numOf(row.d), kg: numOf(row.kg) })).filter((row) => row.name), ri = Math.min(this.rule, Math.max(0, rules.length - 1)), rule = rules[ri], cm = t({ ar: "سم", en: "cm" }), top = Math.max(1, ...bags.map((b) => b.h), rule ? rule.h : 1);
    return html`<section id="cabin" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${rule && bags.length ? html`<div class="lg-cc">
          <div class="lg-cc-rules lg-rev" role="radiogroup">${rules.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === ri ? "true" : "false"} class=${i === ri ? "is-on" : ""} @click=${() => {
      this.rule = i;
    }}><b>${row.name}</b><small>${localDigits(row.h)}×${localDigits(row.w)}×${localDigits(row.d)} ${cm} · ${localDigits(row.kg)} ${t({ ar: "كغ", en: "kg" })}</small></button>`)}</div>
          <div class="lg-cc-grid" aria-live="polite">${bags.map((bag, i) => {
      const fits = bag.h <= rule.h && bag.w <= rule.w && bag.d <= rule.d;
      return html`<div class=${`lg-cc-bag lg-rev ${fits ? "is-ok" : "is-no"}`} style=${`--i:${i % 4}`}>
              <em>${t(fits ? { ar: "مسموحة", en: "Fits" } : { ar: "أكبر", en: "Too big" })}</em>
              <b>${bag.name}</b><small>${localDigits(bag.h)}×${localDigits(bag.w)}×${localDigits(bag.d)} ${cm} · ${localDigits(bag.kg)} ${t({ ar: "كغ", en: "kg" })}</small>
              <span class="lg-cc-box" aria-hidden="true"><i style=${`--h:${bag.h / top * 100}%;--w:${bag.w / top * 70}%`}></i><span style=${`--lh:${rule.h / top * 100}%;--lw:${rule.w / top * 70}%`}></span></span>
            </div>`;
    })}</div>
        </div>
        ${localizedString(cfg.note) ? html`<p class="lg-hint" style="margin-top:14px">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_CabinCheck, "CabinCheck");
let CabinCheck = _CabinCheck;
__decorateClass([
  property({ type: Object })
], CabinCheck.prototype, "config");
__decorateClass([
  state()
], CabinCheck.prototype, "rule");
typeof CabinCheck < "u" && CabinCheck.registerSallaComponent("salla-cabin-check");
export {
  CabinCheck as default
};
