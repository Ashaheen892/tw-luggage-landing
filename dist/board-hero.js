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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "lg-btn ghost" : tone === "light" ? "lg-btn light" : "lg-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="lg-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.lg-bh { position: relative; overflow: hidden; }
.lg-bh-grid { display: grid; gap: 30px; align-items: center; }
@container (min-width: 940px) { .lg-bh-grid { grid-template-columns: 1fr 1fr; } }
.lg-bh-title { margin: 8px 0 14px; font-family: var(--display); font-weight: 700; font-size: clamp(2.6rem, 6.4vw, 4.8rem); line-height: 1.2; }
.lg-bh-title em { font-style: normal; color: var(--accent); }
.lg-bh-art { position: relative; padding-bottom: 70px; }
.lg-bh-art figure { aspect-ratio: 4 / 5; border-radius: 24px; overflow: hidden; background: var(--soft); }
.lg-bh-art img { width: 100%; height: 100%; object-fit: cover; }
.lg-pass { position: absolute; inset-inline: 6%; bottom: 0; display: grid; grid-template-columns: 1fr auto; background: var(--card); border-radius: 18px; box-shadow: 0 30px 50px -30px rgba(20,30,60,.5); overflow: hidden; }
.lg-pass-main { display: grid; gap: 10px; padding: 18px 20px; }
.lg-pass-route { display: flex; align-items: center; gap: 12px; }
.lg-pass-route b { font-family: var(--display); font-size: 2rem; line-height: 1; }
.lg-pass-route i { flex: 1; height: 2px; background: repeating-linear-gradient(90deg, var(--muted) 0 6px, transparent 6px 12px); position: relative; }
.lg-pass-route i::after { content: "✈"; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -54%); font-style: normal; color: var(--accent); background: var(--card); padding: 0 6px; }
html[dir="rtl"] .lg-pass-route i::after { transform: translate(-50%, -54%) scaleX(-1); }
.lg-pass-route small { display: block; font-size: .7rem; color: var(--muted); }
.lg-pass-meta { display: flex; flex-wrap: wrap; gap: 16px; font-size: .78rem; }
.lg-pass-meta span { display: grid; color: var(--muted); }
.lg-pass-meta b { color: var(--ink); font-size: .92rem; }
.lg-pass-stub { position: relative; display: grid; align-content: center; justify-items: center; gap: 8px; min-width: 150px; padding: 16px; background: var(--accent); color: #fff; }
.lg-pass-stub::before { content: ""; position: absolute; inset-block: 8px; inset-inline-start: -1px; border-inline-start: 3px dotted var(--card); }
.lg-pass-stub small { font-size: .72rem; opacity: .9; }
.lg-pass-stub strong { font-size: 1.5rem; }
.lg-bh-perks { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 20px; font-size: .9rem; }
.lg-bh-perks span::before { content: "✓"; margin-inline-end: 6px; color: var(--accent-2); font-weight: 800; }
@container (max-width: 520px) { .lg-pass { grid-template-columns: 1fr; } .lg-pass-stub::before { inset: -1px 8px auto; border-inline-start: 0; border-top: 3px dotted var(--card); } }`, _BoardHero = class _BoardHero extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "lg-board-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), price = numOf(cfg.price), perks = rows(cfg, "perks").map((row) => localizedString(row.text)).filter(Boolean);
    return html`<section class=${`lg-root lg-sec lg-bh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap lg-bh-grid">
        <div class="lg-rev">
          ${localizedString(cfg.kicker) ? html`<p class="lg-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="lg-bh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="lg-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${perks.length ? html`<p class="lg-bh-perks">${perks.map((perk) => html`<span>${perk}</span>`)}</p>` : nothing}
        </div>
        <div class="lg-bh-art lg-rev" style="--i:1">
          <figure>${img(cfg.image, title)}</figure>
          <div class="lg-pass">
            <div class="lg-pass-main">
              <div class="lg-pass-route"><b>${localizedString(cfg.from)}<small>${localizedString(cfg.from_name)}</small></b><i aria-hidden="true"></i><b>${localizedString(cfg.to)}<small>${localizedString(cfg.to_name)}</small></b></div>
              <div class="lg-pass-meta"><span>${t({ ar: "الحقيبة", en: "Bag" })}<b>${localizedString(cfg.bag_name)}</b></span><span>${t({ ar: "السعة", en: "Volume" })}<b>${localizedString(cfg.volume)}</b></span><span>${t({ ar: "الوزن", en: "Weight" })}<b>${localizedString(cfg.weight)}</b></span></div>
            </div>
            <div class="lg-pass-stub">${price ? html`<small>${t({ ar: "السعر", en: "Fare" })}</small><strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
          </div>
        </div>
      </div>
    </section>`;
  }
};
__name(_BoardHero, "BoardHero");
let BoardHero = _BoardHero;
__decorateClass([
  property({ type: Object })
], BoardHero.prototype, "config");
typeof BoardHero < "u" && BoardHero.registerSallaComponent("salla-board-hero");
export {
  BoardHero as default
};
