import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const htmlCssShowcaseCss = `
  .html-css-card {
    width: 100%;
    max-width: none;
    margin: 0;
    background: radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.12), transparent 55%),
                linear-gradient(180deg, #101726 0%, #0b101b 100%);
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 20px;
    padding: 2rem;
    color: #f8fafc;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
    box-sizing: border-box;
  }

  .hc-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.75rem;
  }

  .hc-badges {
    display: flex;
    gap: 0.4rem;
  }

  .badge-html, .badge-css {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.78rem;
    letter-spacing: 0.03em;
  }

  .badge-html {
    background: #f97316;
    color: #090d16;
  }

  .badge-css {
    background: #38bdf8;
    color: #090d16;
  }

  .hc-title-group h2 {
    margin: 0;
    font-size: 1.35rem;
    color: #38bdf8;
    letter-spacing: -0.01em;
  }

  .hc-title-group p {
    margin: 0.2rem 0 0;
    font-size: 0.9rem;
    color: #94a3b8;
  }

  .hc-pipeline {
    display: grid;
    grid-template-columns: 1fr auto 1.15fr auto 1fr;
    align-items: stretch;
    gap: 0.85rem;
    margin-bottom: 1.25rem;
  }

  .hc-panel {
    background: rgba(13, 19, 33, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.14);
    border-radius: 14px;
    padding: 1.15rem;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    min-width: 0;
  }

  .highlight-panel {
    border-color: rgba(56, 189, 248, 0.35);
    box-shadow: inset 0 0 24px rgba(56, 189, 248, 0.05);
  }

  .panel-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .panel-label {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #94a3b8;
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }

  .accent-label {
    color: #e2e8f0;
  }

  .mini-css {
    background: #38bdf8;
    color: #090d16;
    font-size: 0.65rem;
    font-weight: 800;
    padding: 2px 6px;
    border-radius: 4px;
  }

  .dots {
    display: flex;
    gap: 4px;
  }

  .dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #334155;
    display: inline-block;
  }

  .code-stack {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .code-row {
    width: 100%;
    background: #131c31;
    border: 1px solid rgba(148, 163, 184, 0.15);
    border-radius: 8px;
    padding: 0.55rem 0.75rem;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
  }

  .code-row.added {
    border-color: rgba(52, 211, 153, 0.45);
  }

  .code-row:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  .code-row:hover,
  .code-row.selected {
    border-color: rgba(56, 189, 248, 0.55);
    background: rgba(56, 189, 248, 0.08);
  }

  .code-row:hover {
    transform: translateX(2px);
  }

  .code-row.indent {
    margin-left: 0.75rem;
    border-left: 2px solid #f97316;
  }

  .code-row .tag {
    display: block;
    font-family: 'Fira Code', monospace;
    font-size: 0.72rem;
    color: #fdba74;
  }

  .code-row small {
    font-size: 0.68rem;
    color: #64748b;
  }

  .node-status {
    display: block;
    margin-top: 0.2rem;
    font-size: 0.62rem;
    font-weight: 700;
    color: #64748b;
  }

  .code-row.added .node-status {
    color: #34d399;
  }

  .toggle-stack {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .css-toggle {
    width: 100%;
    background: #131c31;
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 10px;
    padding: 0.6rem 0.75rem;
    display: flex;
    align-items: center;
    gap: 0.65rem;
    color: #f8fafc;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s ease;
  }

  .css-toggle:hover {
    border-color: rgba(56, 189, 248, 0.5);
  }

  .css-toggle.active {
    background: rgba(56, 189, 248, 0.08);
    border-color: rgba(56, 189, 248, 0.4);
  }

  .rule-icon {
    font-size: 1rem;
  }

  .rule-text {
    flex: 1;
  }

  .rule-text strong {
    display: block;
    font-size: 0.8rem;
    color: #f1f5f9;
  }

  .rule-text span {
    font-family: 'Fira Code', monospace;
    font-size: 0.66rem;
    color: #94a3b8;
  }

  .status-pill {
    font-size: 0.65rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 5px;
    background: #1e293b;
    color: #64748b;
  }

  .css-toggle.active .status-pill {
    background: rgba(52, 211, 153, 0.16);
    color: #34d399;
  }

  .live-badge {
    font-size: 0.72rem;
    font-weight: 600;
    color: #34d399;
  }

  .preview-stage {
    background: #090e1a;
    border: 1px solid rgba(148, 163, 184, 0.1);
    border-radius: 10px;
    padding: 1rem;
    min-height: 155px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }

  .empty-render {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 130px;
    text-align: center;
    color: #64748b;
  }

  .empty-render span {
    font-size: 1.35rem;
    margin-bottom: 0.35rem;
  }

  .empty-render strong {
    color: #94a3b8;
    font-size: 0.78rem;
  }

  .empty-render p {
    margin: 0.25rem 0 0;
    font-size: 0.68rem;
  }

  .demo-card {
    width: 100%;
    transition: all 0.25s ease;
  }

  .demo-card.theme-cyan {
    --demo-accent: #38bdf8;
    --demo-accent-rgb: 56, 189, 248;
  }

  .demo-card.theme-purple {
    --demo-accent: #a78bfa;
    --demo-accent-rgb: 167, 139, 250;
  }

  .demo-card.theme-orange {
    --demo-accent: #fb923c;
    --demo-accent-rgb: 251, 146, 60;
  }

  .demo-avatar {
    font-size: 0.75rem;
    font-weight: 700;
    margin-bottom: 4px;
  }

  .demo-info h3 {
    margin: 0;
    font-size: 0.9rem;
  }

  .demo-info p {
    margin: 2px 0 8px;
    font-size: 0.75rem;
    color: #94a3b8;
  }

  .demo-btn {
    font-size: 0.75rem;
    cursor: pointer;
  }

  .demo-card.is-theme {
    background: linear-gradient(135deg,
      rgba(var(--demo-accent-rgb), 0.16),
      rgba(99, 102, 241, 0.14));
    border: 1px solid rgba(var(--demo-accent-rgb), 0.4);
    box-shadow: 0 10px 25px rgba(var(--demo-accent-rgb), 0.2);
  }

  .demo-card.is-theme .demo-avatar {
    background: var(--demo-accent);
    color: #090d16;
  }

  .demo-card.is-theme .demo-btn {
    background: var(--demo-accent);
    color: #090d16;
    border: none;
    font-weight: 700;
  }

  .demo-card.is-layout {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.65rem;
    padding: 0.85rem;
  }

  .demo-card.is-layout .demo-avatar {
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    flex-shrink: 0;
  }

  .demo-card.is-layout .demo-info {
    flex: 1;
  }

  .demo-card.is-layout .demo-info p {
    margin: 0;
  }

  .demo-card.is-layout .demo-btn {
    padding: 0.4rem 0.75rem;
  }

  .demo-card.is-motion {
    border-radius: 12px;
  }

  .demo-card.is-motion .demo-avatar {
    border-radius: 50%;
  }

  .demo-card.is-motion .demo-btn {
    border-radius: 8px;
    transition: transform 0.2s ease;
  }

  .demo-card.is-motion .demo-btn:hover {
    transform: scale(1.06);
  }

  .demo-card.is-motion:hover {
    transform: translateY(-2px);
  }

  .demo-card.node-card {
    outline: 2px solid var(--demo-accent, #38bdf8);
    outline-offset: 3px;
  }

  .demo-card.node-avatar .demo-avatar {
    box-shadow: 0 0 0 4px rgba(var(--demo-accent-rgb, 56, 189, 248), 0.22);
  }

  .demo-card.node-info .demo-info {
    background: rgba(var(--demo-accent-rgb, 56, 189, 248), 0.12);
    border-radius: 7px;
    padding: 0.25rem 0.4rem;
  }

  .demo-card.node-button .demo-btn {
    box-shadow: 0 0 0 4px rgba(var(--demo-accent-rgb, 56, 189, 248), 0.22);
  }

  .demo-btn.following {
    background: #34d399 !important;
    color: #052e2b !important;
  }

  .theme-cycle {
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 999px;
    padding: 0.35rem 0.65rem;
    background: #131c31;
    color: #cbd5e1;
    font-size: 0.68rem;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  .preview-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .reset-demo {
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 999px;
    padding: 0.35rem 0.65rem;
    background: transparent;
    color: #94a3b8;
    font-size: 0.68rem;
    cursor: pointer;
  }

  .reset-demo:hover {
    color: #f8fafc;
    border-color: #94a3b8;
  }

  .theme-cycle:hover {
    border-color: var(--demo-accent, #38bdf8);
    color: #f8fafc;
  }

  .panel-footer-note {
    text-align: center;
    font-size: 0.74rem;
    color: #64748b;
    margin-top: 0.85rem;
  }

  .accent-text {
    color: #38bdf8;
    font-weight: 500;
  }

  .flow-arrow {
    color: #38bdf8;
    font-size: 1.1rem;
    font-weight: bold;
    text-align: center;
    align-self: center;
  }

  .hc-bottom-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.85rem;
    align-items: stretch;
  }

  .feature-box {
    background: rgba(13, 19, 33, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.14);
    border-radius: 12px;
    padding: 0.95rem 1.1rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    min-width: 0;
  }

  .f-icon {
    font-size: 1.1rem;
  }

  .feature-box strong {
    display: block;
    font-size: 0.86rem;
    color: #f1f5f9;
  }

  .feature-box p {
    margin: 0.15rem 0 0;
    font-size: 0.76rem;
    color: #94a3b8;
  }

  @media (max-width: 820px) {
    .hc-pipeline {
      grid-template-columns: 1fr;
    }
    .flow-arrow {
      transform: rotate(90deg);
    }
    .hc-bottom-grid {
      grid-template-columns: 1fr;
    }
  }
`;

const initialStyles = {
  theme: true,
  layout: true,
  motion: true,
};

export default function HtmlCssScreen() {
  const [activeStyles, setActiveStyles] = useState(initialStyles);
  const [isFollowing, setIsFollowing] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState(null);
  const [addedNodes, setAddedNodes] = useState({
    card: false,
    info: false,
    button: false,
  });
  const themes = [
    { name: 'Cyan', className: 'theme-cyan' },
    { name: 'Purple', className: 'theme-purple' },
    { name: 'Orange', className: 'theme-orange' },
  ];

  const toggleCssRule = (styleKey) => {
    setActiveStyles((current) => ({
      ...current,
      [styleKey]: !current[styleKey],
    }));
  };

  const activeCount = Object.values(activeStyles).filter(Boolean).length;
  const addedCount = Object.values(addedNodes).filter(Boolean).length;
  const demoClasses = [
    'demo-card',
    activeStyles.theme ? 'is-theme' : '',
    activeStyles.layout ? 'is-layout' : '',
    activeStyles.motion ? 'is-motion' : '',
    themes[themeIndex].className,
    selectedNode ? `node-${selectedNode}` : '',
  ].filter(Boolean).join(' ');

  const addNode = (node) => {
    setAddedNodes((current) => ({ ...current, [node]: true }));
    setSelectedNode(node);
  };

  const resetDemo = () => {
    setAddedNodes({ card: false, info: false, button: false });
    setSelectedNode(null);
    setIsFollowing(false);
  };

  const cycleTheme = () => {
    setThemeIndex((current) => (current + 1) % themes.length);
  };

  return (
    <SkillScreenTemplate
      title="HTML5 & CSS3"
      category="Web Foundations"
      tagline="Structuring semantic, SEO-friendly markup paired with modern CSS Grid, Flexbox, and GPU-accelerated animations."
      highlights={[
        "Semantic landmarks & ARIA attributes for WCAG accessibility",
        "CSS Grid, Flexbox, and custom properties (CSS variables)",
        "Smooth keyframe animations & prefers-reduced-motion support"
      ]}
      codeSnippet={`<section aria-labelledby="skills-heading">\n  <h2 id="skills-heading">Technical Capabilities</h2>\n</section>`}
    >
      <div className="html-css-card">
        <style>{htmlCssShowcaseCss}</style>

        <div className="hc-header">
          <div className="hc-badges">
            <span className="badge-html">HTML</span>
            <span className="badge-css">CSS</span>
          </div>
          <div className="hc-title-group">
            <h2>What are HTML &amp; CSS?</h2>
            <p>HTML structures your content, while CSS designs and brings it to life.</p>
          </div>
        </div>

        <div className="hc-pipeline">
          <div className="hc-panel">
            <div className="panel-top">
              <span className="panel-label">HTML STRUCTURE</span>
              <span className="dots"><i /><i /><i /></span>
            </div>

            <div className="code-stack">
              {[
                ['card', 'article', '<article class="card">', 'Semantic Container'],
                ['info', 'h3', '<h3>Profile Card</h3>', 'Heading Node'],
                ['button', 'button', '<button>Follow</button>', 'Interactive Element'],
              ].map(([node, element, markup, description], index) => (
                <button
                  type="button"
                  className={`code-row ${index > 0 ? 'indent' : ''} ${
                    selectedNode === node ? 'selected' : ''
                  } ${addedNodes[node] ? 'added' : ''}`}
                  key={node}
                  onClick={() => addNode(node)}
                  disabled={node !== 'card' && !addedNodes.card}
                  aria-pressed={addedNodes[node]}
                  aria-label={
                    addedNodes[node]
                      ? `${element} added to rendered UI`
                      : `Add ${element} to rendered UI`
                  }
                >
                  <span className="tag">{markup}</span>
                  <small>{description}</small>
                  <span className="node-status">
                    {addedNodes[node] ? '✓ Added' : node === 'card' ? '+ Add node' : '+ Add after card'}
                  </span>
                </button>
              ))}
            </div>

            <div className="panel-footer-note">Raw unstyled DOM elements</div>
          </div>

          <div className="flow-arrow" aria-hidden="true">➔</div>

          <div className="hc-panel highlight-panel">
            <div className="panel-top">
              <span className="panel-label accent-label">
                <span className="mini-css">CSS</span> STYLING RULES
              </span>
            </div>

            <div className="toggle-stack">
              {[
                ['theme', '🎨', 'Colors & Glass UI', 'background, border, shadow'],
                ['layout', '📐', 'Flexbox & Spacing', 'display: flex, gap, padding'],
                ['motion', '✨', 'Hover & Transitions', 'transition, transform, radius'],
              ].map(([styleKey, icon, title, description]) => (
                <button
                  type="button"
                  className={`css-toggle ${activeStyles[styleKey] ? 'active' : ''}`}
                  key={styleKey}
                  onClick={() => toggleCssRule(styleKey)}
                >
                  <span className="rule-icon">{icon}</span>
                  <span className="rule-text">
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </span>
                  <span className="status-pill">
                    {activeStyles[styleKey] ? 'ON' : 'OFF'}
                  </span>
                </button>
              ))}
            </div>

            <div className="panel-footer-note accent-text">Click rules above to toggle live</div>
          </div>

          <div className="flow-arrow" aria-hidden="true">➔</div>

          <div className="hc-panel">
            <div className="panel-top">
              <span className="panel-label">RENDERED UI</span>
              <span
                className="live-badge"
                style={{ color: activeCount === 0 ? '#f97316' : '#34d399' }}
              >
                {addedCount === 0 ? 'Rendered UI Empty' : `${addedCount}/3 Nodes Added`}
              </span>
            </div>

            <div className="preview-stage" aria-live="polite">
              {!addedNodes.card ? (
                <div className="empty-render">
                  <span aria-hidden="true">＋</span>
                  <strong>Rendered UI is empty</strong>
                  <p>Click the article node to add the card.</p>
                </div>
              ) : (
                <>
                  <div className={demoClasses}>
                    <div className="demo-avatar">AP</div>
                    {addedNodes.info && (
                      <div className="demo-info">
                        <h3>Profile Card</h3>
                        <p>Full-Stack Developer</p>
                      </div>
                    )}
                    {addedNodes.button && (
                      <button
                        type="button"
                        className={`demo-btn ${isFollowing ? 'following' : ''}`}
                        onClick={() => setIsFollowing((current) => !current)}
                        aria-pressed={isFollowing}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </button>
                    )}
                  </div>
                  <div className="preview-actions">
                    <button type="button" className="theme-cycle" onClick={cycleTheme}>
                      Theme: {themes[themeIndex].name}
                    </button>
                    <button type="button" className="reset-demo" onClick={resetDemo}>
                      Reset
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="panel-footer-note">
              {addedCount === 0
                ? 'Click HTML nodes to build the UI'
                : 'DOM + CSSOM = Painted Pixels'}
            </div>
          </div>
        </div>

        <div className="hc-bottom-grid">
          <div className="feature-box">
            <span className="f-icon orange">🧱</span>
            <div>
              <strong>Builds Structure</strong>
              <p>Semantic tags, headings &amp; forms</p>
            </div>
          </div>

          <div className="feature-box">
            <span className="f-icon cyan">🎯</span>
            <div>
              <strong>Controls Layout</strong>
              <p>Flexbox, Grid &amp; responsive design</p>
            </div>
          </div>

          <div className="feature-box">
            <span className="f-icon purple">💎</span>
            <div>
              <strong>Styles Visuals</strong>
              <p>Colors, typography &amp; animations</p>
            </div>
          </div>
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
