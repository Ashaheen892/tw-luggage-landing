import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
@container (max-width: 520px) { .lg-pass { grid-template-columns: 1fr; } .lg-pass-stub::before { inset: -1px 8px auto; border-inline-start: 0; border-top: 3px dotted var(--card); } }`;

export default class BoardHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-board-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const perks = rows<Record<string, any>>(cfg, "perks").map((row) => localizedString(row.text)).filter(Boolean);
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
}
