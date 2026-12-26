import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const jwtCss = `
  .jwt-card {
    width: 100%;
    background: #0f172a;
    color: #f8fafc;
    border: 1px solid #334155;
    border-radius: 14px;
    padding: 1.5rem;
    font-family: system-ui, -apple-system, sans-serif;
    box-sizing: border-box;
  }
  .jwt-card h2 { margin: 0 0 0.4rem; font-size: 1.5rem; text-align: center; }
  .jwt-card .subtitle { color: #94a3b8; max-width: 640px; text-align: center; margin: 0 auto 1.5rem; font-size: 0.95rem; }
  .jwt-controls { display: flex; gap: 0.65rem; flex-wrap: wrap; justify-content: center; margin-bottom: 1.75rem; }
  .jwt-controls button { background: #3b82f6; color: #fff; border: none; padding: 0.6rem 1.1rem; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .jwt-controls button:hover:not(:disabled) { background: #2563eb; transform: translateY(-1px); }
  .jwt-controls button:disabled { opacity: 0.4; cursor: not-allowed; }
  .jwt-controls button.refresh { background: #8b5cf6; }
  .jwt-controls button.refresh:hover:not(:disabled) { background: #7c3aed; }
  .jwt-controls button.danger { background: #ef4444; }
  .jwt-controls button.danger:hover:not(:disabled) { background: #dc2626; }
  .jwt-flow { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.75rem; }
  .jwt-node { background: #1e293b; border: 2px solid #334155; border-radius: 12px; padding: 1.1rem; text-align: center; transition: all 0.25s ease; min-width: 0; }
  .jwt-node.active { border-color: #38bdf8; box-shadow: 0 0 18px rgba(56, 189, 248, 0.25); transform: translateY(-3px); }
  .jwt-node .icon { display: block; font-size: 1.8rem; margin-bottom: 0.45rem; }
  .jwt-node strong { display: block; font-size: 0.92rem; }
  .jwt-node small { display: block; margin-top: 0.35rem; color: #94a3b8; font-size: 0.72rem; }
  .jwt-arrow { align-self: center; color: #475569; font-size: 1.2rem; font-weight: 700; }
  .jwt-arrow.active { color: #38bdf8; }
  .jwt-token { margin-top: 1.25rem; background: #070b15; border: 1px solid #334155; border-radius: 10px; padding: 1rem; }
  .jwt-token-header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 0.75rem; }
  .jwt-token-header strong { color: #f1f5f9; font-size: 0.86rem; }
  .jwt-token-status { color: #64748b; font-size: 0.72rem; font-weight: 700; }
  .jwt-token-status.valid { color: #34d399; }
  .jwt-token-status.expired { color: #f87171; }
  .jwt-parts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.55rem; }
  .jwt-part { padding: 0.65rem; border-radius: 8px; background: #111827; font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.68rem; line-height: 1.45; overflow-wrap: anywhere; }
  .jwt-part.header { border-left: 3px solid #38bdf8; color: #7dd3fc; }
  .jwt-part.payload { border-left: 3px solid #c084fc; color: #d8b4fe; }
  .jwt-part.signature { border-left: 3px solid #34d399; color: #6ee7b7; }
  .jwt-log { margin-top: 1.25rem; background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 0.85rem 1rem; min-height: 62px; font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.82rem; color: #cbd5e1; }
  .jwt-log.ok { color: #34d399; }
  .jwt-log.warn { color: #f87171; }
  .jwt-log.info { color: #38bdf8; }
  @media (max-width: 700px) {
    .jwt-flow { grid-template-columns: 1fr; }
    .jwt-arrow { transform: rotate(90deg); }
    .jwt-parts { grid-template-columns: 1fr; }
  }
`;

const initialLog = {
  text: 'Ready. Click "Login" to create an access and refresh token.',
  type: 'info',
};

export default function JwtSecurityScreen() {
  const [stage, setStage] = useState('idle');
  const [log, setLog] = useState(initialLog);

  const login = () => {
    setStage('logged-in');
    setLog({
      text: '✅ Login successful. Server signed an access token and issued a refresh token.',
      type: 'ok',
    });
  };

  const requestProtectedResource = () => {
    if (stage === 'idle') return;
    setStage('authorized');
    setLog({
      text: '✅ Authorization Bearer token verified. RBAC role "admin" allowed access.',
      type: 'ok',
    });
  };

  const refreshToken = () => {
    if (stage === 'idle') return;
    setStage('refreshed');
    setLog({
      text: '🔄 Refresh token accepted. A new short-lived access token was issued.',
      type: 'info',
    });
  };

  const expireToken = () => {
    if (stage === 'idle') return;
    setStage('expired');
    setLog({
      text: '⚠️ Access token expired. Use the refresh token or log in again.',
      type: 'warn',
    });
  };

  const logout = () => {
    setStage('idle');
    setLog(initialLog);
  };

  const isLoggedIn = stage !== 'idle';
  const tokenStatus = stage === 'expired'
    ? 'Expired'
    : stage === 'idle'
      ? 'No Token'
      : 'Valid';

  return (
    <SkillScreenTemplate
      title="JWT Auth & Security"
      category="Application Security"
      tagline="Securing APIs with stateless JWT tokens, role-based access control (RBAC), and secret/webhook verification."
      highlights={[
        "Stateless access & refresh token rotation",
        "Role-based access control (RBAC) route guards",
        "Secret exposure scanning & secure webhook signatures"
      ]}
      codeSnippet={`const payload = jwt.verify(token, process.env.JWT_SECRET);\nif (!payload.roles.includes('admin')) return res.sendStatus(403);`}
    >
      <div className="jwt-card">
        <style>{jwtCss}</style>
        <h2>JWT Authentication Visualizer</h2>
        <p className="subtitle">
          Follow a login, signed token, protected API request, refresh, and logout lifecycle.
        </p>

        <div className="jwt-controls">
          <button type="button" disabled={isLoggedIn} onClick={login}>1. Login</button>
          <button type="button" disabled={!isLoggedIn || stage === 'expired'} onClick={requestProtectedResource}>
            2. Protected Request
          </button>
          <button type="button" className="refresh" disabled={!isLoggedIn || stage === 'expired'} onClick={refreshToken}>
            3. Refresh Token
          </button>
          <button type="button" disabled={!isLoggedIn} onClick={expireToken}>Expire Access Token</button>
          <button type="button" className="danger" disabled={!isLoggedIn} onClick={logout}>Logout</button>
        </div>

        <div className="jwt-flow" aria-live="polite">
          <div className={`jwt-node ${stage === 'logged-in' ? 'active' : ''}`}>
            <span className="icon">👤</span>
            <strong>Client Login</strong>
            <small>email + password</small>
          </div>
          <div className={`jwt-arrow ${isLoggedIn ? 'active' : ''}`}>→</div>
          <div className={`jwt-node ${stage === 'authorized' || stage === 'refreshed' ? 'active' : ''}`}>
            <span className="icon">🔐</span>
            <strong>Auth Server</strong>
            <small>verify + sign JWT</small>
          </div>
          <div className={`jwt-arrow ${stage === 'authorized' || stage === 'refreshed' ? 'active' : ''}`}>→</div>
          <div className={`jwt-node ${stage === 'authorized' ? 'active' : ''}`}>
            <span className="icon">🛡️</span>
            <strong>Protected API</strong>
            <small>verify signature + RBAC</small>
          </div>
        </div>

        <div className="jwt-token">
          <div className="jwt-token-header">
            <strong>JWT Access Token</strong>
            <span className={`jwt-token-status ${stage === 'expired' ? 'expired' : isLoggedIn ? 'valid' : ''}`}>
              {tokenStatus}
            </span>
          </div>
          <div className="jwt-parts">
            <div className="jwt-part header">
              <strong>HEADER</strong><br />
              {'{ "alg": "HS256", "typ": "JWT" }'}
            </div>
            <div className="jwt-part payload">
              <strong>PAYLOAD</strong><br />
              {'{ "sub": "user_01", "role": "admin", "exp": "15m" }'}
            </div>
            <div className="jwt-part signature">
              <strong>SIGNATURE</strong><br />
              {isLoggedIn ? 'HMACSHA256(header.payload, secret)' : 'Waiting for login...'}
            </div>
          </div>
        </div>

        <div className={`jwt-log ${log.type}`} role="status">{log.text}</div>
      </div>
    </SkillScreenTemplate>
  );
}
