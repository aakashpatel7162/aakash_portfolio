import React, { useEffect, useRef, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const tsShowcaseCss = `
  .ts-showcase {
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #0d1f3c 0%, #0b0f1a 65%);
    border: 1px solid rgba(49, 120, 198, 0.3);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .ts-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
  .ts-logo {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #3178c6;
    color: #ffffff;
    font-size: 13px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .ts-heading h5 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
  }
  .ts-heading h5 span {
    color: #60a5fa;
  }
  .ts-heading p {
    margin: 2px 0 0;
    font-size: 11.5px;
    color: #94a3b8;
  }

  .ts-flow {
    display: grid;
    grid-template-columns: 1fr auto 1.05fr auto 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .ts-arrow {
    display: grid;
    place-items: center;
    color: #60a5fa;
    font-size: 16px;
    font-weight: 700;
    opacity: 0.75;
  }
  .ts-panel,
  .ts-checker {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border-radius: 12px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
    min-width: 0;
  }
  .ts-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #94a3b8;
    margin-bottom: 8px;
  }
  .ts-window {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .ts-dots {
    display: flex;
    gap: 4px;
  }
  .ts-dots i {
    display: block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #334155;
  }
  .ts-window small {
    font-size: 10.5px;
    color: #64748b;
  }
  .ts-window pre {
    margin: 0;
    padding: 9px;
    border-radius: 8px;
    background: #080d18;
    border: 1px solid #1e293b;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 11px;
    line-height: 1.5;
    color: #cbd5e1;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .ts-good {
    color: #34d399;
    font-weight: 600;
  }
  .ts-error {
    color: #f87171;
    text-decoration: wavy underline #ef4444;
    font-weight: 600;
  }
  .ts-controls {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    margin-top: auto;
  }
  .ts-controls button {
    padding: 6px 8px;
    border-radius: 7px;
    border: 1px solid #334155;
    background: #131a2b;
    color: #cbd5e1;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .ts-controls button.is-active-good {
    background: rgba(16, 185, 129, 0.16);
    border-color: #10b981;
    color: #34d399;
  }
  .ts-controls button.is-active-err {
    background: rgba(239, 68, 68, 0.16);
    border-color: #ef4444;
    color: #f87171;
  }

  .ts-checker {
    border-color: rgba(49, 120, 198, 0.3);
    transition: box-shadow 0.25s ease, border-color 0.25s ease;
  }
  .ts-checker.ts-running {
    border-color: #60a5fa;
    box-shadow: 0 0 22px rgba(96, 165, 250, 0.2);
  }
  .ts-checker-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
  }
  .ts-checker-logo {
    padding: 2px 6px;
    border-radius: 5px;
    background: #3178c6;
    color: #fff;
    font-size: 9px;
    font-weight: 900;
  }
  .ts-checker-title {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #cbd5e1;
  }
  .ts-check-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    margin-bottom: 6px;
    border-radius: 8px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  .ts-check-item span {
    font-size: 10px;
    font-weight: 800;
    color: #60a5fa;
  }
  .ts-check-item strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .ts-check-item small {
    display: block;
    font-size: 9.5px;
    color: #94a3b8;
  }
  .ts-verdict {
    margin-top: auto;
    padding: 7px 8px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 700;
    text-align: center;
  }
  .ts-verdict.success {
    background: rgba(16, 185, 129, 0.14);
    border: 1px solid rgba(16, 185, 129, 0.4);
    color: #34d399;
  }
  .ts-verdict.failure {
    background: rgba(239, 68, 68, 0.14);
    border: 1px solid rgba(239, 68, 68, 0.4);
    color: #f87171;
  }

  .ts-output p {
    margin: 0;
    font-size: 11px;
    color: #94a3b8;
  }
  .ts-result-success {
    font-size: 11.5px;
    font-weight: 700;
    color: #34d399;
  }
  .ts-result-error {
    font-size: 11.5px;
    font-weight: 700;
    color: #f87171;
  }

  .ts-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 12px;
  }
  .ts-feature-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .ts-feature-card span {
    font-size: 14px;
  }
  .ts-feature-card strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .ts-feature-card small {
    display: block;
    font-size: 10px;
    color: #94a3b8;
  }

  @media (max-width: 780px) {
    .ts-flow {
      grid-template-columns: 1fr;
    }
    .ts-arrow {
      transform: rotate(90deg);
    }
    .ts-features {
      grid-template-columns: 1fr;
    }
  }
`;

export default function TypeScriptScreen() {
  const [mode, setMode] = useState('error');
  const [active, setActive] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const isValid = mode === 'valid';

  const runCheck = (value) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActive(true);
    setMode(value);
    timerRef.current = setTimeout(() => setActive(false), 900);
  };

  return (
    <SkillScreenTemplate
      title="TypeScript"
      category="Type-Safe Engineering"
      tagline="Adds static type checking on top of JavaScript so invalid assignments, null bugs, and mismatched API contracts are caught at compile time—before your code ever reaches production."
      highlights={[
        "Catches type mismatches early in the editor and CI pipeline",
        "Self-documenting interfaces & generics make large codebases safer to refactor",
        "Compiles cleanly down to standard, zero-overhead JavaScript"
      ]}
      codeSnippet={`interface ApiResponse<T> {\n  status: 'ok' | 'error';\n  data: T;\n  latencyMs: number;\n}\n\nlet age: number = 25;\nage = 30; // ✓ Valid`}
    >
      <div className="ts-showcase">
        <style>{tsShowcaseCss}</style>

        <div className="ts-heading">
          <span className="ts-logo">TS</span>
          <div>
            <h5>What is <span>TypeScript?</span></h5>
            <p>Catch errors before your code runs.</p>
          </div>
        </div>

        <div className="ts-flow">
          {/* CODE EDITOR */}
          <div className="ts-panel">
            <div className="ts-label">CODE EDITOR</div>
            <div className="ts-window">
              <div className="ts-dots"><i /><i /><i /></div>
              <small>user.ts</small>

              <pre>
                <span>let age: number = 25;</span>
                {'\n'}
                <span className={isValid ? 'ts-good' : 'ts-error'}>
                  age = {isValid ? '30' : '"twenty"'};
                </span>
              </pre>

              <div className="ts-controls">
                <button
                  type="button"
                  className={isValid ? 'is-active-good' : ''}
                  onClick={() => runCheck('valid')}
                >
                  Valid Type
                </button>
                <button
                  type="button"
                  className={!isValid ? 'is-active-err' : ''}
                  onClick={() => runCheck('error')}
                >
                  Wrong Type
                </button>
              </div>
            </div>
          </div>

          <div className="ts-arrow" aria-hidden="true">➜</div>

          {/* TYPE CHECKER */}
          <div className={`ts-checker ${active ? 'ts-running' : ''}`}>
            <div className="ts-checker-head">
              <span className="ts-checker-logo">TS</span>
              <span className="ts-checker-title">TYPE CHECKER</span>
            </div>

            <div className="ts-check-item">
              <span>01</span>
              <div>
                <strong>Read Types</strong>
                <small>number</small>
              </div>
            </div>

            <div className="ts-check-item">
              <span>02</span>
              <div>
                <strong>Check Assignment</strong>
                <small>{isValid ? 'number → number' : 'string → number'}</small>
              </div>
            </div>

            <div className={`ts-verdict ${isValid ? 'success' : 'failure'}`}>
              {isValid ? '✓ Type Check Passed' : '✕ Type Error Found'}
            </div>
          </div>

          <div className="ts-arrow" aria-hidden="true">➜</div>

          {/* COMPILER OUTPUT */}
          <div className="ts-panel">
            <div className="ts-label">COMPILER OUTPUT</div>
            <div className="ts-window ts-output">
              <div className="ts-dots"><i /><i /><i /></div>

              {isValid ? (
                <>
                  <div className="ts-result-success">✓ No type errors</div>
                  <p>JavaScript output</p>
                  <pre>{`let age = 25;\nage = 30;`}</pre>
                  <small>Types are removed during compilation.</small>
                </>
              ) : (
                <>
                  <div className="ts-result-error">✕ Type Error</div>
                  <p>TypeScript diagnostic</p>
                  <pre>Type &apos;string&apos; is not assignable to type &apos;number&apos;.</pre>
                  <small>Correct the assignment before proceeding.</small>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="ts-features">
          <div className="ts-feature-card">
            <span>🛡️</span>
            <div>
              <strong>Type Safety</strong>
              <small>Prevent type mistakes</small>
            </div>
          </div>
          <div className="ts-feature-card">
            <span>🔍</span>
            <div>
              <strong>Static Checking</strong>
              <small>Detect errors early</small>
            </div>
          </div>
          <div className="ts-feature-card">
            <span>⚡</span>
            <div>
              <strong>Type Inference</strong>
              <small>Understand types automatically</small>
            </div>
          </div>
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
