import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-fs { display: grid; gap: 24px; align-items: center; }
@container (min-width: 900px) { .lg-fs { grid-template-columns: 1.2fr .8fr; } }
.lg-fs-pic { position: relative; border-radius: 26px; overflow: hidden; background: var(--soft); aspect-ratio: 4 / 3; }
.lg-fs-pic img { width: 100%; height: 100%; object-fit: cover; }
.lg-fs-dot { position: absolute; left: var(--x); top: var(--y); display: grid; place-items: center; width: 38px; height: 38px; margin: -19px 0 0 -19px; padding: 0; border: 3px solid #fff; border-radius: 50%; background: var(--accent); color: #fff; font-weight: 800; cursor: pointer; box-shadow: 0 0 0 0 rgba(239,108,51,.6); animation: lg-ping 2s infinite; }
.lg-fs-dot.is-on { background: var(--ink); animation: none; }
@keyframes lg-ping { 70% { box-shadow: 0 0 0 14px rgba(239,108,51,0); } }
.lg-fs-panel { display: grid; gap: 10px; padding: 26px; border-radius: 22px; background: var(--card); border-top: 5px solid var(--accent); }
.lg-fs-panel span { color: var(--accent); font-weight: 800; font-size: .82rem; }
.lg-fs-panel h3 { font-family: var(--display); font-size: 1.6rem; }
.lg-fs-panel p { color: var(--ink-soft); }
.lg-fs-nav { display: flex; gap: 6px; margin-top: 8px; }
.lg-fs-nav button { width: 28px; height: 6px; padding: 0; border: 0; border-radius: 4px; background: var(--soft-2); cursor: pointer; }
.lg-fs-nav button.is-on { background: var(--accent); }`;

export default class FeatureSpots extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-feature-spots", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ title: localizedString(row.title), text: localizedString(row.text), x: Math.min(95, Math.max(5, numOf(row.x, 50))), y: Math.min(95, Math.max(5, numOf(row.y, 50))) })).filter((row) => row.title);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="features" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="lg-fs">
          <div class="lg-fs-pic lg-rev">${img(cfg.image, localizedString(cfg.title))}${items.map((row, i) => html`<button type="button" class=${`lg-fs-dot ${i === at ? "is-on" : ""}`} style=${`--x:${row.x}%;--y:${row.y}%`} aria-label=${row.title} aria-pressed=${i === at ? "true" : "false"} @click=${() => { this.at = i; }}>${localDigits(i + 1)}</button>`)}</div>
          <div class="lg-fs-panel lg-rev" style="--i:1" aria-live="polite">
            <span>${localDigits(at + 1)} / ${localDigits(items.length)}</span>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
            <div class="lg-fs-nav">${items.map((row, i) => html`<button type="button" aria-label=${row.title} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}></button>`)}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
