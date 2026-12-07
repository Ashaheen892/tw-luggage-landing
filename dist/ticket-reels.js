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
function watchReels(root, selector = "video[data-reel]") {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window)) return () => {
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      entry.isIntersecting && entry.intersectionRatio > 0.55 && !reduced ? video.play().catch(() => {
      }) : video.paused || video.pause();
    });
  }, { threshold: [0, 0.55, 1] });
  return root.querySelectorAll(selector).forEach((video) => io.observe(video)), () => io.disconnect();
}
__name(watchReels, "watchReels");
function clipUrl(value) {
  const raw = unwrapValue(value);
  if (typeof raw == "string") return raw.trim();
  if (raw && typeof raw == "object") {
    const url = raw.url ?? raw.src;
    if (typeof url == "string") return url.trim();
  }
  return "";
}
__name(clipUrl, "clipUrl");
function isFileClip(url) {
  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(url);
}
__name(isFileClip, "isFileClip");
function kindOf(url) {
  if (isFileClip(url)) return "file";
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "youtu.be" || host.includes("youtube.com") || host.includes("youtube-nocookie.com")) return "youtube";
    if (host.includes("vimeo.com")) return "vimeo";
  } catch {
  }
  return "other";
}
__name(kindOf, "kindOf");
function frameSrc(url) {
  var _a, _b;
  let frame = url;
  const kind = kindOf(url);
  try {
    const parsed = new URL(url);
    if (kind === "youtube") {
      const host = parsed.hostname.replace(/^www\./, "");
      let id = "";
      host === "youtu.be" ? id = parsed.pathname.split("/").filter(Boolean)[0] || "" : parsed.pathname.includes("/embed/") ? id = ((_a = parsed.pathname.split("/embed/")[1]) == null ? void 0 : _a.split("/")[0]) || "" : parsed.pathname.includes("/shorts/") ? id = ((_b = parsed.pathname.split("/shorts/")[1]) == null ? void 0 : _b.split("/")[0]) || "" : id = parsed.searchParams.get("v") || "", id && (frame = `https://www.youtube-nocookie.com/embed/${id}`);
    } else if (kind === "vimeo") {
      const id = parsed.pathname.split("/").filter(Boolean).pop() || "";
      /^\d+$/.test(id) && (frame = `https://player.vimeo.com/video/${id}`);
    }
  } catch {
    frame = url;
  }
  if (kind === "file") return frame;
  const params = new URLSearchParams();
  return params.set("autoplay", "1"), params.set("playsinline", "1"), kind === "youtube" ? (params.set("mute", "1"), params.set("rel", "0"), params.set("enablejsapi", "1")) : (kind === "vimeo" || params.set("mute", "1"), params.set("muted", "1")), `${frame}${frame.includes("?") ? "&" : "?"}${params.toString()}`;
}
__name(frameSrc, "frameSrc");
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
const css = `.lg-rl-media { position: relative; overflow: hidden; background: #111; }
.lg-rl-media > video, .lg-rl-media > img, .lg-rl-media > iframe, .lg-rl-media > .lg-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.lg-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.lg-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.lg-rl-pc { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 22px; }
.lg-rl-post { position: relative; display: grid; gap: 10px; padding: 12px 12px 16px; background: var(--card); box-shadow: 0 18px 30px -24px rgba(0,0,0,.5); }
.lg-rl-post:nth-child(odd) { transform: rotate(-1.4deg); }
.lg-rl-post:nth-child(even) { transform: rotate(1.2deg); }
.lg-rl-post .lg-rl-media { aspect-ratio: 9 / 14; }
.lg-rl-stamp { position: absolute; z-index: 4; top: 20px; inset-inline-start: 20px; display: grid; place-items: center; width: 58px; height: 66px; background: var(--card); color: var(--accent); font-size: .66rem; font-weight: 800; text-align: center; line-height: 1.2; padding: 4px; outline: 3px dotted var(--card); outline-offset: 2px; transform: rotate(6deg); }
.lg-rl-post small { color: var(--muted); font-size: .8rem; }`, _TicketReels = class _TicketReels extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.active = -1, this.opened = [], this.at = 0, this.stopReels = () => {
    };
  }
  updated() {
    this.stopReels(), this.stopReels = watchReels(this);
  }
  tap(index, video) {
    if (this.at = index, !!video) {
      if (!isFileClip(video)) {
        this.opened.includes(index) || (this.opened = [...this.opened, index]);
        return;
      }
      this.active = this.active === index ? -1 : index, this.querySelectorAll("video[data-reel]").forEach((el) => {
        const mine = Number(el.dataset.reel) === this.active;
        el.muted = !mine, mine && el.play().catch(() => {
        });
      });
    }
  }
  media(clip, index) {
    const file = clip.video && isFileClip(clip.video), frame = clip.video && !file && this.opened.includes(index);
    return html`${file ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>` : frame ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>` : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="lg-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="lg-rl-tap" aria-label=${file ? this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" }) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="lg-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "lg-ticket-reels", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopReels(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), clips = rows(cfg, "items").map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() })).filter((row) => row.video || row.poster);
    return Math.min(this.at, Math.max(0, clips.length - 1)), html`<section id="reels" class=${`lg-root lg-sec  ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="lg-rl-pc">${clips.map((clip, i) => html`<article class="lg-rl-post lg-rev" style=${`--i:${i % 4}`}>
          <div class="lg-rl-media">${this.media(clip, i)}</div>
          ${clip.detail ? html`<span class="lg-rl-stamp" aria-hidden="true">${clip.detail.split(/[·•|]/)[0]}</span>` : nothing}
          <b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}
          ${clip.button ? renderCta(clip.button, clip.url, "ghost") : nothing}
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_TicketReels, "TicketReels");
let TicketReels = _TicketReels;
__decorateClass([
  property({ type: Object })
], TicketReels.prototype, "config");
__decorateClass([
  state()
], TicketReels.prototype, "active");
__decorateClass([
  state()
], TicketReels.prototype, "opened");
__decorateClass([
  state()
], TicketReels.prototype, "at");
typeof TicketReels < "u" && TicketReels.registerSallaComponent("salla-ticket-reels");
export {
  TicketReels as default
};
