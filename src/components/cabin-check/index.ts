import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.lg-cc { display: grid; gap: 22px; }
@container (min-width: 900px) { .lg-cc { grid-template-columns: 320px 1fr; align-items: start; } }
.lg-cc-rules { display: grid; gap: 8px; }
.lg-cc-rules button { display: grid; gap: 2px; padding: 14px 16px; border-radius: 14px; border: 1.5px solid var(--line); background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.lg-cc-rules button small { color: var(--muted); font-size: .78rem; }
.lg-cc-rules button.is-on { border-color: var(--ink); box-shadow: 4px 4px 0 var(--accent); }
.lg-cc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.lg-cc-bag { position: relative; display: grid; gap: 8px; padding: 18px; border-radius: 18px; background: var(--card); border: 2px solid transparent; }
.lg-cc-bag.is-ok { border-color: var(--accent-2); }
.lg-cc-bag.is-no { opacity: .55; }
.lg-cc-bag em { position: absolute; top: 14px; inset-inline-end: 14px; padding: 2px 10px; border-radius: 999px; font-style: normal; font-size: .72rem; font-weight: 800; background: var(--accent-2); color: #fff; }
.lg-cc-bag.is-no em { background: var(--soft-2); color: var(--ink-soft); }
.lg-cc-bag b { font-family: var(--display); font-size: 1.4rem; }
.lg-cc-bag small { color: var(--muted); font-size: .82rem; }
.lg-cc-box { position: relative; height: 90px; margin-top: 6px; border-radius: 8px; background: var(--soft); }
.lg-cc-box i { position: absolute; bottom: 0; inset-inline-start: 50%; width: var(--w); height: var(--h); transform: translateX(-50%); border-radius: 8px 8px 4px 4px; background: var(--ink); }
html[dir="rtl"] .lg-cc-box i { transform: translateX(50%); }
.lg-cc-box span { position: absolute; bottom: 0; inset-inline-start: 50%; width: var(--lw); height: var(--lh); transform: translateX(-50%); border: 2px dashed var(--accent); border-radius: 8px; }
html[dir="rtl"] .lg-cc-box span { transform: translateX(50%); }`;

export default class CabinCheck extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private rule = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "lg-cabin-check", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const rules = rows<Record<string, any>>(cfg, "rules").map((row) => ({ name: localizedString(row.name), h: numOf(row.h, 55), w: numOf(row.w, 40), d: numOf(row.d, 20), kg: numOf(row.kg, 7) })).filter((row) => row.name);
    const bags = rows<Record<string, any>>(cfg, "bags").map((row) => ({ name: localizedString(row.name), h: numOf(row.h), w: numOf(row.w), d: numOf(row.d), kg: numOf(row.kg) })).filter((row) => row.name);
    const ri = Math.min(this.rule, Math.max(0, rules.length - 1));
    const rule = rules[ri];
    const cm = t({ ar: "سم", en: "cm" });
    const top = Math.max(1, ...bags.map((b) => b.h), rule ? rule.h : 1);
    return html`<section id="cabin" class=${`lg-root lg-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="lg-wrap">
        ${heading(cfg)}
        ${rule && bags.length ? html`<div class="lg-cc">
          <div class="lg-cc-rules lg-rev" role="radiogroup">${rules.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === ri ? "true" : "false"} class=${i === ri ? "is-on" : ""} @click=${() => { this.rule = i; }}><b>${row.name}</b><small>${localDigits(row.h)}×${localDigits(row.w)}×${localDigits(row.d)} ${cm} · ${localDigits(row.kg)} ${t({ ar: "كغ", en: "kg" })}</small></button>`)}</div>
          <div class="lg-cc-grid" aria-live="polite">${bags.map((bag, i) => {
            const fits = bag.h <= rule.h && bag.w <= rule.w && bag.d <= rule.d;
            return html`<div class=${`lg-cc-bag lg-rev ${fits ? "is-ok" : "is-no"}`} style=${`--i:${i % 4}`}>
              <em>${fits ? t({ ar: "مسموحة", en: "Fits" }) : t({ ar: "أكبر", en: "Too big" })}</em>
              <b>${bag.name}</b><small>${localDigits(bag.h)}×${localDigits(bag.w)}×${localDigits(bag.d)} ${cm} · ${localDigits(bag.kg)} ${t({ ar: "كغ", en: "kg" })}</small>
              <span class="lg-cc-box" aria-hidden="true"><i style=${`--h:${(bag.h / top) * 100}%;--w:${(bag.w / top) * 70}%`}></i><span style=${`--lh:${(rule.h / top) * 100}%;--lw:${(rule.w / top) * 70}%`}></span></span>
            </div>`;
          })}</div>
        </div>
        ${localizedString(cfg.note) ? html`<p class="lg-hint" style="margin-top:14px">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
