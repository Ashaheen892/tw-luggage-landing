import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.lg-ts { max-width: 900px; margin-inline: auto; padding: 14px; border-radius: 16px; background: #0f1522; color: #f4d35e; }
.lg-ts-row { display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: center; padding: 12px 10px; border-bottom: 1px solid #22304d; }
.lg-ts-row:last-child { border-bottom: 0; }
.lg-ts-row span { color: #cfd8ea; font-size: .92rem; }
.lg-ts-row b { min-width: 150px; padding: 6px 12px; border-radius: 6px; background: #1b2338; font-family: ui-monospace, monospace, var(--sans); font-size: 1.5rem; letter-spacing: .12em; text-align: center; box-shadow: inset 0 -50% 0 rgba(0,0,0,.25); background-image: linear-gradient(180deg, transparent 49%, #0f1522 49% 51%, transparent 51%); }`;

export default class TravelStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".lg-ts-row b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-travel-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="lg-ts lg-rev">${items.map((row) => html`<div class="lg-ts-row"><span>${row.label}</span><b .textContent=${row.value}></b></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
