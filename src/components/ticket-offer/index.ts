import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.lg-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: lg-ofin .35s ease; }
@keyframes lg-ofin { from { opacity: 0; } }
.lg-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.lg-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.lg-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.lg-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.lg-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.lg-of-time b { font-variant-numeric: tabular-nums; }
.lg-of-note { display: block; opacity: .75; font-size: .76rem; }
.lg-of-pic img, .lg-of-pic .lg-ph { width: 100%; height: 100%; object-fit: cover; }

.lg-of-card { position: relative; display: grid; gap: 24px; align-items: center; max-width: 980px; margin-inline: auto; padding: clamp(28px, 5vw, 46px); padding-inline-start: clamp(70px, 9vw, 110px); background: var(--accent); color: #fff; clip-path: polygon(70px 0, 100% 0, 100% 100%, 70px 100%, 0 50%); border-radius: 6px; }
html[dir="rtl"] .lg-of-card { clip-path: polygon(0 0, calc(100% - 70px) 0, 100% 50%, calc(100% - 70px) 100%, 0 100%); }
@container (min-width: 760px) { .lg-of-card { grid-template-columns: auto 1fr 220px; } }
.lg-of-hole { position: absolute; top: 50%; inset-inline-start: 36px; width: 24px; height: 24px; margin-top: -12px; border-radius: 50%; background: var(--page); box-shadow: inset 0 0 0 4px rgba(0,0,0,.15); }
.lg-of-big { font-family: var(--display); font-size: clamp(3.6rem, 8vw, 5rem); line-height: 1; }
.lg-of-body { display: grid; gap: 10px; justify-items: start; }
.lg-of-kick { font-weight: 800; letter-spacing: .14em; font-size: .78rem; opacity: .85; }
.lg-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.25; }
.lg-of-code { border: 2px solid #fff; border-radius: 10px; overflow: hidden; }
.lg-of-code code { color: #fff; }
.lg-of-code button { background: #fff; color: #1b2a4a; }
.lg-of-card .lg-btn { background: #1b2a4a; border-color: #1b2a4a; }
.lg-of-time { font-weight: 800; }
.lg-of-pic { aspect-ratio: 4 / 5; border-radius: 12px; overflow: hidden; border: 4px solid #fff; transform: rotate(3deg); }`;

export default class TicketOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "lg-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-ticket-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`lg-of-card ${inPop ? "is-pop" : "lg-rev"}`}>
      <span class="lg-of-hole" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="lg-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="lg-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="lg-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="lg-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="lg-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="lg-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="lg-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="lg-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="lg-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`lg-root lg-sec lg-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="lg-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="lg-of-popin"><button type="button" class="lg-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
