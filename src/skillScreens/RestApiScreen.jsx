import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const restApiCss = `
  .api-workflow-card {
    width: 100%;
    background: radial-gradient(circle at 20% 0%, rgba(56, 189, 248, 0.08), transparent 45%),
      radial-gradient(circle at 80% 0%, rgba(167, 139, 250, 0.08), transparent 45%), #0b111e;
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 18px;
    padding: 1.5rem;
    color: #f8fafc;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.75);
    box-sizing: border-box;
  }
  .aw-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.35rem; }
  .aw-header h2 { margin: 0; font-size: 1.4rem; font-weight: 700; background: linear-gradient(90deg, #f8fafc, #38bdf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .aw-header p { margin: 0.4rem 0 0; font-size: 0.9rem; color: #94a3b8; }
  .interactive-hint { background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.3); color: #38bdf8; font-size: 0.74rem; font-weight: 600; padding: 0.35rem 0.75rem; border-radius: 999px; white-space: nowrap; }
  .aw-controls { display: flex; flex-wrap: wrap; gap: 0.55rem; margin-bottom: 1.5rem; }
  .step-pill { background: #131b2e; border: 1px solid rgba(148, 163, 184, 0.18); color: #94a3b8; font-size: 0.78rem; font-weight: 600; padding: 0.46rem 0.95rem; border-radius: 999px; cursor: pointer; transition: all 0.2s ease; }
  .step-pill:hover { color: #f8fafc; transform: translateY(-1px); }
  .step-pill.is-sky { background: rgba(56, 189, 248, 0.15); border-color: #38bdf8; color: #38bdf8; }
  .step-pill.is-amber { background: rgba(251, 191, 36, 0.15); border-color: #fbbf24; color: #fbbf24; }
  .step-pill.is-purple { background: rgba(167, 139, 250, 0.15); border-color: #a78bfa; color: #a78bfa; }
  .step-pill.is-emerald { background: rgba(52, 211, 153, 0.15); border-color: #34d399; color: #34d399; }
  .step-pill.fanout-btn { background: rgba(16, 185, 129, 0.12); border-color: rgba(16, 185, 129, 0.4); color: #34d399; }
  .step-pill.reset-btn { background: #1e293b; color: #cbd5e1; }
  .aw-pipeline { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.6rem; }
  .aw-stage { background: #0f172a; border: 1.5px solid rgba(148, 163, 184, 0.16); border-radius: 14px; padding: 1rem; min-height: 245px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; user-select: none; transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease; }
  .aw-stage:hover { transform: translateY(-4px); }
  .theme-sky { border-top: 3px solid #38bdf8; }
  .theme-amber { border-top: 3px solid #fbbf24; }
  .theme-purple { border-top: 3px solid #a78bfa; }
  .theme-emerald { border-top: 3px solid #34d399; }
  .theme-sky.is-selected { border-color: #38bdf8; background: linear-gradient(180deg, rgba(56, 189, 248, 0.14), #0f172a); box-shadow: 0 12px 28px -8px rgba(56, 189, 248, 0.35); transform: translateY(-4px); }
  .theme-amber.is-selected { border-color: #fbbf24; background: linear-gradient(180deg, rgba(251, 191, 36, 0.14), #0f172a); box-shadow: 0 12px 28px -8px rgba(251, 191, 36, 0.35); transform: translateY(-4px); }
  .theme-purple.is-selected { border-color: #a78bfa; background: linear-gradient(180deg, rgba(167, 139, 250, 0.15), #0f172a); box-shadow: 0 12px 28px -8px rgba(167, 139, 250, 0.35); transform: translateY(-4px); }
  .theme-emerald.is-selected { border-color: #34d399; background: linear-gradient(180deg, rgba(52, 211, 153, 0.14), #0f172a); box-shadow: 0 12px 28px -8px rgba(52, 211, 153, 0.35); transform: translateY(-4px); }
  .stage-top { display: flex; justify-content: space-between; align-items: center; gap: 0.4rem; margin-bottom: 0.85rem; }
  .stage-title { font-weight: 700; font-size: 0.95rem; color: #f8fafc; }
  .stage-tag { font-size: 0.62rem; font-weight: 800; letter-spacing: 0.06em; }
  .tag-sky { color: #38bdf8; } .tag-amber { color: #fbbf24; } .tag-purple { color: #a78bfa; } .tag-emerald { color: #34d399; }
  .stage-body { background: #070b15; border: 1px solid rgba(148, 163, 184, 0.12); border-radius: 10px; padding: 0.7rem; min-height: 132px; display: flex; flex-direction: column; justify-content: center; gap: 0.55rem; }
  .item-chip { background: #11192c; border: 1px solid rgba(148, 163, 184, 0.14); border-radius: 8px; padding: 0.5rem 0.6rem; display: flex; justify-content: space-between; align-items: center; gap: 0.35rem; font-family: 'Fira Code', monospace; font-size: 0.71rem; color: #e2e8f0; }
  .chip-sky { border-left: 3px solid #38bdf8; } .chip-amber { border-left: 3px solid #fbbf24; } .chip-purple { border-left: 3px solid #a78bfa; } .chip-emerald { border-left: 3px solid #34d399; }
  .badge-sky { color: #38bdf8; } .badge-amber { color: #fbbf24; } .badge-purple { color: #c084fc; } .badge-emerald { color: #34d399; } .badge-muted { color: #64748b; }
  .badge-sky, .badge-amber, .badge-purple, .badge-emerald, .badge-muted { font-size: 0.65rem; }
  .stage-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 0.85rem; font-size: 0.73rem; color: #94a3b8; }
  .footer-pill { font-size: 0.66rem; font-weight: 700; padding: 0.2rem 0.55rem; border-radius: 999px; }
  .pill-sky { background: rgba(56, 189, 248, 0.16); color: #38bdf8; } .pill-amber { background: rgba(251, 191, 36, 0.16); color: #fbbf24; } .pill-purple { background: rgba(167, 139, 250, 0.16); color: #a78bfa; } .pill-emerald { background: rgba(52, 211, 153, 0.16); color: #34d399; }
  .stage-arrow { color: #475569; font-size: 1.05rem; font-weight: bold; text-align: center; align-self: center; transition: color 0.25s ease; }
  .stage-arrow.lit { color: #38bdf8; }
  .fanout-divider { display: grid; grid-template-columns: 1fr auto; align-items: center; margin-top: 1.1rem; padding: 0 0.5rem; }
  .divider-center { text-align: center; }
  .fanout-label { background: #131c31; border: 1px solid rgba(148, 163, 184, 0.16); color: #94a3b8; font-size: 0.72rem; padding: 0.28rem 0.85rem; border-radius: 999px; }
  .anchor-badge { background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.45); color: #34d399; font-size: 0.74rem; font-weight: 600; padding: 0.32rem 0.85rem; border-radius: 999px; cursor: pointer; }
  .routing-svg { width: 100%; height: 44px; display: block; margin: 0.2rem 0; }
  .route-line { fill: none; stroke-width: 1.8; stroke-dasharray: 5 5; opacity: 0.65; }
  .line-rose { stroke: #fb7185; } .line-cyan { stroke: #38bdf8; } .line-violet { stroke: #c084fc; }
  .aw-targets { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
  .target-box { background: #0f172a; border: 1.5px solid rgba(148, 163, 184, 0.16); border-radius: 12px; padding: 0.85rem 1.1rem; display: flex; justify-content: space-between; align-items: center; cursor: pointer; user-select: none; transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease; }
  .target-box:hover { transform: translateY(-3px); }
  .target-rose.is-selected { border-color: #fb7185; box-shadow: 0 8px 22px rgba(251, 113, 133, 0.25); }
  .target-cyan.is-selected { border-color: #38bdf8; box-shadow: 0 8px 22px rgba(56, 189, 248, 0.25); }
  .target-violet.is-selected { border-color: #c084fc; box-shadow: 0 8px 22px rgba(192, 132, 252, 0.25); }
  .target-name { font-weight: 700; font-size: 0.88rem; color: #f1f5f9; }
  .target-pill { font-family: 'Fira Code', monospace; font-size: 0.72rem; font-weight: 600; padding: 0.22rem 0.65rem; border-radius: 999px; }
  .pill-rose { background: rgba(251, 113, 133, 0.14); border: 1px solid rgba(251, 113, 133, 0.4); color: #fb7185; }
  .pill-cyan { background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.4); color: #38bdf8; }
  .pill-violet { background: rgba(192, 132, 252, 0.14); border: 1px solid rgba(192, 132, 252, 0.4); color: #c084fc; }
  .inspector-bar { margin-top: 1.25rem; background: #070b15; border: 1px solid rgba(148, 163, 184, 0.16); border-radius: 12px; padding: 0.85rem 1.1rem; display: flex; align-items: center; gap: 0.75rem; }
  .inspector-dot { width: 10px; height: 10px; border-radius: 50%; background: #38bdf8; box-shadow: 0 0 10px #38bdf8; flex-shrink: 0; }
  .inspector-bar p { margin: 0; font-size: 0.84rem; color: #cbd5e1; line-height: 1.45; }
  .inspector-bar code { background: rgba(255, 255, 255, 0.08); padding: 2px 6px; border-radius: 4px; color: #38bdf8; font-family: 'Fira Code', monospace; font-size: 0.78rem; }
  @media (max-width: 860px) {
    .aw-header { flex-direction: column; }
    .aw-pipeline { grid-template-columns: 1fr; }
    .stage-arrow { transform: rotate(90deg); }
    .aw-targets { grid-template-columns: 1fr; }
    .routing-svg { display: none; }
  }
`;

const nodeDetails = {
  1: { color: '#38bdf8', pill: 'is-sky', title: '01. Client App:', text: 'Sends a stateless HTTP request', code: 'GET /api/v1/users', suffix: 'with a Bearer JWT token in the header.' },
  2: { color: '#fbbf24', pill: 'is-amber', title: '02. API Gateway:', text: 'Acts as the single entry point—verifying JWT signatures, enforcing rate limits', code: '100 req/min', suffix: 'and terminating SSL.' },
  3: { color: '#a78bfa', pill: 'is-purple', title: '03. REST API Controller:', text: 'Maps the HTTP verb and URI to backend business logic and formats a clean JSON response.' },
  4: { color: '#34d399', pill: 'is-emerald', title: '04. Data & Cache Layer:', text: 'Checks Redis first for sub-millisecond reads before querying PostgreSQL or MongoDB.' },
  5: { color: '#34d399', title: 'Service Fan-Out:', text: 'The API Gateway routes traffic dynamically by URL path to independent Auth, Core Orders, and AI Inference microservices.' },
  6: { color: '#fb7185', title: 'Auth Service:', text: 'Dedicated microservice handling login, refresh token rotation, OAuth2 scopes, and role-based permissions.' },
  7: { color: '#38bdf8', title: 'Orders / Core API:', text: 'Transactional REST service managing CRUD operations, payment webhooks, and idempotency keys.' },
  8: { color: '#c084fc', title: 'AI / ML Inference Service:', text: 'Isolated Python/FastAPI service running model inference without slowing down core API routes.' },
};

const stages = [
  { id: 1, theme: 'sky', title: 'Client App', tag: 'FRONTEND', endpoint: 'GET /api/v1/users', endpointBadge: 'HTTPS', endpointClass: 'badge-sky', second: 'Authorization', secondBadge: 'Bearer JWT', footer: 'Origin: React / Mobile', step: 'Step 01' },
  { id: 2, theme: 'amber', title: 'API Gateway', tag: 'EDGE PROXY', endpoint: 'JWT Auth Check', endpointBadge: '✓ Valid', endpointClass: 'badge-emerald', second: 'Rate Limiter', secondBadge: '12 / 100 rpm', footer: 'Kong / AWS GW', step: 'Step 02' },
  { id: 3, theme: 'purple', title: 'REST API', tag: 'CONTROLLER', endpoint: 'GET /users/:id', endpointBadge: '200 OK', endpointClass: 'badge-purple', second: 'Business Logic', secondBadge: '14ms', footer: 'Node.js / FastAPI', step: 'Step 03' },
  { id: 4, theme: 'emerald', title: 'Data & Cache', tag: 'PERSISTENCE', endpoint: 'Redis Cache', endpointBadge: 'HIT (2ms)', endpointClass: 'badge-emerald', second: 'PostgreSQL / Mongo', secondBadge: 'Primary', footer: 'Payload: JSON', step: 'Step 04' },
];

const targets = [
  { id: 6, className: 'target-rose', name: 'Auth Service', pill: 'JWT / OAuth', pillClass: 'pill-rose' },
  { id: 7, className: 'target-cyan', name: 'Orders / Core API', pill: '/api/orders', pillClass: 'pill-cyan' },
  { id: 8, className: 'target-violet', name: 'AI / ML Inference', pill: '/ml/predict', pillClass: 'pill-violet' },
];

export default function RestApiScreen() {
  const [activeNode, setActiveNode] = useState(1);
  const selected = activeNode === 5 ? [2, 6, 7, 8] : [activeNode];
  const detail = nodeDetails[activeNode];

  const activateNode = (id) => setActiveNode(id === 0 ? 1 : id);
  const handleKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activateNode(id);
    }
  };

  return (
    <SkillScreenTemplate
      title="REST APIs & API Gateways"
      category="API Architecture"
      tagline="Building versioned, rate-limited, and well-documented APIs with centralized routing and clean error contracts."
      highlights={[
        "Consistent HTTP status codes & structured error payloads",
        "Rate limiting, CORS policies, and request schema validation",
        "Seamless integration with React, mobile, and third-party webhooks"
      ]}
      codeSnippet={`GET /api/v1/repos/:owner  -> 200 OK (142ms)\nX-RateLimit-Remaining: 59`}
    >
      <div className="api-workflow-card">
        <style>{restApiCss}</style>
        <div className="aw-header">
          <div>
            <h2>REST API &amp; API Gateway Architecture</h2>
            <p>Click any stage box, step button, or microservice below to inspect how requests flow and scale.</p>
          </div>
          <span className="interactive-hint">🖱️ Click any card</span>
        </div>

        <div className="aw-controls">
          {[
            [1, '1. Client Request', 'is-sky'], [2, '2. Gateway Guard', 'is-amber'],
            [3, '3. REST Controller', 'is-purple'], [4, '4. Data & Cache', 'is-emerald'],
            [5, '⚡ Service Fan-Out', 'fanout-btn'],
          ].map(([id, label, className]) => (
            <button type="button" key={id} className={`step-pill ${className} ${activeNode === id ? nodeDetails[id].pill || '' : ''}`} onClick={() => activateNode(id)}>
              {label}
            </button>
          ))}
          <button type="button" className="step-pill reset-btn" onClick={() => activateNode(0)}>Reset</button>
        </div>

        <div className="aw-pipeline">
          {stages.map((stage, index) => (
            <React.Fragment key={stage.id}>
              <div
                className={`aw-stage theme-${stage.theme} ${selected.includes(stage.id) ? 'is-selected' : ''}`}
                role="button"
                tabIndex="0"
                onClick={() => activateNode(stage.id)}
                onKeyDown={(event) => handleKeyDown(event, stage.id)}
              >
                <div className="stage-top">
                  <span className="stage-title">{stage.title}</span>
                  <span className={`stage-tag tag-${stage.theme}`}>{stage.tag}</span>
                </div>
                <div className="stage-body">
                  <div className={`item-chip chip-${stage.theme}`}>
                    <span>{stage.endpoint}</span><small className={stage.endpointClass}>{stage.endpointBadge}</small>
                  </div>
                  <div className="item-chip">
                    <span>{stage.second}</span><small className="badge-muted">{stage.secondBadge}</small>
                  </div>
                </div>
                <div className="stage-footer"><span>{stage.footer}</span><span className={`footer-pill pill-${stage.theme}`}>{stage.step}</span></div>
              </div>
              {index < stages.length - 1 && <div className={`stage-arrow ${activeNode >= stage.id + 1 && activeNode <= 4 ? 'lit' : ''}`}>→</div>}
            </React.Fragment>
          ))}
        </div>

        <div className="fanout-divider">
          <div className="divider-center"><span className="fanout-label">API Gateway downstream routing ↓</span></div>
          <div className="gateway-anchor"><span className="anchor-badge" role="button" tabIndex="0" onClick={() => activateNode(5)} onKeyDown={(event) => handleKeyDown(event, 5)}>API Gateway Router</span></div>
        </div>

        <svg className="routing-svg" viewBox="0 0 900 48" preserveAspectRatio="none" aria-hidden="true">
          <path className="route-line line-rose" d="M 760 0 C 760 28, 150 18, 150 44" />
          <path className="route-line line-cyan" d="M 760 0 C 760 28, 450 18, 450 44" />
          <path className="route-line line-violet" d="M 760 0 C 760 28, 750 18, 750 44" />
          <polygon points="150,48 144,38 156,38" fill="#fb7185" /><polygon points="450,48 444,38 456,38" fill="#38bdf8" /><polygon points="750,48 744,38 756,38" fill="#c084fc" />
        </svg>

        <div className="aw-targets">
          {targets.map((target) => (
            <div key={target.id} className={`target-box ${target.className} ${selected.includes(target.id) ? 'is-selected' : ''}`} role="button" tabIndex="0" onClick={() => activateNode(target.id)} onKeyDown={(event) => handleKeyDown(event, target.id)}>
              <span className="target-name">{target.name}</span><span className={`target-pill ${target.pillClass}`}>{target.pill}</span>
            </div>
          ))}
        </div>

        <div className="inspector-bar" aria-live="polite">
          <span className="inspector-dot" style={{ background: detail.color, boxShadow: `0 0 10px ${detail.color}` }} />
          <p><strong>{detail.title}</strong> {detail.text} {detail.code && <code>{detail.code}</code>} {detail.suffix}</p>
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
