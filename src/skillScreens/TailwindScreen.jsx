import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const twShowcaseCss = `
  .tw-showcase {
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #0b2538 0%, #0b0f1a 65%);
    border: 1px solid rgba(56, 189, 248, 0.28);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .tw-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
  .tw-logo {
    display: grid;
    place-items: center;
    width: 34px;
    height: 32px;
    border-radius: 8px;
    background: #0ea5e9;
    color: #ffffff;
    font-size: 11px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .tw-heading h5 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
  }
  .tw-heading h5 span {
    color: #38bdf8;
  }
  .tw-heading p {
    margin: 2px 0 0;
    font-size: 11.5px;
    color: #94a3b8;
  }

  .tw-flow {
    display: grid;
    grid-template-columns: 1fr auto 0.95fr auto 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .tw-arrow {
    display: grid;
    place-items: center;
    color: #38bdf8;
    font-size: 16px;
    font-weight: 700;
    opacity: 0.75;
  }
  .tw-panel,
  .tw-engine {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border-radius: 12px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
    min-width: 0;
  }
  .tw-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #94a3b8;
    margin-bottom: 8px;
  }
  .tw-window {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .tw-window > small {
    font-size: 10.5px;
    color: #64748b;
  }
  .tw-options {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
  }
  .tw-options button {
    padding: 4px 8px;
    border-radius: 6px;
    border: 1px solid #334155;
    background: #131a2b;
    color: #cbd5e1;
    font-size: 10.5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .tw-options button:hover {
    border-color: #38bdf8;
    color: #fff;
  }
  .tw-options button.tw-selected {
    background: #0ea5e9;
    border-color: #38bdf8;
    color: #0b1120;
    font-weight: 700;
  }
  .tw-shadow-control {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: auto;
    font-size: 11px;
    color: #cbd5e1;
    cursor: pointer;
  }
  .tw-shadow-control input {
    accent-color: #38bdf8;
  }

  .tw-engine {
    border-color: rgba(56, 189, 248, 0.25);
  }
  .tw-engine-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
  }
  .tw-engine-logo {
    padding: 2px 6px;
    border-radius: 5px;
    background: #0ea5e9;
    color: #fff;
    font-size: 9px;
    font-weight: 900;
  }
  .tw-engine-title {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #cbd5e1;
  }
  .tw-engine-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    margin-bottom: 5px;
    border-radius: 8px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  .tw-engine-item span {
    font-size: 10px;
    font-weight: 800;
    color: #38bdf8;
  }
  .tw-engine-item strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .tw-engine-item small {
    display: block;
    font-size: 9.5px;
    color: #94a3b8;
  }

  .tw-preview {
    color: #ffffff;
    transition: all 0.22s ease;
  }
  .tw-preview h6 {
    margin: 0 0 4px;
    font-size: 13px;
    font-weight: 700;
    color: #ffffff;
  }
  .tw-preview p {
    margin: 0 0 8px;
    font-size: 11px;
    line-height: 1.45;
    color: rgba(255, 255, 255, 0.9);
  }
  .tw-preview span {
    display: inline-block;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.2);
    font-size: 9.5px;
    font-weight: 700;
  }

  /* Live Utility Classes */
  .tw-preview.bg-sky-600 { background: #0284c7; }
  .tw-preview.bg-purple-600 { background: #9333ea; }
  .tw-preview.bg-emerald-600 { background: #059669; }
  .tw-preview.bg-rose-600 { background: #e11d48; }
  .tw-preview.rounded-md { border-radius: 6px; }
  .tw-preview.rounded-xl { border-radius: 12px; }
  .tw-preview.rounded-3xl { border-radius: 22px; }
  .tw-preview.p-3 { padding: 10px; }
  .tw-preview.p-6 { padding: 16px; }
  .tw-preview.p-8 { padding: 22px; }
  .tw-preview.shadow-xl { box-shadow: 0 16px 32px rgba(0, 0, 0, 0.45); }

  .tw-code {
    margin-top: auto;
    padding: 7px 8px;
    border-radius: 8px;
    background: #080d18;
    border: 1px solid #1e293b;
  }
  .tw-code small {
    display: block;
    font-size: 9.5px;
    color: #64748b;
    margin-bottom: 2px;
  }
  .tw-code code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 10.5px;
    color: #38bdf8;
    word-break: break-word;
  }

  .tw-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 12px;
  }
  .tw-feature-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .tw-feature-card span {
    font-size: 14px;
  }
  .tw-feature-card strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .tw-feature-card small {
    display: block;
    font-size: 10px;
    color: #94a3b8;
  }

  @media (max-width: 780px) {
    .tw-flow {
      grid-template-columns: 1fr;
    }
    .tw-arrow {
      transform: rotate(90deg);
    }
    .tw-features {
      grid-template-columns: 1fr;
    }
  }
`;

const COLOR_CLASSES = {
  sky: 'bg-sky-600',
  purple: 'bg-purple-600',
  emerald: 'bg-emerald-600',
  rose: 'bg-rose-600',
};

export default function TailwindScreen() {
  const [color, setColor] = useState('sky');
  const [radius, setRadius] = useState('rounded-xl');
  const [padding, setPadding] = useState('p-6');
  const [shadow, setShadow] = useState(true);

  const utilityClasses = [
    COLOR_CLASSES[color],
    radius,
    padding,
    shadow ? 'shadow-xl' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <SkillScreenTemplate
      title="Tailwind CSS"
      category="UI Styling"
      tagline="Utility-first CSS framework that lets developers compose responsive, custom designs directly in JSX using atomic spacing, color, and layout tokens—without bloated stylesheets."
      highlights={[
        "Zero-runtime CSS with purged production bundles containing only used utilities",
        "Consistent design tokens for color scales, spacing, border-radius, and elevation",
        "Mobile-first responsive prefixes (md:, lg:) & dark mode right in markup"
      ]}
      codeSnippet={`<div className="${utilityClasses}">\n  <h3>Tailwind Card</h3>\n  <p>Utility-first styling in action.</p>\n</div>`}
    >
      <section className="tw-showcase">
        <style>{twShowcaseCss}</style>

        <div className="tw-heading">
          <span className="tw-logo">TW</span>
          <div>
            <h5>What is <span>Tailwind CSS?</span></h5>
            <p>Build custom designs using utility-first CSS classes.</p>
          </div>
        </div>

        <div className="tw-flow">
          {/* UTILITY CLASSES */}
          <div className="tw-panel">
            <div className="tw-label">UTILITY CLASSES</div>
            <div className="tw-window">
              <small>Choose your styles</small>

              <div className="tw-options">
                {Object.keys(COLOR_CLASSES).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={color === item ? 'tw-selected' : ''}
                    onClick={() => setColor(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="tw-options">
                {['rounded-md', 'rounded-xl', 'rounded-3xl'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={radius === item ? 'tw-selected' : ''}
                    onClick={() => setRadius(item)}
                  >
                    {item.replace('rounded-', '')}
                  </button>
                ))}
              </div>

              <div className="tw-options">
                {['p-3', 'p-6', 'p-8'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={padding === item ? 'tw-selected' : ''}
                    onClick={() => setPadding(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label className="tw-shadow-control">
                <input
                  type="checkbox"
                  checked={shadow}
                  onChange={(e) => setShadow(e.target.checked)}
                />
                <span>Enable shadow</span>
              </label>
            </div>
          </div>

          <div className="tw-arrow" aria-hidden="true">➜</div>

          {/* TAILWIND ENGINE */}
          <div className="tw-engine">
            <div className="tw-engine-head">
              <span className="tw-engine-logo">TW</span>
              <span className="tw-engine-title">TAILWIND ENGINE</span>
            </div>

            {[
              ['01', 'Utility Classes', COLOR_CLASSES[color]],
              ['02', 'Spacing & Layout', `${padding} / flex`],
              ['03', 'Responsive Design', 'md: / lg:'],
              ['04', 'Customization', `${radius.replace('rounded-', '')} / ${shadow ? 'shadow' : 'flat'}`],
            ].map(([num, title, sub]) => (
              <div className="tw-engine-item" key={num}>
                <span>{num}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{sub}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="tw-arrow" aria-hidden="true">➜</div>

          {/* LIVE OUTPUT */}
          <div className="tw-panel">
            <div className="tw-label">LIVE DESIGN OUTPUT</div>
            <div className="tw-window tw-result">
              <small>Preview your design</small>

              <div className={`tw-preview ${utilityClasses}`}>
                <h6>Tailwind Card</h6>
                <p>Change utility classes and watch the design update instantly.</p>
                <span>Custom UI</span>
              </div>

              <div className="tw-code">
                <small>Generated classes</small>
                <code>{utilityClasses}</code>
              </div>
            </div>
          </div>
        </div>

        <div className="tw-features">
          <div className="tw-feature-card">
            <span>⚡</span>
            <div>
              <strong>Utility First</strong>
              <small>Style directly in markup</small>
            </div>
          </div>
          <div className="tw-feature-card">
            <span>🎨</span>
            <div>
              <strong>Easy Customization</strong>
              <small>Change styles quickly</small>
            </div>
          </div>
          <div className="tw-feature-card">
            <span>📱</span>
            <div>
              <strong>Responsive Design</strong>
              <small>Adapt to every screen</small>
            </div>
          </div>
        </div>
      </section>
    </SkillScreenTemplate>
  );
}
