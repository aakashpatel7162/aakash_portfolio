import React, { useCallback, useEffect, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const nodeDemoCss = `
  .nx-demo {
    position: relative;
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #16241c 0%, #0b0f1a 65%);
    border: 1px solid rgba(104, 160, 99, 0.22);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .nx-mix {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 16px;
    border-radius: 14px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.015));
    border: 1px solid rgba(255, 255, 255, 0.09);
  }
  .nx-stack {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .nx-chip {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 5px 11px 5px 6px;
    border-radius: 10px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 11.5px;
    font-weight: 600;
    color: #c8d3e8;
  }
  .nx-badge {
    padding: 3px 7px;
    border-radius: 6px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.3px;
  }
  .nx-badge.v8 { background: #4b7bd6; color: #fff; }
  .nx-badge.uv { background: #c9a227; color: #1a1400; }
  .nx-badge.npm { background: #cb3837; color: #fff; }

  .nx-arrow {
    color: #4d5e80;
    animation: nxDrop 1.8s ease-in-out infinite;
  }
  @keyframes nxDrop {
    0%, 100% { transform: translateY(-3px); opacity: 0.35; }
    50% { transform: translateY(3px); opacity: 1; }
  }
  .nx-node-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 12px;
    background: rgba(104, 160, 99, 0.1);
    border: 1px solid rgba(104, 160, 99, 0.4);
    box-shadow: 0 0 24px rgba(104, 160, 99, 0.16);
    font-size: 13.5px;
    font-weight: 700;
    color: #dcf5d8;
  }
  .nx-node-pill svg {
    animation: nxSpin 14s linear infinite;
  }
  @keyframes nxSpin {
    to { transform: rotate(360deg); }
  }

  .nx-nav {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: center;
    margin: 14px 0 10px;
  }
  .nx-nav button {
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    color: #a9b7d2;
    cursor: pointer;
    padding: 7px 13px;
    border-radius: 9px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: 0.15s ease;
  }
  .nx-nav button:hover {
    color: #fff;
    border-color: rgba(104, 160, 99, 0.5);
  }
  .nx-nav button.active {
    color: #68a063;
    background: rgba(104, 160, 99, 0.14);
    border-color: rgba(104, 160, 99, 0.6);
  }

  .nx-bottom-grid {
    display: grid;
    grid-template-columns: 1fr 195px;
    gap: 12px;
    align-items: stretch;
  }
  .nx-view {
    padding: 16px;
    border-radius: 14px;
    min-height: 165px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
  }
  .nx-view h5 {
    margin: 0 0 8px;
    font-size: 15px;
    color: #f1f5f9;
  }
  .nx-view p {
    margin: 0 0 12px;
    color: #9fb0cc;
    font-size: 12.5px;
    line-height: 1.55;
  }
  .nx-view ul {
    margin: 0;
    padding-left: 16px;
    color: #9fb0cc;
    font-size: 12.5px;
    line-height: 1.75;
  }
  .nx-view b { color: #dce6f7; }
  .nx-tiles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .nx-tile {
    padding: 10px 8px;
    border-radius: 10px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.07);
    text-align: center;
  }
  .nx-tile b { display: block; font-size: 12px; margin-bottom: 2px; }
  .nx-tile i { font-style: normal; font-size: 10.5px; color: #7d8dab; }

  .nx-meter {
    padding: 12px;
    border-radius: 14px;
    background: rgba(14, 20, 34, 0.96);
    border: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 11px;
    color: #93a3c0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .nx-meter-top {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #7d8dab;
  }
  .nx-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #3ddc97;
    box-shadow: 0 0 8px #3ddc97;
    animation: nxPulse 1.6s ease-in-out infinite;
  }
  @keyframes nxPulse { 50% { opacity: 0.35; } }
  .nx-big {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin: 6px 0 8px;
  }
  .nx-big span {
    font-size: 22px;
    font-weight: 800;
    line-height: 1;
    color: #3ddc97;
    font-variant-numeric: tabular-nums;
  }
  .nx-big.amber span { color: #ffb84d; }
  .nx-big.red span { color: #ff6b6b; }
  .nx-big small { font-size: 10.5px; color: #7d8dab; }

  .nx-bar-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 5px;
  }
  .nx-bar-row .lbl { width: 38px; font-size: 10px; color: #7d8dab; }
  .nx-bar {
    flex: 1;
    height: 5px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }
  .nx-bar i {
    display: block;
    height: 100%;
    border-radius: 3px;
    transition: width 0.25s ease;
  }
  .nx-bar-server { background: #4d7cff; }
  .nx-bar-net { background: #68a063; }
  .nx-bar-row .val {
    width: 40px;
    text-align: right;
    font-size: 10px;
    color: #b6c4dc;
    font-variant-numeric: tabular-nums;
  }
  .nx-spark { width: 100%; height: 28px; margin-top: 6px; display: block; }
  .nx-spark polyline {
    fill: none;
    stroke: #68a063;
    stroke-width: 1.8;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .nx-foot {
    margin-top: 4px;
    font-size: 10px;
    color: #6c7c99;
    display: flex;
    justify-content: space-between;
  }
  @media (max-width: 600px) {
    .nx-bottom-grid {
      grid-template-columns: 1fr;
    }
  }

  .layout[data-theme="light"] .nx-demo {
    background: radial-gradient(600px 320px at 50% -10%, #f0fdf4 0%, #f8fafc 65%);
    border-color: #cbd5e1;
    color: #0f172a;
  }
  .layout[data-theme="light"] .nx-mix,
  .layout[data-theme="light"] .nx-view,
  .layout[data-theme="light"] .nx-meter {
    background: #ffffff;
    border-color: #e2e8f0;
  }
  .layout[data-theme="light"] .nx-chip,
  .layout[data-theme="light"] .nx-nav button,
  .layout[data-theme="light"] .nx-tile {
    background: #f1f5f9;
    border-color: #cbd5e1;
    color: #334155;
  }
  .layout[data-theme="light"] .nx-node-pill {
    background: #ecfdf5;
    border-color: #68a063;
    color: #166534;
  }
  .layout[data-theme="light"] .nx-nav button:hover {
    color: #0f172a;
    border-color: #68a063;
  }
  .layout[data-theme="light"] .nx-nav button.active {
    color: #166534;
    background: #dcfce7;
    border-color: #68a063;
  }
  .layout[data-theme="light"] .nx-view h5,
  .layout[data-theme="light"] .nx-view b {
    color: #0f172a;
  }
  .layout[data-theme="light"] .nx-view p,
  .layout[data-theme="light"] .nx-view ul,
  .layout[data-theme="light"] .nx-meter,
  .layout[data-theme="light"] .nx-tile i,
  .layout[data-theme="light"] .nx-foot {
    color: #475569;
  }
  .layout[data-theme="light"] .nx-meter-top,
  .layout[data-theme="light"] .nx-big small,
  .layout[data-theme="light"] .nx-bar-row .lbl {
    color: #64748b;
  }
  .layout[data-theme="light"] .nx-bar {
    background: #e2e8f0;
  }
  .layout[data-theme="light"] .nx-bar-row .val {
    color: #334155;
  }
`;

const ROUTES = ['/', '/docs', '/pricing', '/settings'];

export default function NodeExpressScreen() {
  const [route, setRoute] = useState('/');
  const [metrics, setMetrics] = useState({ total: null, server: 0, net: 0 });
  const [timings, setTimings] = useState([]);

  const simulateNodeHandler = useCallback((nextRoute) => {
    const t0 = performance.now();
    // Simulate server handler execution + async JSON serialization
    const serverStart = performance.now();
    setRoute(nextRoute);
    const serverMs = Math.max(0.4, performance.now() - serverStart + 0.8);

    requestAnimationFrame(() => {
      const total = performance.now() - t0 + 1.4;
      const netMs = Math.max(0.3, total - serverMs);
      setMetrics({
        total,
        server: serverMs,
        net: netMs,
      });
      setTimings((prev) => [...prev.slice(-13), total]);
    });
  }, []);

  useEffect(() => {
    simulateNodeHandler('/');
  }, [simulateNodeHandler]);

  const scale = 50;
  const serverWidth = Math.min(100, (metrics.server / scale) * 100);
  const netWidth = Math.min(100, (metrics.net / scale) * 100);
  const statusClass =
    metrics.total === null
      ? ''
      : metrics.total >= 60
      ? 'red'
      : metrics.total >= 30
      ? 'amber'
      : '';

  const sparkPoints = (() => {
    if (timings.length < 2) return '';
    const w = 180;
    const h = 28;
    const pad = 3;
    const max = Math.max(...timings) * 1.15 || 1;
    const step = w / (timings.length - 1);
    return timings
      .map((val, i) => {
        const x = i * step;
        const y = h - pad - (val / max) * (h - pad * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  })();

  return (
    <SkillScreenTemplate
      title="Node.js & Express.js"
      category="Backend Services"
      tagline="Unifies Chrome's V8 engine, the libuv non-blocking event loop, and the npm ecosystem to power high-concurrency APIs and server-rendered routes with sub-200ms response times."
      highlights={[
        "Non-blocking event-driven I/O handles thousands of concurrent requests on a single thread",
        "Express middleware pipelines cleanly separate auth, validation, rate limiting, and routing",
        "High-resolution server timing (process.hrtime) tracks exact handler latency"
      ]}
      codeSnippet={`const server = http.createServer((req, res) => {\n  const t0 = process.hrtime.bigint();\n  const html = views[route]();\n  const serverMs = Number(process.hrtime.bigint() - t0) / 1e6;\n\n  res.writeHead(200, { 'X-Server-Ms': serverMs.toFixed(3) });\n  res.end(JSON.stringify({ route, html, serverMs }));\n});`}
    >
      <div className="nx-demo">
        <style>{nodeDemoCss}</style>

        <div className="nx-mix">
          <div className="nx-stack">
            <div className="nx-chip"><span className="nx-badge v8">V8</span>engine</div>
            <div className="nx-chip"><span className="nx-badge uv">libuv</span>event loop</div>
            <div className="nx-chip"><span className="nx-badge npm">npm</span>modules</div>
          </div>

          <div className="nx-arrow" aria-hidden="true">
            <svg width="18" height="22" viewBox="0 0 22 26" fill="none">
              <path
                d="M11 1v20M3 14l8 8 8-8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="nx-node-pill">
            <svg width="22" height="22" viewBox="0 0 24 28" aria-hidden="true">
              <path
                d="M12 1 L22 6.8 V19.2 L12 25 L2 19.2 V6.8 Z"
                fill="none"
                stroke="#68a063"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            <span>Node</span>
          </div>
        </div>

        <div className="nx-nav" role="tablist" aria-label="Node.js demo routes">
          {ROUTES.map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={route === p}
              className={route === p ? 'active' : ''}
              onClick={() => simulateNodeHandler(p)}
            >
              {p === '/' ? 'Home' : p.slice(1).charAt(0).toUpperCase() + p.slice(2)}
            </button>
          ))}
        </div>

        <div className="nx-bottom-grid">
          <div className="nx-view">
            {route === '/' && (
              <>
                <h5>Home</h5>
                <p>
                  One runtime, three layers. Click any route and watch the meter
                  measure server execution plus round-trip frame paint.
                </p>
                <div className="nx-tiles">
                  <div className="nx-tile"><b>V8</b><i>engine</i></div>
                  <div className="nx-tile"><b>libuv</b><i>event loop</i></div>
                  <div className="nx-tile"><b>npm</b><i>modules</i></div>
                </div>
              </>
            )}

            {route === '/docs' && (
              <>
                <h5>Docs</h5>
                <ul>
                  <li><b>http.createServer()</b> — one function, every route.</li>
                  <li><b>res.end()</b> — flush the JSON fragment, measure, done.</li>
                  <li><b>X-Server-Ms</b> — process reports its own slice.</li>
                </ul>
              </>
            )}

            {route === '/pricing' && (
              <>
                <h5>Pricing</h5>
                <div className="nx-tiles">
                  <div className="nx-tile"><b>Hobby</b><i>$0 / mo</i></div>
                  <div className="nx-tile"><b>Pro</b><i>$12 / mo</i></div>
                  <div className="nx-tile"><b>Cluster</b><i>$99 / mo</i></div>
                </div>
              </>
            )}

            {route === '/settings' && (
              <>
                <h5>Settings</h5>
                <ul>
                  <li>Runtime — Node 20</li>
                  <li>Renderer — server-built HTML</li>
                  <li>Transport — fetch()</li>
                </ul>
              </>
            )}
          </div>

          <div className="nx-meter">
            <div>
              <div className="nx-meter-top">
                <span className="nx-dot" />
                <span>Route speed</span>
              </div>

              <div className={`nx-big ${statusClass}`}>
                <span>{metrics.total !== null ? metrics.total.toFixed(1) : '—'}</span>
                <small>ms</small>
              </div>

              <div className="nx-bar-row">
                <span className="lbl">Server</span>
                <div className="nx-bar">
                  <i className="nx-bar-server" style={{ width: `${serverWidth}%` }} />
                </div>
                <span className="val">{metrics.server.toFixed(1)}ms</span>
              </div>

              <div className="nx-bar-row">
                <span className="lbl">Net</span>
                <div className="nx-bar">
                  <i className="nx-bar-net" style={{ width: `${netWidth}%` }} />
                </div>
                <span className="val">{metrics.net.toFixed(1)}ms</span>
              </div>
            </div>

            <div>
              <svg className="nx-spark" viewBox="0 0 180 28" preserveAspectRatio="none">
                <polyline points={sparkPoints} />
              </svg>
              <div className="nx-foot">
                <span>click a route</span>
                <span>{route}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
