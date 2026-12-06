import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-rr { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.lg-rr-item { display: grid; gap: 12px; padding: 22px; border-radius: 20px; background: var(--card); border: 1px solid var(--line); }
.lg-rr-route { display: flex; align-items: center; gap: 10px; font-family: var(--display); font-size: 1.5rem; }
.lg-rr-route i { flex: 1; border-top: 2px dotted var(--accent); }
.lg-rr-item p { color: var(--ink-soft); }
.lg-rr-who { display: flex; justify-content: space-between; gap: 10px; padding-top: 10px; border-top: 1px solid var(--line); font-size: .84rem; }
.lg-rr-who span { color: var(--muted); }`;

export default class RouteReviews extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-route-reviews", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ from: localizedString(row.from), to: localizedString(row.to), text: localizedString(row.text), name: localizedString(row.name), bag: localizedString(row.bag) })).filter((row) => row.text);
    return html`<section id="routes" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="lg-rr">${items.map((row, i) => html`<article class="lg-rr-item lg-rev" style=${`--i:${i % 3}`}>
          <p class="lg-rr-route"><b>${row.from}</b><i aria-hidden="true"></i><b>${row.to}</b></p>
          <p>${row.text}</p>
          <p class="lg-rr-who"><b>${row.name}</b><span>${row.bag}</span></p>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
