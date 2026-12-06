import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getCollectionItems, getConfig, linkHref, localizedString, t, unwrapValue, watchLocale } from "../../utils/config.js";
import { announceBar, announceCss, announceTone } from "../../utils/announce.js";
import { clearDocks, syncDocks, type DockNodes } from "../../utils/dock.js";
import { currentTone, schemeOf } from "../../utils/landing.js";
import { baseCss, injectFonts, injectStyles, sectionStyle } from "../../utils/styles.js";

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

function socialIcon(name: string) {
  if (name === "instagram") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"></rect><circle cx="12" cy="12" r="3.2"></circle><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"></circle></svg>`;
  if (name === "snapchat") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4c2.4 0 4 1.8 4 4.2 0 1.2-.2 2 .4 2.6.3.3.8.4 1.1.6.4.3.3 1-.2 1.2-.8.3-1.3.2-1.7.6-.3.3-.4.8-.2 1.4.2.5-.2.9-.8.9-.7 0-1.1.4-1.6.7-.4.2-.7.2-1 .2s-.6 0-1-.2c-.5-.3-.9-.7-1.6-.7-.6 0-1-.4-.8-.9.2-.6.1-1.1-.2-1.4-.4-.4-.9-.3-1.7-.6-.5-.2-.6-.9-.2-1.2.3-.2.8-.3 1.1-.6.6-.6.4-1.4.4-2.6C8 5.8 9.6 4 12 4Z"></path></svg>`;
  if (name === "tiktok") return html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 6c.6 2.2 2 3.6 4 4v2.2c-1.4 0-2.7-.4-4-1.2v5.2a5.2 5.2 0 1 1-5.2-5.2c.3 0 .6 0 .8.1v2.3a2.9 2.9 0 1 0 2 2.8V6H14Z"></path></svg>`;
  if (name === "whatsapp") return html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4.2A7.8 7.8 0 0 0 5.3 16l-.7 3.2 3.3-.7A7.8 7.8 0 1 0 12 4.2Zm3.7 10.3c-.2.5-1 .9-1.4 1-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-1.1-3.4-3.2-3.5-3.4-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.2 0 .3 0 .5.4.2.5.6 1.6.7 1.7.1.2 0 .3-.1.5l-.3.4c-.1.1-.2.2 0 .4.2.3.7 1 1.5 1.6.6.5 1.1.6 1.3.5l.4-.3c.2-.1.3-.1.5 0 .2.2 1 .8 1.1 1 .1.1.1.3 0 .5Z"></path></svg>`;
  if (name === "youtube") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="7" width="17" height="11" rx="2.5"></rect><path d="m11 10 4 2.2-4 2.2V10Z" fill="currentColor" stroke="none"></path></svg>`;
  if (name === "x") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>`;
  return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="7"></circle></svg>`;
}

export default class TicketFooter extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private storeName = "";
  @state() private dark = false;
  @state() private raised = false;
  @state() private atFooter = false;
  private stop = () => {};
  private docks: DockNodes = { wa: null, top: null };
  private seen?: IntersectionObserver;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("lg-host");
    injectFonts();
    injectStyles("lg-base", baseCss);
    injectStyles("lg-announce", announceCss("lg", "tag"));
    injectStyles("lg-ticket-footer", css);
    const stopLocale = watchLocale(this);
    const onTone = () => { this.dark = currentTone() === "dark"; };
    window.addEventListener("lg-tone", onTone);
    this.dark = currentTone() === "dark";
    this.stop = () => {
      stopLocale();
      window.removeEventListener("lg-tone", onTone);
    };
    document.addEventListener("scroll", this.onScroll, { capture: true, passive: true });
    const api = (window as any).Salla;
    const read = () => {
      this.storeName = api?.config?.get("store.name") || "";
    };
    read();
    api?.onReady?.().then(read);
    this.onScroll();
  }

  disconnectedCallback() {
    this.stop();
    document.removeEventListener("scroll", this.onScroll, { capture: true });
    this.seen?.disconnect();
    clearDocks(this.docks);
    super.disconnectedCallback();
  }

  protected updated() {
    this.docks = syncDocks(getConfig(this.config), "lg", this.docks, this.toTop, { hideTop: this.atFooter, topText: true });
    const button = this.querySelector(".lg-totop");
    this.seen?.disconnect();
    if (!button) {
      this.atFooter = false;
      return;
    }
    this.seen = new IntersectionObserver(([entry]) => {
      this.atFooter = entry.isIntersecting;
    }, { threshold: 0.5 });
    this.seen.observe(button);
  }

  private shown(value: unknown): boolean {
    if (value == null || value === "") return true;
    return flag(value);
  }

  private onScroll = (event?: Event) => {
    const target = event?.target;
    const nested = target instanceof Element ? target.scrollTop : 0;
    const top = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, nested);
    const next = top > 360;
    if (next !== this.raised) this.raised = next;
  };

  private toTop = (event: Event) => {
    event.preventDefault();
    const docs = [document];
    try {
      if (window.parent && window.parent !== window) docs.push(window.parent.document);
    } catch { /* the parent page is a different site */ }
    const nodes = new Set<Element>();
    docs.forEach((doc) => {
      nodes.add(doc.documentElement);
      if (doc.body) nodes.add(doc.body);
      if (doc.scrollingElement) nodes.add(doc.scrollingElement);
      doc.querySelectorAll("*").forEach((el) => {
        if (el.scrollTop > 0) nodes.add(el);
      });
    });
    let node: Element | null = this;
    while (node) {
      nodes.add(node);
      node = node.parentElement;
    }
    nodes.forEach((el) => {
      try { el.scrollTo({ top: 0, behavior: "smooth" }); } catch { el.scrollTop = 0; }
    });
  };

  render() {
    const cfg = getConfig(this.config);
    const brand = localizedString(cfg.brand) || this.storeName || t({ ar: "المتجر", en: "Store" });
    const showTop = this.shown(cfg.show_top);
    const topLabel = localizedString(cfg.top_label) || t({ ar: "العودة للأعلى", en: "Back to top" });
    const mark = localizedString(cfg.mark);
    const columns = [1, 2].map((index) => ({
      title: localizedString(cfg[`col${index}_title`]),
      links: getCollectionItems<Record<string, any>>(cfg[`col${index}`], `col${index}`)
        .map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" }))
        .filter((item) => item.label),
    })).filter((column) => column.title || column.links.length);
    const socialTitle = localizedString(cfg.col3_title);
    const socials = getCollectionItems<Record<string, any>>(cfg.social, "social")
      .map((item) => ({
        network: String(unwrapValue(item.network) || "instagram"),
        url: linkHref(item.url) || "#",
        label: ({
          instagram: t({ ar: "إنستغرام", en: "Instagram" }),
          snapchat: t({ ar: "سناب شات", en: "Snapchat" }),
          tiktok: t({ ar: "تيك توك", en: "TikTok" }),
          whatsapp: t({ ar: "واتساب", en: "WhatsApp" }),
          x: t({ ar: "إكس", en: "X" }),
          youtube: t({ ar: "يوتيوب", en: "YouTube" }),
        } as Record<string, string>)[String(unwrapValue(item.network) || "instagram")] || t({ ar: "تواصل", en: "Social" }),
      }))
      .filter((item) => item.url);
    const pays = getCollectionItems<Record<string, any>>(cfg.payments, "payments")
      .map((item) => ({ image: String(item.image || ""), label: localizedString(item.label) }))
      .filter((item) => item.image || item.label);
    const logo = (this.dark && cfg.logo_dark) || cfg.logo;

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
}
