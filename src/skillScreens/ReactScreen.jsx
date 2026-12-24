import React, { useCallback, useEffect, useRef, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const demoCss = `
  .rx-demo {
    position: relative;
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #1a2440 0%, #0b0f1a 65%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .rx-mix {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 16px;
    border-radius: 14px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.015));
    border: 1px solid rgba(255, 255, 255, 0.09);
  }
  .rx-stack {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .rx-chip {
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
  .rx-badge {
    padding: 3px 6px;
    border-radius: 6px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.3px;
  }
  .rx-badge.html { background: #e34f26; color: #fff; }
  .rx-badge.css { background: #2965f1; color: #fff; }
  .rx-badge.js { background: #f7df1e; color: #111; }

  .rx-arrow {
    color: #4d5e80;
    animation: rxDrop 1.8s ease-in-out infinite;
  }
  @keyframes rxDrop {
    0%, 100% { transform: translateY(-3px); opacity: 0.35; }
    50% { transform: translateY(3px); opacity: 1; }
  }
  .rx-react-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 12px;
    background: rgba(97, 218, 251, 0.08);
    border: 1px solid rgba(97, 218, 251, 0.35);
    box-shadow: 0 0 24px rgba(97, 218, 251, 0.14);
    font-size: 13.5px;
    font-weight: 700;
    color: #dff6ff;
  }
  .rx-react-pill svg {
    animation: rxSpin 14s linear infinite;
  }
  @keyframes rxSpin {
    to { transform: rotate(360deg); }
  }

  .rx-nav {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: center;
    margin: 14px 0 10px;
  }
  .rx-nav button {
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
  .rx-nav button:hover {
    color: #fff;
    border-color: rgba(97, 218, 251, 0.45);
  }
  .rx-nav button.active {
    color: #61dafb;
    background: rgba(97, 218, 251, 0.12);
    border-color: rgba(97, 218, 251, 0.55);
  }

  .rx-bottom-grid {
    display: grid;
    grid-template-columns: 1fr 195px;
    gap: 12px;
    align-items: stretch;
  }
  .rx-view {
    padding: 16px;
    border-radius: 14px;
    min-height: 165px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
  }
  .rx-view h5 {
    margin: 0 0 8px;
    font-size: 15px;
    color: #f1f5f9;
  }
  .rx-view p {
    margin: 0 0 12px;
    color: #9fb0cc;
    font-size: 12.5px;
    line-height: 1.55;
  }
  .rx-view ul {
    margin: 0;
    padding-left: 16px;
    color: #9fb0cc;
    font-size: 12.5px;
    line-height: 1.75;
  }
  .rx-view b { color: #dce6f7; }
  .rx-tiles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .rx-tile {
    padding: 10px 8px;
    border-radius: 10px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.07);
    text-align: center;
  }
  .rx-tile b { display: block; font-size: 12px; margin-bottom: 2px; }
  .rx-tile i { font-style: normal; font-size: 10.5px; color: #7d8dab; }

  .rx-meter {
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
  .rx-meter-top {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #7d8dab;
  }
  .rx-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #3ddc97;
    box-shadow: 0 0 8px #3ddc97;
    animation: rxPulse 1.6s ease-in-out infinite;
  }
  @keyframes rxPulse { 50% { opacity: 0.35; } }
  .rx-big {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin: 6px 0 8px;
  }
  .rx-big span {
    font-size: 22px;
    font-weight: 800;
    line-height: 1;
    color: #3ddc97;
    font-variant-numeric: tabular-nums;
  }
  .rx-big.amber span { color: #ffb84d; }
  .rx-big.red span { color: #ff6b6b; }
  .rx-big small { font-size: 10.5px; color: #7d8dab; }

  .rx-bar-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 5px;
  }
  .rx-bar-row .lbl { width: 34px; font-size: 10px; color: #7d8dab; }
  .rx-bar {
    flex: 1;
    height: 5px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }
  .rx-bar i {
    display: block;
    height: 100%;
    border-radius: 3px;
    transition: width 0.25s ease;
  }
  .rx-bar-dom { background: #4d7cff; }
  .rx-bar-frame { background: #61dafb; }
  .rx-bar-row .val {
    width: 40px;
    text-align: right;
    font-size: 10px;
    color: #b6c4dc;
    font-variant-numeric: tabular-nums;
  }
  .rx-spark { width: 100%; height: 28px; margin-top: 6px; display: block; }
  .rx-spark polyline {
    fill: none;
    stroke: #61dafb;
    stroke-width: 1.8;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .rx-foot {
    margin-top: 4px;
    font-size: 10px;
    color: #6c7c99;
    display: flex;
    justify-content: space-between;
  }
  @media (max-width: 600px) {
    .rx-bottom-grid {
      grid-template-columns: 1fr;
    }
  }
`;

const ROUTES = ['/', '/docs', '/pricing', '/settings'];

export default function ReactScreen() {
  const [route, setRoute] = useState('/');
  const [metrics, setMetrics] = useState({ total: null, dom: 0, frame: 0 });
  const [timings, setTimings] = useState([]);
  const startRef = useRef(null);

  const measureRoute = useCallback((nextRoute) => {
    const t0 = startRef.current ?? performance.now();
    startRef.current = null;
    setRoute(nextRoute);
    const domT = performance.now() - t0;

    requestAnimationFrame(() => {
      const frameT = performance.now() - t0;
      setMetrics({
        total: frameT,
        dom: domT,
        frame: Math.max(0, frameT - domT),
      });
      setTimings((prev) => [...prev.slice(-13), frameT]);
    });
  }, []);

  useEffect(() => {
    startRef.current = performance.now();
    measureRoute('/');
  }, [measureRoute]);

  const handleRouteClick = (path) => {
    startRef.current = performance.now();
    measureRoute(path);
  };

  const scale = 50;
  const domWidth = Math.min(100, (metrics.dom / scale) * 100);
  const frameWidth = Math.min(100, (metrics.frame / scale) * 100);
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
      title="React.js"
      category="Frontend Architecture"
      tagline="Unifies HTML markup, CSS styling, and JavaScript logic into declarative, reusable components. Powered by Virtual DOM diffing, React updates only the exact UI nodes that change—delivering instant, zero-reload page transitions and ultra-fast rendering."
      highlights={[
        "Virtual DOM reconciliation updates only changed elements for sub-frame renders",
        "Component-driven architecture keeps UI, state, and styles modular & maintainable",
        "Client-side state & routing eliminate full-page reloads for instant navigation"
      ]}
      codeSnippet={`function AppRouter() {\n  const [route, setRoute] = useState('/');\n  const Page = useMemo(() => ROUTES[route] ?? Home, [route]);\n\n  return (\n    <main className="app-shell">\n      <Navbar active={route} onNavigate={setRoute} />\n      <Page />\n    </main>\n  );\n}`}
    >
      <div className="rx-demo">
        <style>{demoCss}</style>

        <div className="rx-mix">
          <div className="rx-stack">
            <div className="rx-chip"><span className="rx-badge html">HTML</span>structure</div>
            <div className="rx-chip"><span className="rx-badge css">CSS</span>style</div>
            <div className="rx-chip"><span className="rx-badge js">JS</span>logic</div>
          </div>

          <div className="rx-arrow" aria-hidden="true">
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

          <div className="rx-react-pill">
            <svg width="22" height="22" viewBox="-11.5 -10.23174 23 20.46348" aria-hidden="true">
              <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
              <g stroke="#61dafb" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
            <span>React</span>
          </div>
        </div>

        <div className="rx-nav" role="tablist" aria-label="React demo routes">
          {ROUTES.map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={route === p}
              className={route === p ? 'active' : ''}
              onClick={() => handleRouteClick(p)}
            >
              {p === '/' ? 'Home' : p.slice(1).charAt(0).toUpperCase() + p.slice(2)}
            </button>
          ))}
        </div>

        <div className="rx-bottom-grid">
          <div className="rx-view">
            {route === '/' && (
              <>
                <h5>Home</h5>
                <p>
                  Three languages, one component tree. Click any route and watch
                  the Route Speed meter measure from click to painted frame.
                </p>
                <div className="rx-tiles">
                  <div className="rx-tile"><b>HTML</b><i>structure</i></div>
                  <div className="rx-tile"><b>CSS</b><i>style</i></div>
                  <div className="rx-tile"><b>JS</b><i>behaviour</i></div>
                </div>
              </>
            )}

            {route === '/docs' && (
              <>
                <h5>Docs</h5>
                <ul>
                  <li><b>go(path)</b> — swaps the view and measures the swap.</li>
                  <li><b>requestAnimationFrame</b> — closest JS hook to paint.</li>
                  <li><b>React State</b> — re-renders only changed nodes.</li>
                </ul>
              </>
            )}

            {route === '/pricing' && (
              <>
                <h5>Pricing</h5>
                <div className="rx-tiles">
                  <div className="rx-tile"><b>Free</b><i>0 ms / mo</i></div>
                  <div className="rx-tile"><b>Pro</b><i>16 ms / mo</i></div>
                  <div className="rx-tile"><b>Team</b><i>1 frame / mo</i></div>
                </div>
              </>
            )}

            {route === '/settings' && (
              <>
                <h5>Settings</h5>
                <ul>
                  <li>Theme — dark</li>
                  <li>Router — React state</li>
                  <li>Renderer — Virtual DOM</li>
                </ul>
              </>
            )}
          </div>

          <div className="rx-meter">
            <div>
              <div className="rx-meter-top">
                <span className="rx-dot" />
                <span>Route speed</span>
              </div>

              <div className={`rx-big ${statusClass}`}>
                <span>{metrics.total !== null ? metrics.total.toFixed(1) : '—'}</span>
                <small>ms</small>
              </div>

              <div className="rx-bar-row">
                <span className="lbl">DOM</span>
                <div className="rx-bar">
                  <i className="rx-bar-dom" style={{ width: `${domWidth}%` }} />
                </div>
                <span className="val">{metrics.dom.toFixed(1)}ms</span>
              </div>

              <div className="rx-bar-row">
                <span className="lbl">Frame</span>
                <div className="rx-bar">
                  <i className="rx-bar-frame" style={{ width: `${frameWidth}%` }} />
                </div>
                <span className="val">{metrics.frame.toFixed(1)}ms</span>
              </div>
            </div>

            <div>
              <svg className="rx-spark" viewBox="0 0 180 28" preserveAspectRatio="none">
                <polyline points={sparkPoints} />
              </svg>
              <div className="rx-foot">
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
