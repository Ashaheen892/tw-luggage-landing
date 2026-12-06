import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.lg-th { display: grid; gap: 26px; padding: clamp(26px, 5vw, 50px); border-radius: 30px; background: var(--card); border: 2px solid var(--ink); box-shadow: 10px 10px 0 var(--accent); }
@container (min-width: 880px) { .lg-th { grid-template-columns: 1fr 1fr; align-items: center; } }
.lg-th-text { margin-top: 10px; color: var(--ink-soft); }
.lg-th-hours { margin-top: 14px; font-weight: 700; color: var(--accent-2); font-size: .88rem; }
.lg-th-acts { position: relative; display: grid; gap: 18px; padding-inline-start: 34px; }
.lg-th-acts::before { content: ""; position: absolute; inset-inline-start: 10px; top: 14px; bottom: 14px; border-inline-start: 3px dashed var(--line); }
.lg-th-acts a { position: relative; display: grid; gap: 2px; }
.lg-th-acts a::before { content: ""; position: absolute; inset-inline-start: -31px; top: 8px; width: 18px; height: 18px; border-radius: 50%; background: var(--card); box-shadow: inset 0 0 0 4px var(--accent); }
.lg-th-acts a:hover::before { background: var(--accent); }
.lg-th-acts small { color: var(--muted); font-size: .76rem; }
.lg-th-acts b { overflow-wrap: anywhere; font-size: 1.08rem; }`;

export default class TripHelp extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-trip-help", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="lg-wrap">
        <div class="lg-th lg-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="lg-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="lg-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="lg-th-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="lg-th-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="lg-th-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
