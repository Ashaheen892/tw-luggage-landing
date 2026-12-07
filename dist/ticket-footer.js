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
function isRtl() {
  return (document.documentElement.dir || (getLocale() === "ar" ? "rtl" : "ltr")) === "rtl";
}
__name(isRtl, "isRtl");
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
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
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
const COPIES = 12, ANN_THUMB = {
  drop: { w: 28, h: 28 },
  seal: { w: 28, h: 28 },
  frame: { w: 36, h: 27 },
  pill: { w: 40, h: 24 },
  lens: { w: 38, h: 24 },
  blob: { w: 30, h: 30 },
  paw: { w: 28, h: 28 },
  crumb: { w: 30, h: 30 },
  gem: { w: 24, h: 24 },
  page: { w: 24, h: 30 },
  pot: { w: 34, h: 26 },
  leaf: { w: 30, h: 30 },
  wheel: { w: 28, h: 28 },
  screen: { w: 40, h: 26 },
  petal: { w: 30, h: 30 },
  tent: { w: 34, h: 28 },
  comb: { w: 30, h: 26 },
  dial: { w: 28, h: 28 },
  cloud: { w: 38, h: 26 },
  pixel: { w: 28, h: 28 },
  tag: { w: 38, h: 24 },
  clip: { w: 26, h: 32 },
  bubble: { w: 28, h: 28 },
  mortar: { w: 34, h: 26 }
}, lookCss = /* @__PURE__ */ __name((p, look) => {
  const box = ANN_THUMB[look], size = `.${p}-ann__media { width: ${box.w}px; height: ${box.h}px; }`;
  return look === "drop" ? `${size}
.${p}-ann__media { border-radius: 50% 0 50% 50%; box-shadow: 0 0 0 1px color-mix(in srgb, currentColor 40%, transparent); }
.${p}-ann__label { letter-spacing: .04em; }
.${p}-ann__item .${p}-ann__text::after { content: "✦"; width: auto; height: auto; border-radius: 0; background: none; font-size: .62rem; opacity: .75; }` : look === "seal" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; background: none; border: 1.5px solid currentColor; opacity: .7; }` : look === "frame" ? `${size}
.${p}-ann__media { border-radius: 0; outline: 1px solid currentColor; outline-offset: 2px; }
.${p}-ann__label { text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; }
.${p}-ann__item .${p}-ann__text::after { width: 1.4rem; height: 1px; border-radius: 0; opacity: .55; }` : look === "crumb" ? `${size}
.${p}-ann__media { border-radius: 34%; outline: 2px dotted currentColor; outline-offset: 3px; }
.${p}-ann__item .${p}-ann__text::after { content: "•••"; width: auto; height: auto; border-radius: 0; background: none; font-size: .6rem; letter-spacing: .15em; opacity: .7; }` : look === "gem" ? `${size}
.${p}-ann__media { border-radius: 4px; transform: rotate(45deg); box-shadow: 0 0 0 1.5px currentColor; margin-inline: 4px; }
.${p}-ann__item .${p}-ann__text::after { width: .45rem; height: .45rem; border-radius: 1px; transform: rotate(45deg); opacity: .7; }` : look === "page" ? `${size}
.${p}-ann__media { border-radius: 2px 8px 2px 2px; clip-path: polygon(0 0, 72% 0, 100% 22%, 100% 100%, 0 100%); }
.${p}-ann__label { font-style: italic; }
.${p}-ann__item .${p}-ann__text::after { content: "§"; width: auto; height: auto; border-radius: 0; background: none; font-size: .8rem; opacity: .7; }` : look === "pot" ? `${size}
.${p}-ann__media { border-radius: 4px 4px 14px 14px; border-top: 3px solid currentColor; }
.${p}-ann__item .${p}-ann__text::after { width: 1rem; height: .3rem; border-radius: 0 0 6px 6px; opacity: .6; }` : look === "leaf" ? `${size}
.${p}-ann__media { border-radius: 0 50%; }
.${p}-ann__item .${p}-ann__text::after { width: .6rem; height: .6rem; border-radius: 0 50%; opacity: .7; }` : look === "wheel" ? `${size}
.${p}-ann__media { border-radius: 50%; box-shadow: 0 0 0 3px currentColor, 0 0 0 5px color-mix(in srgb, currentColor 25%, transparent); }
.${p}-ann__label { text-transform: uppercase; letter-spacing: .06em; font-weight: 800; }
.${p}-ann__item .${p}-ann__text::after { width: 1.1rem; height: .3rem; border-radius: 0; transform: skewX(-25deg); opacity: .7; }` : look === "petal" ? `${size}
.${p}-ann__media { border-radius: 50% 0; transform: rotate(45deg) scale(.86); }
.${p}-ann__media img { transform: rotate(-45deg) scale(1.3); }
.${p}-ann__item .${p}-ann__text::after { content: "❀"; width: auto; height: auto; border-radius: 0; background: none; font-size: .8rem; opacity: .75; }` : look === "tent" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.${p}-ann__label { letter-spacing: .03em; font-weight: 700; }
.${p}-ann__item .${p}-ann__text::after { width: .7rem; height: .5rem; border-radius: 0; clip-path: polygon(50% 0, 100% 100%, 0 100%); opacity: .7; }` : look === "comb" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.${p}-ann__item .${p}-ann__text::after { width: .6rem; height: .52rem; border-radius: 0; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); opacity: .7; }` : look === "dial" ? `${size}
.${p}-ann__media { border-radius: 50%; border: 2px solid currentColor; box-sizing: border-box; }
.${p}-ann__label { font-variant-numeric: tabular-nums; letter-spacing: .05em; }
.${p}-ann__item .${p}-ann__text::after { width: .55rem; height: .55rem; background: none; border: 1.5px solid currentColor; box-shadow: inset 0 0 0 1.5px transparent; opacity: .7; }` : look === "cloud" ? `${size}
.${p}-ann__media { border-radius: 60% 60% 40% 40% / 70% 70% 30% 30%; }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; box-shadow: .45rem .05rem 0 -.05rem currentColor; opacity: .55; margin-inline-end: .5rem; }` : look === "pixel" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(0 20%, 20% 20%, 20% 0, 80% 0, 80% 20%, 100% 20%, 100% 80%, 80% 80%, 80% 100%, 20% 100%, 20% 80%, 0 80%); }
.${p}-ann__label { text-transform: uppercase; letter-spacing: .1em; font-weight: 800; }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; border-radius: 0; box-shadow: .6rem 0 0 currentColor; opacity: .8; margin-inline-end: .6rem; }` : look === "tag" ? `${size}
.${p}-ann__media { border-radius: 3px; clip-path: polygon(22% 0, 100% 0, 100% 100%, 22% 100%, 0 50%); }
.${p}-ann__item .${p}-ann__text::after { width: .9rem; height: .5rem; border-radius: 1px; clip-path: polygon(30% 0, 100% 0, 100% 100%, 30% 100%, 0 50%); opacity: .7; }` : look === "clip" ? `${size}
.${p}-ann__media { border-radius: 2px; box-shadow: 3px 3px 0 currentColor; transform: rotate(-4deg); }
.${p}-ann__label { font-weight: 600; }
.${p}-ann__item .${p}-ann__text::after { width: .3rem; height: .9rem; border-radius: 999px; background: none; border: 1.5px solid currentColor; opacity: .7; }` : look === "bubble" ? `${size}
.${p}-ann__media { border-radius: 50%; box-shadow: inset -3px -3px 0 color-mix(in srgb, #fff 45%, transparent), 0 0 0 1.5px color-mix(in srgb, currentColor 45%, transparent); }
.${p}-ann__item .${p}-ann__text::after { width: .55rem; height: .55rem; background: none; border: 1.5px solid currentColor; box-shadow: .5rem -.35rem 0 -.12rem currentColor; opacity: .7; margin-inline-end: .5rem; }` : look === "mortar" ? `${size}
.${p}-ann__media { border-radius: 2px 2px 50% 50% / 2px 2px 70% 70%; border-top: 3px double currentColor; }
.${p}-ann__item .${p}-ann__text::after { content: "✲"; width: auto; height: auto; border-radius: 0; background: none; font-size: .75rem; opacity: .75; }` : look === "screen" ? `${size}
.${p}-ann__media { border-radius: 6px; box-shadow: 0 0 0 2px currentColor; }
.${p}-ann__item .${p}-ann__text::after { content: "▸"; width: auto; height: auto; border-radius: 0; background: none; font-size: .7rem; opacity: .8; }` : look === "lens" ? `${size}
.${p}-ann__media { border-radius: 50%; box-shadow: 0 0 0 2px currentColor, 0 0 0 4px color-mix(in srgb, currentColor 20%, transparent); }
.${p}-ann__item .${p}-ann__text::after { width: .9rem; height: .45rem; border-radius: 50%; background: none; border: 1.5px solid currentColor; opacity: .7; }` : look === "blob" ? `${size}
.${p}-ann__media { border-radius: 38% 62% 55% 45% / 45% 40% 60% 55%; transform: rotate(-6deg); }
.${p}-ann__label { font-weight: 700; }
.${p}-ann__item .${p}-ann__text::after { content: "★"; width: auto; height: auto; border-radius: 0; background: none; font-size: .7rem; opacity: .85; }` : look === "paw" ? `${size}
.${p}-ann__media { border-radius: 50%; outline: 2px dashed color-mix(in srgb, currentColor 55%, transparent); outline-offset: 2px; }
.${p}-ann__item .${p}-ann__text::after { width: .42rem; height: .42rem; box-shadow: .55rem -.3rem 0 currentColor, -.55rem -.3rem 0 currentColor; opacity: .6; margin-inline: .7rem; }` : `${size}
.${p}-ann__media { border-radius: 999px; box-shadow: 0 0 0 2px color-mix(in srgb, currentColor 25%, transparent); }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; opacity: .55; }`;
}, "lookCss");
function announceCss(prefix, look = "pill") {
  const p = prefix;
  return `
.${p}-ann.${p}-ann {
  --ann-fill: var(--ann-bg-light, var(--ann-bg, var(--color-primary)));
  --ann-text: var(--ann-ink-light, var(--ann-ink, var(--color-primary-reverse, #fff)));
  overflow: hidden;
  padding-block: 5px;
  border: 0;
  font-family: var(--font-main, inherit);
  background: var(--ann-fill);
  color: var(--ann-text);
}
html.${p}-mode-dark .${p}-ann.${p}-auto, .${p}-ann.${p}-dark {
  --ann-fill: var(--ann-bg-dark, var(--ann-bg-light, var(--ann-bg, var(--color-primary))));
  --ann-text: var(--ann-ink-dark, var(--ann-ink-light, var(--ann-ink, var(--color-primary-reverse, #fff))));
}
.${p}-ann__still {
  display: flex;
  justify-content: center;
  padding: 5px 1.5rem;
  text-align: center;
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
}
.${p}-ann__list {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 5px 0;
  list-style: none;
  white-space: nowrap;
}
.${p}-ann__item {
  flex: none;
  display: flex;
  align-items: center;
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
  animation: ${p}-ann-ltr var(--ann-speed, 18s) linear infinite;
}
.${p}-ann.is-rtl .${p}-ann__item { animation-name: ${p}-ann-rtl; }
.${p}-ann.is-back .${p}-ann__item { animation-name: ${p}-ann-ltr-back; }
.${p}-ann.is-rtl.is-back .${p}-ann__item { animation-name: ${p}-ann-rtl-back; }
.${p}-ann__list:hover .${p}-ann__item { animation-play-state: paused; }
.${p}-ann__text {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  padding-inline: 1.5rem;
}
.${p}-ann__item .${p}-ann__text::after {
  content: "";
  width: .35rem;
  height: .35rem;
  margin-inline-start: .9rem;
  border-radius: 50%;
  background: currentColor;
  opacity: .55;
  flex: none;
}
.${p}-ann__still .${p}-ann__text { padding-inline: 0; }
.${p}-ann__link { display: inline-flex; align-items: center; gap: .6rem; color: inherit; text-decoration: none; }
.${p}-ann__link:hover .${p}-ann__label { text-decoration: underline; text-underline-offset: 3px; }
.${p}-ann__link:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.${p}-ann__media {
  flex: none;
  display: inline-grid;
  place-items: center;
  overflow: hidden;
  background: color-mix(in srgb, currentColor 16%, transparent);
}
.${p}-ann__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.${p}-ann__media i { font-size: 15px; line-height: 1; }
.${p}-ann__media.is-hint {
  width: auto;
  padding-inline: .45rem;
  border: 1px dashed currentColor;
  background: color-mix(in srgb, currentColor 10%, transparent);
  clip-path: none;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  direction: ltr;
}
.${p}-anns { display: grid; }
.${p}-anns.is-stack > .${p}-ann + .${p}-ann { box-shadow: inset 0 1px 0 color-mix(in srgb, currentColor 18%, transparent); }
.${p}-anns.is-stack > .${p}-ann:nth-child(even):not(.is-own) { background-color: color-mix(in srgb, var(--ann-fill) 84%, #000); }
.${p}-anns.is-rotate > .${p}-ann { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .45s ease, visibility 0s linear .45s; }
.${p}-anns.is-rotate > .${p}-ann.is-on { opacity: 1; visibility: visible; transition: opacity .45s ease; }
@keyframes ${p}-ann-ltr { to { transform: translateX(-100%); } }
@keyframes ${p}-ann-rtl { to { transform: translateX(100%); } }
@keyframes ${p}-ann-ltr-back { from { transform: translateX(-100%); } to { transform: translateX(0); } }
@keyframes ${p}-ann-rtl-back { from { transform: translateX(100%); } to { transform: translateX(0); } }
@media (prefers-reduced-motion: reduce) {
  .${p}-ann .${p}-ann__item { animation: none !important; }
  .${p}-ann__item[aria-hidden="true"] { display: none; }
  .${p}-ann__list { justify-content: center; }
  .${p}-ann__item .${p}-ann__text::after { display: none; }
  .${p}-anns.is-rotate > .${p}-ann { transition: none; }
}
${lookCss(p, look)}
`;
}
__name(announceCss, "announceCss");
function announceTone(cfg) {
  const paint2 = /* @__PURE__ */ __name((key, variable) => {
    const value = String(cfg[key] || "").trim();
    return value ? `${variable}:${value}` : "";
  }, "paint");
  return [
    paint2("announce_bg", "--ann-bg-light"),
    paint2("announce_ink", "--ann-ink-light"),
    paint2("announce_bg_dark", "--ann-bg-dark"),
    paint2("announce_ink_dark", "--ann-ink-dark")
  ].filter(Boolean).join(";");
}
__name(announceTone, "announceTone");
function marquee(prefix, extraClass, style, body, own = !1, go = "") {
  const rtl = isRtl();
  return html`<div class="${prefix}-ann${rtl ? " is-rtl" : ""}${go === (rtl ? "left" : "right") ? " is-back" : ""}${own ? " is-own" : ""} ${extraClass}" style=${style}>
    <ul class="${prefix}-ann__list">
      ${Array.from({ length: COPIES }, (_, index) => html`<li class="${prefix}-ann__item" aria-hidden=${index ? "true" : "false"}><span class="${prefix}-ann__text">${body}</span></li>`)}
    </ul>
  </div>`;
}
__name(marquee, "marquee");
function announceBar(cfg, prefix, extraClass = "", tone = "") {
  const text = localizedString(cfg.announce).trim();
  return text ? String(unwrapValue(cfg.announce_mode) || "move") !== "still" ? marquee(prefix, extraClass, tone, text) : html`<div class="${prefix}-ann ${prefix}-ann__still ${extraClass}" style=${tone}><span class="${prefix}-ann__text">${text}</span></div>` : nothing;
}
__name(announceBar, "announceBar");
const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4.2A7.8 7.8 0 0 0 5.3 16l-.7 3.2 3.3-.7A7.8 7.8 0 1 0 12 4.2Zm3.7 10.3c-.2.5-1 .9-1.4 1-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-1.1-3.4-3.2-3.5-3.4-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.2 0 .3 0 .5.4.2.5.6 1.6.7 1.7.1.2 0 .3-.1.5l-.3.4c-.1.1-.2.2 0 .4.2.3.7 1 1.5 1.6.6.5 1.1.6 1.3.5l.4-.3c.2-.1.3-.1.5 0 .2.2 1 .8 1.1 1 .1.1.1.3 0 .5Z"></path></svg>', UP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 19V8.8L7.4 12.4 6 11l6-6 6 6-1.4 1.4L13 8.8V19h-2Z"></path></svg>';
function shown(value) {
  return value == null || value === "" ? !0 : flag(value);
}
__name(shown, "shown");
function sideOf(value, fallback) {
  return String(unwrapValue(value) || fallback) === "end" ? "end" : "start";
}
__name(sideOf, "sideOf");
function digitsOf(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/\D/g, "");
}
__name(digitsOf, "digitsOf");
function paint(el, bg, ink) {
  el.style.background = String(bg || "").trim(), el.style.color = String(ink || "").trim();
}
__name(paint, "paint");
function place(el, side, raised) {
  el.style.bottom = raised ? "5.6rem" : "1.15rem", el.style.insetInlineStart = side === "start" ? "1.15rem" : "auto", el.style.insetInlineEnd = side === "end" ? "1.15rem" : "auto";
}
__name(place, "place");
function syncDocks(cfg, prefix, nodes, onTop, options = {}) {
  const showWa = shown(cfg.show_whatsapp), showTop = shown(cfg.show_top) && !options.hideTop, waSide = sideOf(cfg.whatsapp_side, "start"), topSide = sideOf(cfg.top_side, "end"), stacked = showWa && showTop && waSide === topSide, digits = digitsOf(cfg.whatsapp_number || "201153958512"), message = localizedString(cfg.whatsapp_message), href = digits ? `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}` : "";
  if (showWa && href) {
    if (!nodes.wa) {
      const link = document.createElement("a");
      link.className = `${prefix}-dock ${prefix}-dock--wa`, link.target = "_blank", link.rel = "noopener noreferrer", link.innerHTML = WA, document.body.appendChild(link), nodes.wa = link;
    }
    nodes.wa.href = href, nodes.wa.setAttribute("aria-label", t({ ar: "واتساب", en: "WhatsApp" })), paint(nodes.wa, cfg.whatsapp_bg, cfg.whatsapp_ink), place(nodes.wa, waSide, stacked), nodes.wa.hidden = !1;
  } else nodes.wa && (nodes.wa.hidden = !0);
  const label = localizedString(cfg.top_label) || t({ ar: "أعلى", en: "Top" });
  if (shown(cfg.show_top)) {
    if (!nodes.top) {
      const button = document.createElement("button");
      button.type = "button", button.className = `${prefix}-dock ${prefix}-dock--top`, button.innerHTML = UP, button.addEventListener("click", onTop), document.body.appendChild(button), nodes.top = button;
    }
    if (nodes.top.setAttribute("aria-label", label), options.topText) {
      let caption = nodes.top.querySelector("span");
      caption || (caption = document.createElement("span"), nodes.top.appendChild(caption)), caption.textContent = label;
    }
    paint(nodes.top, cfg.top_bg, cfg.top_ink), place(nodes.top, topSide, !1), nodes.top.hidden = !showTop;
  } else nodes.top && (nodes.top.hidden = !0);
  return nodes;
}
__name(syncDocks, "syncDocks");
function clearDocks(nodes) {
  var _a, _b;
  (_a = nodes.wa) == null || _a.remove(), (_b = nodes.top) == null || _b.remove(), nodes.wa = null, nodes.top = null;
}
__name(clearDocks, "clearDocks");
function currentTone() {
  return document.documentElement.classList.contains("lg-mode-dark") ? "dark" : "light";
}
__name(currentTone, "currentTone");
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
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.lg-foot { position: relative; background: var(--lg-section-bg, #1b2a4a); color: #dfe6f3; padding-block: 64px 22px; font-size: .9rem; }
.lg-foot a { color: inherit; }
.lg-pass2 { display: grid; border-radius: 22px; overflow: hidden; background: #f5f2ec; color: #1b2a4a; }
@container (min-width: 760px) { .lg-pass2 { grid-template-columns: 1fr 260px; } }
.lg-pass2-main { display: grid; gap: 16px; padding: clamp(20px, 4vw, 34px); }
.lg-pass2-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 10px; padding-bottom: 12px; border-bottom: 2px solid #1b2a4a; }
.lg-flogo { font-family: var(--display); font-size: 2.4rem; line-height: 1.1; }
.lg-flogo img { height: 44px; width: auto; }
.lg-pass2-top span { font-size: .76rem; letter-spacing: .1em; color: #ef6c33; font-weight: 800; }
.lg-pass2-about { max-width: 60ch; color: #4a5878; }
.lg-pass2-cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 14px; }
.lg-pass2-cols small { display: block; margin-bottom: 6px; font-size: .7rem; font-weight: 800; letter-spacing: .14em; color: #8792ab; }
.lg-pass2-cols ul { display: grid; gap: 4px; }
.lg-pass2-cols a { font-weight: 700; }
.lg-pass2-cols a:hover { color: #ef6c33; }
.lg-pay { display: flex; flex-wrap: wrap; gap: 6px; }
.lg-pay img { width: 34px; height: 34px; border-radius: 8px; background: #fff; padding: 3px; }
.lg-pay span { padding: 4px 10px; border-radius: 6px; background: #fff; font-size: .72rem; }
.lg-pass2-stub { position: relative; display: grid; align-content: center; justify-items: center; gap: 14px; padding: 24px; background: #ef6c33; color: #fff; text-align: center; }
.lg-pass2-stub::before { content: ""; position: absolute; inset-block: 10px; inset-inline-start: -2px; border-inline-start: 4px dotted #f5f2ec; }
.lg-pass2-stub > small { font-weight: 800; letter-spacing: .12em; }
.lg-social { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.lg-social a { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: rgba(255,255,255,.18); }
.lg-social a:hover { background: #1b2a4a; }
.lg-social svg { width: 18px; height: 18px; display: block; }
.lg-code { width: 100%; height: 46px; background: repeating-linear-gradient(90deg, #fff 0 2px, transparent 2px 4px, #fff 4px 7px, transparent 7px 9px, #fff 9px 10px, transparent 10px 13px); opacity: .9; }
.lg-totop, .lg-top { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 6px 18px; border: 2px solid #fff; border-radius: 10px; background: none; color: #fff; font-weight: 800; cursor: pointer; }
.lg-top { display: none; }
.lg-foot-copy { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 24px; margin-top: 18px; font-size: .76rem; opacity: .7; }
.lg-dock { position: fixed; z-index: 80; display: inline-flex; align-items: center; justify-content: center; gap: .4rem; min-width: 3.5rem; min-height: 3.5rem; padding: .35rem 1rem; border: 0; border-radius: 14px; background: #2a9d8f; color: #fff; font-family: var(--font-main, inherit); font-size: .82rem; font-weight: 800; cursor: pointer; text-decoration: none; box-shadow: 4px 4px 0 #1b2a4a; }
.lg-dock--top { background: #ef6c33; }
.lg-dock[hidden] { display: none; }
.lg-dock svg { width: 1.25rem; height: 1.25rem; display: block; }
.lg-dock--wa { width: 3.5rem; padding: 0; clip-path: polygon(22% 0, 100% 0, 100% 100%, 22% 100%, 0 50%); border-radius: 4px; box-shadow: none; padding-inline-start: .4rem; }`;
function socialIcon(name) {
  return name === "instagram" ? html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"></rect><circle cx="12" cy="12" r="3.2"></circle><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"></circle></svg>` : name === "snapchat" ? html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4c2.4 0 4 1.8 4 4.2 0 1.2-.2 2 .4 2.6.3.3.8.4 1.1.6.4.3.3 1-.2 1.2-.8.3-1.3.2-1.7.6-.3.3-.4.8-.2 1.4.2.5-.2.9-.8.9-.7 0-1.1.4-1.6.7-.4.2-.7.2-1 .2s-.6 0-1-.2c-.5-.3-.9-.7-1.6-.7-.6 0-1-.4-.8-.9.2-.6.1-1.1-.2-1.4-.4-.4-.9-.3-1.7-.6-.5-.2-.6-.9-.2-1.2.3-.2.8-.3 1.1-.6.6-.6.4-1.4.4-2.6C8 5.8 9.6 4 12 4Z"></path></svg>` : name === "tiktok" ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 6c.6 2.2 2 3.6 4 4v2.2c-1.4 0-2.7-.4-4-1.2v5.2a5.2 5.2 0 1 1-5.2-5.2c.3 0 .6 0 .8.1v2.3a2.9 2.9 0 1 0 2 2.8V6H14Z"></path></svg>` : name === "whatsapp" ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4.2A7.8 7.8 0 0 0 5.3 16l-.7 3.2 3.3-.7A7.8 7.8 0 1 0 12 4.2Zm3.7 10.3c-.2.5-1 .9-1.4 1-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-1.1-3.4-3.2-3.5-3.4-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.2 0 .3 0 .5.4.2.5.6 1.6.7 1.7.1.2 0 .3-.1.5l-.3.4c-.1.1-.2.2 0 .4.2.3.7 1 1.5 1.6.6.5 1.1.6 1.3.5l.4-.3c.2-.1.3-.1.5 0 .2.2 1 .8 1.1 1 .1.1.1.3 0 .5Z"></path></svg>` : name === "youtube" ? html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="7" width="17" height="11" rx="2.5"></rect><path d="m11 10 4 2.2-4 2.2V10Z" fill="currentColor" stroke="none"></path></svg>` : name === "x" ? html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>` : html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="7"></circle></svg>`;
}
__name(socialIcon, "socialIcon");
const _TicketFooter = class _TicketFooter extends LitElement {
  constructor() {
    super(...arguments), this.storeName = "", this.dark = !1, this.raised = !1, this.atFooter = !1, this.stop = () => {
    }, this.docks = { wa: null, top: null }, this.onScroll = (event) => {
      const target = event == null ? void 0 : event.target, nested = target instanceof Element ? target.scrollTop : 0, next = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, nested) > 360;
      next !== this.raised && (this.raised = next);
    }, this.toTop = (event) => {
      event.preventDefault();
      const docs = [document];
      try {
        window.parent && window.parent !== window && docs.push(window.parent.document);
      } catch {
      }
      const nodes = /* @__PURE__ */ new Set();
      docs.forEach((doc) => {
        nodes.add(doc.documentElement), doc.body && nodes.add(doc.body), doc.scrollingElement && nodes.add(doc.scrollingElement), doc.querySelectorAll("*").forEach((el) => {
          el.scrollTop > 0 && nodes.add(el);
        });
      });
      let node = this;
      for (; node; )
        nodes.add(node), node = node.parentElement;
      nodes.forEach((el) => {
        try {
          el.scrollTo({ top: 0, behavior: "smooth" });
        } catch {
          el.scrollTop = 0;
        }
      });
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    var _a;
    super.connectedCallback(), this.classList.add("lg-host"), injectFonts(), injectStyles("lg-base", baseCss), injectStyles("lg-announce", announceCss("lg", "tag")), injectStyles("lg-ticket-footer", css);
    const stopLocale = watchLocale(this), onTone = /* @__PURE__ */ __name(() => {
      this.dark = currentTone() === "dark";
    }, "onTone");
    window.addEventListener("lg-tone", onTone), this.dark = currentTone() === "dark", this.stop = () => {
      stopLocale(), window.removeEventListener("lg-tone", onTone);
    }, document.addEventListener("scroll", this.onScroll, { capture: !0, passive: !0 });
    const api = window.Salla, read = /* @__PURE__ */ __name(() => {
      var _a2;
      this.storeName = ((_a2 = api == null ? void 0 : api.config) == null ? void 0 : _a2.get("store.name")) || "";
    }, "read");
    read(), (_a = api == null ? void 0 : api.onReady) == null || _a.call(api).then(read), this.onScroll();
  }
  disconnectedCallback() {
    var _a;
    this.stop(), document.removeEventListener("scroll", this.onScroll, { capture: !0 }), (_a = this.seen) == null || _a.disconnect(), clearDocks(this.docks), super.disconnectedCallback();
  }
  updated() {
    var _a;
    this.docks = syncDocks(getConfig(this.config), "lg", this.docks, this.toTop, { hideTop: this.atFooter, topText: !0 });
    const button = this.querySelector(".lg-totop");
    if ((_a = this.seen) == null || _a.disconnect(), !button) {
      this.atFooter = !1;
      return;
    }
    this.seen = new IntersectionObserver(([entry]) => {
      this.atFooter = entry.isIntersecting;
    }, { threshold: 0.5 }), this.seen.observe(button);
  }
  shown(value) {
    return value == null || value === "" ? !0 : flag(value);
  }
  render() {
    const cfg = getConfig(this.config), brand = localizedString(cfg.brand) || this.storeName || t({ ar: "المتجر", en: "Store" }), showTop = this.shown(cfg.show_top), topLabel = localizedString(cfg.top_label) || t({ ar: "العودة للأعلى", en: "Back to top" }), mark = localizedString(cfg.mark), columns = [1, 2].map((index) => ({
      title: localizedString(cfg[`col${index}_title`]),
      links: getCollectionItems(cfg[`col${index}`], `col${index}`).map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" })).filter((item) => item.label)
    })).filter((column) => column.title || column.links.length), socialTitle = localizedString(cfg.col3_title), socials = getCollectionItems(cfg.social, "social").map((item) => ({
      network: String(unwrapValue(item.network) || "instagram"),
      url: linkHref(item.url) || "#",
      label: {
        instagram: t({ ar: "إنستغرام", en: "Instagram" }),
        snapchat: t({ ar: "سناب شات", en: "Snapchat" }),
        tiktok: t({ ar: "تيك توك", en: "TikTok" }),
        whatsapp: t({ ar: "واتساب", en: "WhatsApp" }),
        x: t({ ar: "إكس", en: "X" }),
        youtube: t({ ar: "يوتيوب", en: "YouTube" })
      }[String(unwrapValue(item.network) || "instagram")] || t({ ar: "تواصل", en: "Social" })
    })).filter((item) => item.url), pays = getCollectionItems(cfg.payments, "payments").map((item) => ({ image: String(item.image || ""), label: localizedString(item.label) })).filter((item) => item.image || item.label), logo = this.dark && cfg.logo_dark || cfg.logo;
    return html`${announceBar(cfg, "lg", `lg-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <footer class=${`lg-root lg-foot ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        <div class="lg-pass2">
          <div class="lg-pass2-main">
            <div class="lg-pass2-top">
              <a href="#" class="lg-flogo">${logo ? html`<img src=${logo} alt=${brand} />` : html`${brand}`}</a>
              <span>${mark}</span>
            </div>
            ${localizedString(cfg.about) ? html`<p class="lg-pass2-about">${localizedString(cfg.about)}</p>` : nothing}
            <div class="lg-pass2-cols">
              ${columns.map((column) => html`<div><small>${column.title}</small><ul>${column.links.map((link) => html`<li><a href=${link.url}>${link.label}</a></li>`)}</ul></div>`)}
            </div>
            ${pays.length ? html`<div class="lg-pay">${pays.map((pay) => pay.image ? html`<img src=${pay.image} alt=${pay.label} width="32" height="32" title=${pay.label} />` : html`<span>${pay.label}</span>`)}</div>` : nothing}
          </div>
          <div class="lg-pass2-stub">
            <small>${socialTitle}</small>
            <div class="lg-social">${socials.map((item) => html`<a href=${item.url} aria-label=${item.label} target="_blank" rel="noopener noreferrer">${socialIcon(item.network)}</a>`)}</div>
            <span class="lg-code" aria-hidden="true"></span>
            ${showTop ? html`<button type="button" class="lg-totop" @click=${this.toTop}>${topLabel} <span aria-hidden="true">↑</span></button>` : nothing}
          </div>
        </div>
        <div class="lg-foot-copy"><span>${localizedString(cfg.copyright)}</span><span>${localizedString(cfg.legal)}</span></div>
      </div>
    </footer>`;
  }
};
__name(_TicketFooter, "TicketFooter");
let TicketFooter = _TicketFooter;
__decorateClass([
  property({ type: Object })
], TicketFooter.prototype, "config");
__decorateClass([
  state()
], TicketFooter.prototype, "storeName");
__decorateClass([
  state()
], TicketFooter.prototype, "dark");
__decorateClass([
  state()
], TicketFooter.prototype, "raised");
__decorateClass([
  state()
], TicketFooter.prototype, "atFooter");
typeof TicketFooter < "u" && TicketFooter.registerSallaComponent("salla-ticket-footer");
export {
  TicketFooter as default
};
