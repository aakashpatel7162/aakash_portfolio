import React, { useEffect, useRef, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const jsShowcaseCss = `
  .js-showcase {
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #26200b 0%, #0b0f1a 65%);
    border: 1px solid rgba(247, 223, 30, 0.22);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .js-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
  .js-logo {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #f7df1e;
    color: #111827;
    font-size: 13px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .js-heading h5 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
  }
  .js-heading h5 span {
    color: #f7df1e;
  }
  .js-heading p {
    margin: 2px 0 0;
    font-size: 11.5px;
    color: #94a3b8;
  }

  .js-flow {
    display: grid;
    grid-template-columns: 1fr auto 1.05fr auto 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .js-arrow {
    display: grid;
    place-items: center;
    color: #f7df1e;
    font-size: 16px;
    font-weight: 700;
    opacity: 0.75;
  }
  .js-panel,
  .js-engine {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border-radius: 12px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
    min-width: 0;
  }
  .js-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #94a3b8;
    margin-bottom: 8px;
  }
  .js-window {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .js-window-dots {
    display: flex;
    gap: 4px;
    margin-bottom: 2px;
  }
  .js-window-dots i {
    display: block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #334155;
  }
  .js-click-btn,
  .js-add-btn {
    width: 100%;
    padding: 7px 10px;
    border-radius: 8px;
    border: 1px solid rgba(247, 223, 30, 0.35);
    background: rgba(247, 223, 30, 0.14);
    color: #fef08a;
    font-size: 11.5px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.15s ease, background 0.15s ease;
  }
  .js-click-btn:hover,
  .js-add-btn:hover {
    background: rgba(247, 223, 30, 0.24);
    transform: translateY(-1px);
  }
  .js-add-btn {
    border-color: rgba(56, 189, 248, 0.35);
    background: rgba(56, 189, 248, 0.12);
    color: #bae6fd;
  }
  .js-add-btn:hover {
    background: rgba(56, 189, 248, 0.22);
  }
  .js-window input {
    width: 100%;
    padding: 7px 9px;
    border-radius: 8px;
    border: 1px solid #334155;
    background: #131a2b;
    color: #f1f5f9;
    font-size: 11.5px;
    outline: none;
  }
  .js-window input:focus {
    border-color: #f7df1e;
  }

  .js-engine {
    border-color: rgba(247, 223, 30, 0.22);
    transition: box-shadow 0.25s ease, border-color 0.25s ease;
  }
  .js-engine.running {
    border-color: #f7df1e;
    box-shadow: 0 0 22px rgba(247, 223, 30, 0.18);
  }
  .js-engine-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
  }
  .js-engine-logo {
    padding: 2px 6px;
    border-radius: 5px;
    background: #f7df1e;
    color: #111;
    font-size: 9px;
    font-weight: 900;
  }
  .js-engine-title {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #cbd5e1;
  }
  .js-engine-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    margin-bottom: 5px;
    border-radius: 8px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: border-color 0.2s ease, background 0.2s ease;
  }
  .js-engine-item.engine-active {
    border-color: rgba(247, 223, 30, 0.65);
    background: rgba(247, 223, 30, 0.1);
  }
  .js-engine-item span {
    font-size: 13px;
  }
  .js-engine-item strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .js-engine-item small {
    display: block;
    font-size: 9.5px;
    color: #94a3b8;
  }
  .js-status {
    margin: auto 0 0;
    padding-top: 4px;
    font-size: 10.5px;
    font-weight: 600;
    color: #f7df1e;
    text-align: center;
  }

  .js-result-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 7px 9px;
    border-radius: 8px;
    background: #131a2b;
  }
  .js-counter strong {
    display: block;
    font-size: 18px;
    line-height: 1;
    color: #3ddc97;
  }
  .js-counter small {
    font-size: 9.5px;
    color: #94a3b8;
  }
  .js-success {
    font-size: 10px;
    font-weight: 700;
    color: #34d399;
  }
  .js-list {
    flex: 1;
    max-height: 92px;
    overflow-y: auto;
    padding: 6px 8px;
    border-radius: 8px;
    background: #131a2b;
    font-size: 11px;
  }
  .js-empty {
    margin: 0;
    color: #64748b;
    font-size: 10.5px;
  }
  .js-list-item {
    display: flex;
    align-items: center;
    gap: 5px;
    color: #e2e8f0;
    padding: 2px 0;
  }
  .js-list-item span {
    color: #34d399;
    font-weight: 700;
  }

  .js-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 12px;
  }
  .js-feature-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .js-feature-card span {
    font-size: 14px;
    color: #f7df1e;
  }
  .js-feature-card strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .js-feature-card p {
    margin: 1px 0 0;
    font-size: 10px;
    color: #94a3b8;
  }

  @media (max-width: 780px) {
    .js-flow {
      grid-template-columns: 1fr;
    }
    .js-arrow {
      transform: rotate(90deg);
    }
    .js-features {
      grid-template-columns: 1fr;
    }
  }
`;

export default function JavaScriptScreen() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(false);
  const [message, setMessage] = useState('Waiting for interaction');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const runJavaScript = (callback, text) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActive(true);
    setMessage(text);

    callback();

    timerRef.current = setTimeout(() => {
      setActive(false);
      setMessage('Ready for next interaction');
    }, 900);
  };

  const handleClick = () => {
    runJavaScript(() => {
      setCount((prev) => prev + 1);
    }, 'Processing click event...');
  };

  const handleAdd = () => {
    if (!input.trim()) return;
    const nextItem = input.trim();
    runJavaScript(() => {
      setItems((prev) => [...prev, nextItem]);
      setInput('');
    }, 'Processing input data...');
  };

  return (
    <SkillScreenTemplate
      title="JavaScript (ES6+)"
      category="Frontend & Runtime Logic"
      tagline="Brings static web pages to life by listening to user events, executing logic through the Call Stack and Event Loop, and updating the UI in real time without page reloads."
      highlights={[
        "Event-driven execution responds immediately to clicks, inputs, and API responses",
        "Non-blocking Event Loop & Task Queue keep animations and UI interactions smooth",
        "ES6+ async/await, closures, and immutable array/object transforms power modern apps"
      ]}
      codeSnippet={`const handleAction = async (input) => {\n  const normalized = input.trim();\n  if (!normalized) return;\n\n  const result = await processData(normalized);\n  setItems((prev) => [...prev, result]);\n};`}
    >
      <div className="js-showcase">
        <style>{jsShowcaseCss}</style>

        <div className="js-heading">
          <span className="js-logo">JS</span>
          <div>
            <h5>What is <span>JavaScript?</span></h5>
            <p>JavaScript brings your web pages to life.</p>
          </div>
        </div>

        <div className="js-flow">
          {/* USER ACTION */}
          <div className="js-panel">
            <div className="js-label">USER ACTION</div>
            <div className="js-window">
              <div className="js-window-dots"><i /><i /><i /></div>
              <button type="button" className="js-click-btn" onClick={handleClick}>
                Click Me ⚡
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                placeholder="Enter something..."
                aria-label="Enter item to add"
              />
              <button type="button" className="js-add-btn" onClick={handleAdd}>
                + Add to list
              </button>
            </div>
          </div>

          <div className="js-arrow" aria-hidden="true">➜</div>

          {/* JAVASCRIPT ENGINE */}
          <div className={`js-engine ${active ? 'running' : ''}`}>
            <div className="js-engine-head">
              <span className="js-engine-logo">JS</span>
              <span className="js-engine-title">JAVASCRIPT LOGIC</span>
            </div>

            {[
              ['⚡', 'Call Stack', 'Execute Code'],
              ['🔄', 'Event Loop', 'Handle Async Tasks'],
              ['☷', 'Task Queue', 'Run Callbacks'],
            ].map(([icon, title, subtitle], index) => (
              <div
                key={title}
                className={`js-engine-item ${
                  active ? `engine-active engine-${index}` : ''
                }`}
              >
                <span>{icon}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{subtitle}</small>
                </div>
              </div>
            ))}

            <p className="js-status">{message}</p>
          </div>

          <div className="js-arrow" aria-hidden="true">➜</div>

          {/* DYNAMIC UI */}
          <div className="js-panel">
            <div className="js-label">DYNAMIC UI UPDATE</div>
            <div className="js-window js-result">
              <div className="js-window-dots"><i /><i /><i /></div>

              <div className="js-result-top">
                <div className="js-counter">
                  <strong key={count}>{count}</strong>
                  <small>Click Count</small>
                </div>
                <div className="js-success">✓ Live</div>
              </div>

              <div className="js-list">
                {items.length === 0 && (
                  <p className="js-empty">Added items appear here...</p>
                )}
                {items.map((item, index) => (
                  <div className="js-list-item" key={`${item}-${index}`}>
                    <span>✓</span> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="js-features">
          <div className="js-feature-card">
            <span>⚡</span>
            <div>
              <strong>Responds to events</strong>
              <p>Clicks, inputs &amp; more</p>
            </div>
          </div>
          <div className="js-feature-card">
            <span>◉</span>
            <div>
              <strong>Processes data</strong>
              <p>Fetch &amp; transform</p>
            </div>
          </div>
          <div className="js-feature-card">
            <span>▣</span>
            <div>
              <strong>Updates the page</strong>
              <p>In real-time</p>
            </div>
          </div>
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
