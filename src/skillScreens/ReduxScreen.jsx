import React, { useEffect, useRef, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const reduxShowcaseCss = `
  .rx-redux-showcase {
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #24143d 0%, #0b0f1a 65%);
    border: 1px solid rgba(118, 74, 188, 0.35);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .rdx-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
  .rdx-logo {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #764abc;
    color: #ffffff;
    font-size: 11px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .rdx-heading h5 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
  }
  .rdx-heading h5 span {
    color: #c084fc;
  }
  .rdx-heading p {
    margin: 2px 0 0;
    font-size: 11.5px;
    color: #94a3b8;
  }

  .rdx-flow {
    display: grid;
    grid-template-columns: 1fr auto 1.05fr auto 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .rdx-arrow {
    display: grid;
    place-items: center;
    color: #c084fc;
    font-size: 16px;
    font-weight: 700;
    opacity: 0.75;
  }
  .rdx-panel,
  .rdx-store {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border-radius: 12px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
    min-width: 0;
  }
  .rdx-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #94a3b8;
    margin-bottom: 8px;
  }
  .rdx-actions {
    display: flex;
    flex-direction: column;
    gap: 7px;
    flex: 1;
    justify-content: center;
  }
  .rdx-btn {
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid rgba(192, 132, 252, 0.35);
    background: rgba(118, 74, 188, 0.16);
    color: #e9d5ff;
    font-size: 11.5px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.15s ease, background 0.15s ease;
  }
  .rdx-btn:hover {
    background: rgba(118, 74, 188, 0.28);
    transform: translateY(-1px);
  }
  .rdx-btn.is-reset {
    border-color: rgba(148, 163, 184, 0.3);
    background: #131a2b;
    color: #cbd5e1;
  }

  .rdx-store {
    border-color: rgba(192, 132, 252, 0.28);
    transition: box-shadow 0.25s ease, border-color 0.25s ease;
  }
  .rdx-store.is-running {
    border-color: #c084fc;
    box-shadow: 0 0 22px rgba(192, 132, 252, 0.22);
  }
  .rdx-step {
    padding: 7px 8px;
    margin-bottom: 6px;
    border-radius: 8px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  .rdx-step strong {
    display: block;
    font-size: 10.5px;
    color: #c084fc;
    margin-bottom: 2px;
  }
  .rdx-step code {
    display: block;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 10.5px;
    color: #e2e8f0;
    word-break: break-all;
  }
  .rdx-value-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 9px 10px;
    border-radius: 9px;
    background: #131a2b;
    border: 1px solid rgba(192, 132, 252, 0.25);
    margin-bottom: 8px;
  }
  .rdx-value-box span {
    font-size: 11px;
    color: #94a3b8;
  }
  .rdx-value-box strong {
    font-size: 20px;
    color: #3ddc97;
    font-variant-numeric: tabular-nums;
  }
  .rdx-json {
    margin: 0;
    padding: 8px;
    border-radius: 8px;
    background: #080d18;
    border: 1px solid #1e293b;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 10.5px;
    color: #a5f3fc;
    line-height: 1.45;
  }
  .rdx-history {
    margin-top: 8px;
    font-size: 10px;
    color: #94a3b8;
  }

  .rdx-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 12px;
  }
  .rdx-feature-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .rdx-feature-card span {
    font-size: 14px;
    color: #c084fc;
  }
  .rdx-feature-card strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .rdx-feature-card small {
    display: block;
    font-size: 10px;
    color: #94a3b8;
  }

  @media (max-width: 780px) {
    .rdx-flow {
      grid-template-columns: 1fr;
    }
    .rdx-arrow {
      transform: rotate(90deg);
    }
    .rdx-features {
      grid-template-columns: 1fr;
    }
  }
`;

export default function ReduxScreen() {
  const [value, setValue] = useState(0);
  const [lastAction, setLastAction] = useState('counter/init');
  const [active, setActive] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const dispatch = (actionType) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActive(true);
    setLastAction(actionType);

    if (actionType === 'counter/increment') {
      setValue((prev) => prev + 1);
    } else if (actionType === 'counter/decrement') {
      setValue((prev) => prev - 1);
    } else if (actionType === 'counter/reset') {
      setValue(0);
    }

    timerRef.current = setTimeout(() => setActive(false), 700);
  };

  return (
    <SkillScreenTemplate
      title="Redux"
      category="State Management"
      tagline="Centralizes application state in a single predictable store. Components dispatch typed actions, reducers compute pure immutable updates, and every subscribed view stays synchronized."
      highlights={[
        "Single source of truth prevents prop-drilling across deeply nested component trees",
        "Redux Toolkit createSlice & Immer make state updates concise and immutable",
        "Deterministic action logs enable time-travel debugging and predictable state"
      ]}
      codeSnippet={`const counterSlice = createSlice({\n  name: "counter",\n  initialState: { value: 0 },\n  reducers: {\n    increment: (state) => { state.value += 1; },\n    decrement: (state) => { state.value -= 1; },\n    reset: (state) => { state.value = 0; }\n  }\n});\n\nexport const store = configureStore({\n  reducer: { counter: counterSlice.reducer }\n});`}
    >
      <div className="rx-redux-showcase">
        <style>{reduxShowcaseCss}</style>

        <div className="rdx-heading">
          <span className="rdx-logo">RTK</span>
          <div>
            <h5>What is <span>Redux?</span></h5>
            <p>Predictable unidirectional data flow: Dispatch → Reducer → Store.</p>
          </div>
        </div>

        <div className="rdx-flow">
          {/* UI DISPATCH */}
          <div className="rdx-panel">
            <div className="rdx-label">1. UI DISPATCH</div>
            <div className="rdx-actions">
              <button
                type="button"
                className="rdx-btn"
                onClick={() => dispatch('counter/increment')}
              >
                + Increment
              </button>
              <button
                type="button"
                className="rdx-btn"
                onClick={() => dispatch('counter/decrement')}
              >
                − Decrement
              </button>
              <button
                type="button"
                className="rdx-btn is-reset"
                onClick={() => dispatch('counter/reset')}
              >
                ↺ Reset
              </button>
            </div>
          </div>

          <div className="rdx-arrow" aria-hidden="true">➜</div>

          {/* REDUCER & STORE */}
          <div className={`rdx-store ${active ? 'is-running' : ''}`}>
            <div className="rdx-label">2. SLICE REDUCER</div>
            <div className="rdx-step">
              <strong>Dispatched Action</strong>
              <code>{`{ type: "${lastAction}" }`}</code>
            </div>
            <div className="rdx-step">
              <strong>counterSlice.reducer</strong>
              <code>
                {lastAction === 'counter/increment'
                  ? 'state.value += 1'
                  : lastAction === 'counter/decrement'
                  ? 'state.value -= 1'
                  : 'state.value = 0'}
              </code>
            </div>
          </div>

          <div className="rdx-arrow" aria-hidden="true">➜</div>

          {/* SYNCED VIEW */}
          <div className="rdx-panel">
            <div className="rdx-label">3. SYNCED STORE</div>
            <div className="rdx-value-box">
              <span>state.counter.value</span>
              <strong>{value}</strong>
            </div>
            <pre className="rdx-json">
              {`{\n  counter: {\n    value: ${value}\n  }\n}`}
            </pre>
            <div className="rdx-history">Last: {lastAction}</div>
          </div>
        </div>

        <div className="rdx-features">
          <div className="rdx-feature-card">
            <span>◈</span>
            <div>
              <strong>Single Store</strong>
              <small>Global source of truth</small>
            </div>
          </div>
          <div className="rdx-feature-card">
            <span>⟳</span>
            <div>
              <strong>Pure Reducers</strong>
              <small>Predictable state updates</small>
            </div>
          </div>
          <div className="rdx-feature-card">
            <span>⏱</span>
            <div>
              <strong>DevTools Ready</strong>
              <small>Trace every action</small>
            </div>
          </div>
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
