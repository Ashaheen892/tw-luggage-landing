import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-tp { display: grid; gap: 22px; align-items: stretch; }
@container (min-width: 900px) { .lg-tp { grid-template-columns: 1fr 1.1fr; } }
.lg-tp-ctrl { display: grid; gap: 18px; align-content: start; padding: clamp(20px, 4vw, 34px); border-radius: 24px; background: var(--ink); color: var(--page); }
.lg-tp-ctrl output { font-family: var(--display); font-size: 3.6rem; line-height: 1; color: var(--accent); }
.lg-tp-ctrl input[type=range] { width: 100%; accent-color: var(--accent); height: 28px; }
.lg-tp-seg { display: inline-flex; padding: 4px; border-radius: 999px; background: rgba(255,255,255,.1); width: fit-content; }
.lg-tp-seg button { padding: 8px 18px; border: 0; border-radius: 999px; background: none; color: inherit; cursor: pointer; font-weight: 700; }
.lg-tp-seg button.is-on { background: var(--page); color: var(--ink); }
.lg-tp-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; align-content: start; }
.lg-tp-list div { display: grid; justify-items: center; gap: 2px; padding: 16px 10px; border-radius: 16px; background: var(--card); border: 1px dashed var(--line); text-align: center; }
.lg-tp-list b { font-family: var(--display); font-size: 2rem; line-height: 1.1; color: var(--accent-2); }
.lg-tp-pick { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px; border-radius: 16px; background: color-mix(in srgb, var(--accent) 14%, var(--card)); }
.lg-tp-pick b { font-size: 1.2rem; }`;

export default class TripPacker extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private days = 0;
  @state() private cold = false;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-trip-packer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), per: numOf(row.per_day, 1), base: numOf(row.base), cold: numOf(row.cold_extra) })).filter((row) => row.name);
    const sizes = rows<Record<string, any>>(cfg, "sizes").map((row) => ({ name: localizedString(row.name), upto: numOf(row.upto_days, 5) })).filter((row) => row.name).sort((a, b) => a.upto - b.upto);
    const days = Math.min(30, Math.max(1, this.days || numOf(cfg.start, 7)));
    const count = (row: (typeof items)[number]) => Math.max(1, Math.round(row.base + row.per * days + (this.cold ? row.cold : 0)));
    const load = days + (this.cold ? 3 : 0);
    const size = sizes.find((row) => load <= row.upto) || sizes[sizes.length - 1];
    return html`<section id="packer" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        <div class="lg-tp">
          <div class="lg-tp-ctrl lg-rev">
            <label><span>${t({ ar: "مدة الرحلة", en: "Trip length" })}</span><br /><output>${t({ ar: `${localDigits(days)} ${days > 2 && days < 11 ? "أيام" : "يوماً"}`, en: `${days} days` })}</output>
              <input type="range" min="1" max="30" .value=${String(days)} @input=${(e: Event) => { this.days = Number((e.target as HTMLInputElement).value); }} /></label>
            <div class="lg-tp-seg" role="group">
              <button type="button" class=${this.cold ? "" : "is-on"} aria-pressed=${this.cold ? "false" : "true"} @click=${() => { this.cold = false; }}>${t({ ar: "جو دافئ", en: "Warm" })}</button>
              <button type="button" class=${this.cold ? "is-on" : ""} aria-pressed=${this.cold ? "true" : "false"} @click=${() => { this.cold = true; }}>${t({ ar: "جو بارد", en: "Cold" })}</button>
            </div>
          </div>
          <div class="lg-tp-list lg-rev" style="--i:1" aria-live="polite">
            ${items.map((row) => html`<div><b>${localDigits(count(row))}</b>${row.name}</div>`)}
            ${size ? html`<p class="lg-tp-pick"><span>${t({ ar: "الحقيبة المناسبة:", en: "Your bag:" })} <b>${size.name}</b></span>${renderCta(cfg.button, String(cfg.url || "#sizes"), "ghost")}</p>` : nothing}
          </div>
        </div>
      </div>
    </section>`;
  }
}
