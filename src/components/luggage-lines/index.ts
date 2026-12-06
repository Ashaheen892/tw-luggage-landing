import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-ll { display: flex; flex-wrap: wrap; justify-content: center; gap: 30px 20px; padding-top: 30px; }
.lg-ll-tag { position: relative; display: grid; justify-items: center; gap: 8px; width: 170px; padding: 34px 14px 18px; border-radius: 14px 14px 22px 22px; background: var(--card); color: var(--ink); text-align: center; box-shadow: 0 18px 30px -24px rgba(20,30,60,.5); transform-origin: 50% -20px; transition: transform .4s; }
.lg-ll-tag:nth-child(odd) { transform: rotate(-3deg); }
.lg-ll-tag:nth-child(even) { transform: rotate(3deg); }
.lg-ll-tag:hover { transform: rotate(0); }
.lg-ll-tag::before { content: ""; position: absolute; top: 12px; left: 50%; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: var(--page); box-shadow: inset 0 0 0 3px var(--accent); }
.lg-ll-tag::after { content: ""; position: absolute; bottom: 100%; left: 50%; width: 2px; height: 30px; margin-bottom: -18px; background: var(--accent); }
.lg-ll-tag figure { width: 100%; aspect-ratio: 1; border-radius: 10px; overflow: hidden; background: var(--soft); }
.lg-ll-tag img { width: 100%; height: 100%; object-fit: cover; }
.lg-ll-tag figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.4rem; color: var(--accent); }
.lg-ll-tag small { color: var(--muted); font-size: .78rem; }`;

export default class LuggageLines extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-luggage-lines", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="lg-ll">${items.map((row, at) => row.url
          ? html`<a class="lg-ll-tag lg-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="lg-ll-tag lg-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
