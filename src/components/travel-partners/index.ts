import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-tq { display: grid; gap: 26px; align-items: center; }
@container (min-width: 880px) { .lg-tq { grid-template-columns: 1fr 1.2fr; } }
.lg-tq-copy p:last-child { margin-top: 10px; color: var(--ink-soft); }
.lg-tq-page { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; padding: 26px; border-radius: 16px; background: color-mix(in srgb, var(--accent-2) 8%, var(--card)); background-image: repeating-linear-gradient(0deg, transparent 0 27px, color-mix(in srgb, var(--accent-2) 14%, transparent) 27px 28px); }
.lg-tq-stamp { display: grid; place-items: center; gap: 2px; width: 130px; height: 130px; padding: 12px; border-radius: 50%; border: 3px double var(--c, var(--accent)); color: var(--c, var(--accent)); text-align: center; font-weight: 800; font-size: .86rem; line-height: 1.3; transform: rotate(var(--r, -8deg)); }
.lg-tq-stamp:nth-child(3n+2) { --c: var(--accent-2); --r: 6deg; border-radius: 12px; }
.lg-tq-stamp:nth-child(3n) { --c: var(--ink); --r: -3deg; }
.lg-tq-stamp img { max-width: 80%; max-height: 50px; }
.lg-tq-stamp small { font-weight: 600; font-size: .72rem; opacity: .85; }`;

export default class TravelPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-travel-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<span>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : row.name}${row.role ? html`<small style="display:block">${row.role}</small>` : nothing}</span>`;
    return html`<section id="partners" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap lg-tq">
        <div class="lg-tq-copy lg-rev">
          ${localizedString(cfg.kicker) ? html`<p class="lg-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="lg-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="lg-tq-page lg-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="lg-tq-stamp" href=${row.url}>${inner(row)}</a>`
          : html`<div class="lg-tq-stamp">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
