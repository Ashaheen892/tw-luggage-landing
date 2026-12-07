var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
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
function linkHref(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value.trim();
  if (Array.isArray(value)) return linkHref(value[0]);
  if (typeof value == "object") {
    const obj = value;
    if (obj.url) return linkHref(obj.url);
    if ("value" in obj) return linkHref(obj.value);
    if (obj.href) return linkHref(obj.href);
  }
  return "";
}
__name(linkHref, "linkHref");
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
function emptyCopy() {
  return html`<p class="lg-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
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
const css = `.lg-ll { display: flex; flex-wrap: wrap; justify-content: center; gap: 30px 20px; padding-top: 30px; }
.lg-ll-tag { position: relative; display: grid; justify-items: center; gap: 8px; width: 170px; padding: 34px 14px 18px; border-radius: 14px 14px 22px 22px; background: var(--card); color: var(--ink); text-align: center; box-shadow: 0 18px 30px -24px rgba(20,30,60,.5); transform-origin: 50% -20px; transition: transform .4s; }
.lg-ll-tag:nth-child(odd) { transform: rotate(-3deg); }
.lg-ll-tag:nth-child(even) { transform: rotate(3deg); }
.lg-ll-tag:hover { transform: rotate(0); }
.lg-ll-tag::before { content: ""; position: absolute; top: 12px; left: 50%; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: var(--page); box-shadow: inset 0 0 0 3px var(--accent); }
.lg-ll-tag::after { content: ""; position: absolute; bottom: 100%; left: 50%; width: 2px; height: 30px; margin-bottom: -18px; background: var(--accent); }
.lg-ll-tag figure { width: 100%; aspect-ratio: 1; border-radius: 10px; overflow: hidden; background: var(--soft); }
.lg-ll-tag img { width: 100%; height: 100%; object-fit: cover; }
.lg-ll-tag figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.4rem; color: var(--accent); }
.lg-ll-tag small { color: var(--muted); font-size: .78rem; }`, _LuggageLines = class _LuggageLines extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "lg-luggage-lines", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) })).filter((row) => row.name || row.logo), inner = /* @__PURE__ */ __name((row) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`, "inner");
    return html`<section id="brands" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="lg-ll">${items.map((row, at) => row.url ? html`<a class="lg-ll-tag lg-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>` : html`<div class="lg-ll-tag lg-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_LuggageLines, "LuggageLines");
let LuggageLines = _LuggageLines;
__decorateClass([
  property({ type: Object })
], LuggageLines.prototype, "config");
typeof LuggageLines < "u" && LuggageLines.registerSallaComponent("salla-luggage-lines");
export {
  LuggageLines as default
};
