import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-sl-row { display: flex; justify-content: center; align-items: flex-end; gap: clamp(18px, 5vw, 60px); min-height: 330px; padding: 20px 10px 0; border-bottom: 4px solid var(--ink); }
.lg-sl-case { position: relative; display: block; width: calc(80px + var(--s) * 70px); height: calc(150px + var(--s) * 150px); padding: 0; border: 0; border-radius: 18px; background: var(--c, var(--soft-2)); cursor: pointer; transition: transform .3s; margin-bottom: 14px; }
.lg-sl-case::before { content: ""; position: absolute; left: 50%; top: -26px; width: 40%; height: 26px; margin-left: -20%; border: 5px solid var(--ink); border-bottom: 0; border-radius: 8px 8px 0 0; }
.lg-sl-case::after { content: ""; position: absolute; left: 14%; right: 14%; bottom: -14px; height: 14px; background: radial-gradient(circle, var(--ink) 6px, transparent 7px) 0 0 / 28px 14px space no-repeat, radial-gradient(circle, var(--ink) 6px, transparent 7px) 100% 0 / 28px 14px no-repeat; }
.lg-sl-case i { position: absolute; inset: 16% 22%; border-inline: 3px solid rgba(255,255,255,.35); }
.lg-sl-case.is-on { transform: translateY(-10px); box-shadow: 0 0 0 4px var(--accent); }
.lg-sl-case span { position: absolute; top: 10px; inset-inline-start: 10px; padding: 2px 8px; border-radius: 6px; background: rgba(255,255,255,.85); color: #1b2a4a; font-weight: 800; font-size: .8rem; }
.lg-sl-info { display: grid; gap: 14px; margin-top: 26px; }
@container (min-width: 760px) { .lg-sl-info { grid-template-columns: repeat(4, 1fr) auto; align-items: center; } }
.lg-sl-info div { display: grid; padding: 14px 16px; border-radius: 14px; background: var(--card); }
.lg-sl-info small { color: var(--muted); font-size: .76rem; }
.lg-sl-info b { font-size: 1.2rem; }`;

export default class SizeLineup extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-size-lineup", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), liters: numOf(row.liters, 40), days: localizedString(row.days), dims: localizedString(row.dims), weight: localizedString(row.weight), price: numOf(row.price), color: String(row.color || "") }))
      .filter((row) => row.name);
    if (!items.length) return html`<section id="sizes" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}><div class="lg-wrap">${heading(cfg)}${emptyCopy()}</div></section>`;
    const big = Math.max(...items.map((row) => row.liters));
    const at = Math.min(this.at, items.length - 1);
    const item = items[at];
    return html`<section id="sizes" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        <div class="lg-sl-row lg-rev" role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} aria-label=${row.name} class=${`lg-sl-case ${i === at ? "is-on" : ""}`} style=${`--s:${(row.liters / big).toFixed(2)};${row.color ? `--c:${row.color}` : ""}`} @click=${() => { this.at = i; }}><span>${row.name}</span><i aria-hidden="true"></i></button>`)}</div>
        <div class="lg-sl-info lg-rev" style="--i:1" aria-live="polite">
          <div><small>${t({ ar: "السعة", en: "Volume" })}</small><b>${localDigits(item.liters)} ${t({ ar: "لتر", en: "L" })}</b></div>
          <div><small>${t({ ar: "تكفي", en: "Lasts" })}</small><b>${item.days}</b></div>
          <div><small>${t({ ar: "المقاس", en: "Size" })}</small><b>${item.dims}</b></div>
          <div><small>${t({ ar: "السعر", en: "Price" })}</small><b>${priceText(item.price)}</b></div>
          ${renderCta(cfg.button, String(cfg.url || ""))}
        </div>
      </div>
    </section>`;
  }
}
