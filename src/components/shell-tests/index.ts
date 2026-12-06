import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-st { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; }
.lg-st-item { display: grid; justify-items: center; gap: 12px; padding: 24px 18px; border-radius: 24px; background: var(--card); text-align: center; }
.lg-st-ring { display: grid; place-items: center; width: 140px; height: 140px; border-radius: 50%; background: radial-gradient(circle, var(--card) 0 58%, transparent 59%), conic-gradient(var(--accent-2) calc(var(--p) * 1%), var(--soft) 0); }
.lg-st-ring b { font-family: var(--display); font-size: 1.7rem; line-height: 1.1; max-width: 100px; }
.lg-st-item h3 { font-size: 1.05rem; }
.lg-st-item p { color: var(--ink-soft); font-size: .88rem; }`;

export default class ShellTests extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-shell-tests", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ value: localizedString(row.value), title: localizedString(row.title), text: localizedString(row.text), level: Math.min(100, Math.max(0, numOf(row.level, 80))) })).filter((row) => row.title);
    return html`<section id="tests" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="lg-st">${items.map((row, i) => html`<article class="lg-st-item lg-rev" style=${`--i:${i % 4}`}>
          <span class="lg-st-ring" style=${`--p:${row.level}`}><b>${row.value}</b></span>
          <h3>${row.title}</h3>${row.text ? html`<p>${row.text}</p>` : nothing}
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
