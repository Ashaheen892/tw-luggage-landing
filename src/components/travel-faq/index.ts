import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-tf { display: grid; gap: 18px; }
@container (min-width: 880px) { .lg-tf { grid-template-columns: .9fr 1.1fr; align-items: start; } }
.lg-tf-qs { display: grid; gap: 6px; }
.lg-tf-qs button { display: grid; grid-template-columns: 30px 1fr; gap: 10px; align-items: center; padding: 14px 16px; border: 0; border-radius: 14px; background: none; color: var(--ink-soft); font-weight: 600; text-align: start; cursor: pointer; }
.lg-tf-qs button span { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 8px; background: var(--soft); font-size: .8rem; }
.lg-tf-qs button.is-on { background: var(--card); color: var(--ink); box-shadow: 0 10px 20px -18px rgba(0,0,0,.5); }
.lg-tf-qs button.is-on span { background: var(--accent); color: #fff; }
.lg-tf-a { position: sticky; top: 100px; padding: clamp(22px, 4vw, 34px); border-radius: 22px; background: var(--ink); color: var(--page); }
.lg-tf-a h3 { font-family: var(--display); font-size: 1.5rem; color: var(--accent); }
.lg-tf-a p { margin-top: 10px; opacity: .9; }`;

export default class TravelFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-travel-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    return html`<section id="faq" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="lg-tf">
          <div class="lg-tf-qs lg-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}><span>${localDigits(i + 1)}</span>${row.q}</button>`)}</div>
          <div class="lg-tf-a lg-rev" style="--i:1" role="tabpanel" aria-live="polite"><h3>${items[at].q}</h3><p>${items[at].a}</p></div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
