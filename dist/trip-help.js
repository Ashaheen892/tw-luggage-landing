var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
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
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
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
const css = `.lg-th { display: grid; gap: 26px; padding: clamp(26px, 5vw, 50px); border-radius: 30px; background: var(--card); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--accent); }
@container (min-width: 880px) { .lg-th { grid-template-columns: 1fr 1fr; align-items: center; } }
.lg-th-text { margin-top: 10px; color: var(--ink-soft); }
.lg-th-hours { margin-top: 14px; font-weight: 700; color: var(--accent-2); font-size: .88rem; }
.lg-th-acts { position: relative; display: grid; gap: 18px; padding-inline-start: 34px; }
.lg-th-acts::before { content: ""; position: absolute; inset-inline-start: 10px; top: 14px; bottom: 14px; border-inline-start: 3px dashed var(--line); }
.lg-th-acts a { position: relative; display: grid; gap: 2px; }
.lg-th-acts a::before { content: ""; position: absolute; inset-inline-start: -31px; top: 8px; width: 18px; height: 18px; border-radius: 50%; background: var(--card); box-shadow: inset 0 0 0 4px var(--accent); }
.lg-th-acts a:hover::before { background: var(--accent); }
.lg-th-acts small { color: var(--muted); font-size: .76rem; }
.lg-th-acts b { overflow-wrap: anywhere; font-size: 1.08rem; }`, _TripHelp = class _TripHelp extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "lg-trip-help", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
    return html`<section id="contact" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="lg-wrap">
        <div class="lg-th lg-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="lg-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="lg-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="lg-th-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="lg-th-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="lg-th-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
};
__name(_TripHelp, "TripHelp");
let TripHelp = _TripHelp;
__decorateClass([
  property({ type: Object })
], TripHelp.prototype, "config");
typeof TripHelp < "u" && TripHelp.registerSallaComponent("salla-trip-help");
export {
  TripHelp as default
};
