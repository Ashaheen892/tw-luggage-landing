import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getCollectionItems, getConfig, linkHref, localizedString, t, unwrapValue, watchLocale } from "../../utils/config.js";
import { announceCss, announceStrips, announceTone, rotateStrips, stopStrips } from "../../utils/announce.js";
import { applyTone, currentTone, savedTone, schemeOf } from "../../utils/landing.js";
import { baseCss, injectFonts, injectStyles, sectionStyle, setKitFont, watchReveal } from "../../utils/styles.js";
import { localDigits } from "../../utils/ui.js";

const css = `.lg-bar { position: relative; padding-block: 12px; background: var(--lg-section-bg, var(--page)); }
.lg-ticket { position: relative; display: flex; align-items: stretch; min-height: 70px; border-radius: 14px; background: var(--card); box-shadow: 0 1px 0 var(--line), 0 14px 30px -26px rgba(20,30,60,.6); }
.lg-stub { position: relative; display: grid; align-content: center; padding: 8px 26px; border-radius: 14px 0 0 14px; background: var(--ink); color: var(--page); }
html[dir="rtl"] .lg-stub { border-radius: 0 14px 14px 0; }
.lg-stub::after { content: ""; position: absolute; inset-block: 0; inset-inline-end: -7px; width: 14px; background: radial-gradient(circle at 50% 50%, var(--lg-section-bg, var(--page)) 4px, transparent 5px) 0 0 / 14px 12px repeat-y; }
.lg-stub b { font-family: var(--display); font-size: 1.7rem; line-height: 1.1; }
.lg-stub small { font-size: .66rem; opacity: .75; }
.lg-stub img { height: 40px; width: auto; max-width: 34vw; object-fit: contain; }
.lg-ticket ul { display: flex; align-items: stretch; margin-inline-start: auto; }
.lg-ticket ul a { display: grid; align-content: center; padding: 0 18px; height: 100%; border-inline-start: 1px dashed var(--line); font-weight: 700; font-size: .88rem; color: var(--ink); }
.lg-ticket ul a small { font-size: .68rem; font-weight: 800; color: var(--accent); letter-spacing: .06em; }
.lg-ticket ul a:hover { background: var(--soft); }
.lg-tools { display: flex; align-items: center; gap: 6px; padding: 0 12px; border-inline-start: 1px dashed var(--line); }
.lg-menu, .lg-tone { display: inline-grid; place-items: center; width: 42px; height: 42px; padding: 0; border: 0; border-radius: 10px; background: var(--soft); color: var(--ink); cursor: pointer; }
.lg-tone svg { width: 18px; height: 18px; }
.lg-menu { display: none; }
@container (max-width: 860px) {
  .lg-stub { padding: 8px 18px; }
  .lg-stub small { display: none; }
  .lg-tools { margin-inline-start: auto; }
  .lg-ticket ul { display: none; position: absolute; inset-inline: 0; top: calc(100% + 8px); z-index: 5; flex-direction: column; padding: 8px; border-radius: 14px; background: var(--card); box-shadow: 0 24px 40px -28px rgba(20,30,60,.6); }
  .lg-ticket ul a { padding: 12px; border: 0; border-bottom: 1px dashed var(--line); }
  .lg-ticket.is-open ul { display: flex; }
  .lg-menu { display: inline-grid; }
}`;

export default class TicketBar extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  @state() private dark = false;
  private stop = () => {};
  private pinned: HTMLElement | null = null;
  private opened: HTMLElement[] = [];
  private modeKey = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("lg-host");
    injectFonts();
    injectStyles("lg-base", baseCss);
    injectStyles("lg-announce", announceCss("lg", "tag"));
    injectStyles("lg-ticket-bar", css);
    const stopLocale = watchLocale(this);
    const stopReveal = watchReveal(this);
    const onTone = () => { this.dark = currentTone() === "dark"; };
    window.addEventListener("lg-tone", onTone);
    this.stop = () => {
      stopLocale();
      stopReveal();
      window.removeEventListener("lg-tone", onTone);
      this.release();
    };
  }

  protected willUpdate() {
    const cfg = getConfig(this.config);
    setKitFont(this.kitFont(cfg));
    const key = `${unwrapValue(cfg.default_mode) || "light"}|${this.showMode(cfg)}`;
    if (key === this.modeKey) return;
    this.modeKey = key;
    applyTone(this.openingMode(cfg));
    this.dark = currentTone() === "dark";
  }

  disconnectedCallback() {
    stopStrips(this, "lg");
    this.stop();
    super.disconnectedCallback();
  }

  protected updated() {
    rotateStrips(this, "lg");
    this.pin();
  }

  private showMode(cfg: Record<string, any>): boolean {
    if (cfg.show_mode_toggle == null || cfg.show_mode_toggle === "") return true;
    return flag(cfg.show_mode_toggle);
  }

  /** Missing or off inherits the Salla store font. On uses the kit typeface. */
  private kitFont(cfg: Record<string, any>): boolean {
    if (cfg.use_kit_font == null || cfg.use_kit_font === "") return false;
    return flag(cfg.use_kit_font);
  }

  private openingMode(cfg: Record<string, any>): "light" | "dark" {
    const base = String(unwrapValue(cfg.default_mode) || "light");
    if (this.showMode(cfg)) {
      const saved = savedTone();
      if (saved) return saved;
    }
    if (base === "system") return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return base === "dark" ? "dark" : "light";
  }

  /** Keep the page where it was. Focusing the sticky header otherwise jumps to the top. */
  private place(run: () => void) {
    const view = this.ownerDocument.defaultView;
    if (!view) {
      run();
      return;
    }
    const nodes = new Set<Element>([this.ownerDocument.documentElement, this.ownerDocument.body]);
    if (this.ownerDocument.scrollingElement) nodes.add(this.ownerDocument.scrollingElement);
    let node: HTMLElement | null = this;
    while (node) {
      nodes.add(node);
      node = node.parentElement;
    }
    const marks = [...nodes].map((el) => [el, el.scrollTop] as const);
    const x = view.scrollX;
    const y = view.scrollY;
    const put = () => {
      for (const [el, top] of marks) if (el.scrollTop !== top) el.scrollTop = top;
      if (Math.abs(view.scrollY - y) > 1 || Math.abs(view.scrollX - x) > 1) view.scrollTo(x, y);
    };
    run();
    put();
    view.requestAnimationFrame(() => {
      put();
      view.requestAnimationFrame(put);
    });
  }

  private outerBox(): HTMLElement {
    let node: HTMLElement = this;
    while (node.parentElement && node.parentElement !== document.body && node.parentElement !== document.documentElement) {
      const parent = node.parentElement;
      const sections = [...parent.children].filter((el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE");
      if (sections.length > 1) return node;
      node = parent;
    }
    return node;
  }

  private pin() {
    const cfg = getConfig(this.config);
    const sticky = flag(cfg.sticky);
    const outer = this.outerBox();
    if (this.pinned && this.pinned !== outer) this.release();
    this.pinned = outer;
    outer.style.position = sticky ? "sticky" : "";
    outer.style.top = sticky ? "0" : "";
    outer.style.zIndex = sticky ? "40" : "";
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
    if (!sticky) return;
    let node = outer.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const flow = getComputedStyle(node);
      if (flow.overflowY === "auto" || flow.overflowY === "scroll") break;
      if (flow.overflowY === "hidden" || flow.overflowX === "hidden") {
        node.style.overflow = "clip";
        this.opened.push(node);
      }
      node = node.parentElement;
    }
  }

  private release() {
    if (this.pinned) {
      this.pinned.style.position = this.pinned.style.top = this.pinned.style.zIndex = "";
      this.pinned = null;
    }
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
  }

  render() {
    const cfg = getConfig(this.config);
    const brand = localizedString(cfg.brand) || ((window as any).Salla?.config?.get?.("store.name") as string) || "";
    const mark = localizedString(cfg.mark);
    const links = getCollectionItems<Record<string, any>>(cfg.links, "links")
      .map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" }))
      .filter((item) => item.label);
    const logo = (this.dark && cfg.logo_dark) || cfg.logo;

    return html`${announceStrips(cfg, "lg", "tag", `lg-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <header class=${`lg-root lg-bar ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        <nav class="lg-ticket ${this.open ? "is-open" : ""}">
          <a href=${linkHref(cfg.home_url) || "#"} class="lg-stub" aria-label=${brand}>
            ${logo ? html`<img src=${logo} alt=${brand} />` : html`<b>${brand}</b>${mark ? html`<small>${mark}</small>` : nothing}`}
          </a>
          ${links.length ? html`<ul>${links.map((item, i) => html`<li><a href=${item.url} @click=${() => { this.open = false; }}><small>${String.fromCharCode(65 + i)}${localDigits(i + 1)}</small>${item.label}</a></li>`)}</ul>` : nothing}
          <span class="lg-tools">${this.showMode(cfg) ? html`<button type="button" class="lg-tone" aria-pressed=${this.dark ? "true" : "false"} aria-label=${this.dark ? t({ ar: "التبديل إلى الوضع الفاتح", en: "Switch to light mode" }) : t({ ar: "التبديل إلى الوضع الداكن", en: "Switch to dark mode" })} @mousedown=${(event: Event) => event.preventDefault()} @click=${() => this.place(() => { applyTone(this.dark ? "light" : "dark"); this.dark = currentTone() === "dark"; })}>
          ${this.dark
            ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" /><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" /></g></svg>`
            : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 2.4a9 9 0 1 0 7.1 13.6A8 8 0 0 1 14.5 2.4z" /></svg>`}
        </button>` : nothing}
          <button type="button" class="lg-menu" aria-expanded=${this.open ? "true" : "false"} aria-label=${t({ ar: "القائمة", en: "Menu" })} @click=${() => { this.open = !this.open; }}>☰</button></span>
        </nav>
      </div>
    </header>`;
  }
}
