import React, { useRef, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const microservicesCss = `
  .microservices-card {
    width: 100%;
    background: #0f172a;
    color: #f8fafc;
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 18px;
    padding: 1.5rem;
    font-family: system-ui, -apple-system, sans-serif;
    box-sizing: border-box;
  }
  .microservices-card h2 {
    margin: 0 0 0.5rem;
    font-size: 1.5rem;
    text-align: center;
  }
  .microservices-card .intro {
    color: #94a3b8;
    max-width: 620px;
    text-align: center;
    margin: 0 auto 1.5rem;
    font-size: 0.9rem;
  }
  .micro-controls {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  .micro-controls button {
    background: #3b82f6;
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
  }
  .micro-controls button:hover { background: #2563eb; transform: translateY(-1px); }
  .micro-controls button:disabled { cursor: wait; opacity: 0.65; }
  .micro-controls button.danger { background: #ef4444; }
  .micro-controls button.danger:hover { background: #dc2626; }
  .micro-architecture {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    width: 100%;
  }
  .micro-direction {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-height: 24px;
    color: #64748b;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    transition: color 0.25s ease, transform 0.25s ease;
  }
  .micro-direction::before {
    content: '↓';
    font-size: 1.25rem;
  }
  .micro-direction.active {
    color: #38bdf8;
    transform: translateY(2px);
  }
  .micro-node {
    background: #1e293b;
    border: 2px solid #334155;
    border-radius: 12px;
    padding: 1rem 1.5rem;
    text-align: center;
    min-width: 160px;
    transition: all 0.3s ease;
  }
  .micro-node.active {
    border-color: #38bdf8;
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
    transform: scale(1.04);
  }
  .micro-node.down {
    border-color: #ef4444;
    background: #451a1a;
    opacity: 0.7;
  }
  .micro-services {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    width: 100%;
  }
  .micro-db {
    margin-top: 0.75rem;
    font-size: 0.8rem;
    background: #0f172a;
    padding: 0.4rem;
    border-radius: 6px;
    color: #38bdf8;
  }
  .micro-db-direction {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    margin-top: 0.55rem;
    color: #64748b;
    font-size: 0.62rem;
    font-weight: 700;
    transition: color 0.25s ease;
  }
  .micro-db-direction::before {
    content: '↓';
    font-size: 0.9rem;
  }
  .micro-node.active .micro-db-direction {
    color: #38bdf8;
  }
  .micro-log {
    margin-top: 2rem;
    background: #1e293b;
    padding: 1rem;
    border-radius: 8px;
    width: 100%;
    min-height: 60px;
    box-sizing: border-box;
    font-family: monospace;
    font-size: 0.9rem;
    color: #a7f3d0;
  }
  @media (max-width: 700px) {
    .micro-services { grid-template-columns: 1fr; }
  }
`;

const serviceNames = {
  auth: 'AUTH',
  order: 'ORDER',
  payment: 'PAYMENT',
};

export default function MicroservicesScreen() {
  const [paymentOnline, setPaymentOnline] = useState(true);
  const [activeNodes, setActiveNodes] = useState([]);
  const [logMessage, setLogMessage] = useState('Ready. Click a button above to simulate a request...');
  const [isRequesting, setIsRequesting] = useState(false);
  const requestRef = useRef(0);

  const wait = (milliseconds) => new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });

  const flashNode = async (nodeId, requestId) => {
    setActiveNodes((current) => [...current, nodeId]);
    await wait(500);
    if (requestRef.current === requestId) {
      setActiveNodes((current) => current.filter((id) => id !== nodeId));
    }
  };

  const sendRequest = async (service) => {
    if (isRequesting) return;

    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setIsRequesting(true);
    setLogMessage(`1. Client sends "${serviceNames[service]}" request...`);
    await flashNode('client', requestId);
    await wait(100);

    if (requestRef.current !== requestId) return;
    setLogMessage(`2. API Gateway routes request to ${serviceNames[service]} Service...`);
    await flashNode('gateway', requestId);
    await wait(100);

    if (requestRef.current !== requestId) return;
    if (service === 'payment' && !paymentOnline) {
      setLogMessage('❌ Error 503: Payment Service is down, but Login and Orders still work!');
      setIsRequesting(false);
      return;
    }

    await flashNode(service, requestId);
    if (requestRef.current === requestId) {
      setLogMessage(`3. ${serviceNames[service]} Service processed request using its own isolated database!`);
      setIsRequesting(false);
    }
  };

  const togglePayment = () => {
    requestRef.current += 1;
    setIsRequesting(false);
    setActiveNodes([]);
    setPaymentOnline((current) => {
      const next = !current;
      setLogMessage(next
        ? '✅ Payment Service is back ONLINE.'
        : '⚠️ Payment Service went OFFLINE! Auth and Order services remain unaffected.');
      return next;
    });
  };

  const nodeClass = (nodeId) => [
    'micro-node',
    activeNodes.includes(nodeId) ? 'active' : '',
    nodeId === 'payment' && !paymentOnline ? 'down' : '',
  ].filter(Boolean).join(' ');

  const directionClass = (nodes) => [
    'micro-direction',
    nodes.some((nodeId) => activeNodes.includes(nodeId)) ? 'active' : '',
  ].filter(Boolean).join(' ');

  return (
    <SkillScreenTemplate
      title="Microservices"
      category="Distributed Architecture"
      tagline="Decoupling billing, AI inference, and user management into independent, fault-isolated services."
      highlights={[
        "Clear domain boundaries with dedicated data stores",
        "Independent scaling for CPU/AI-heavy workloads",
        "Resilient inter-service communication & graceful fallbacks"
      ]}
      codeSnippet={`[API Gateway] -> [Auth Service] + [AI Service] + [Billing Service]`}
    >
      <div className="microservices-card">
        <style>{microservicesCss}</style>
        <h2>Microservices Architecture Visualizer</h2>
        <p className="intro">
          Each service runs independently with its own database. If one service fails,
          the rest of the application keeps running.
        </p>

        <div className="micro-controls">
          <button type="button" disabled={isRequesting} onClick={() => sendRequest('auth')}>
            Send Login Request
          </button>
          <button type="button" disabled={isRequesting} onClick={() => sendRequest('order')}>
            Place New Order
          </button>
          <button type="button" disabled={isRequesting} onClick={() => sendRequest('payment')}>
            Process Payment
          </button>
          <button type="button" className="danger" onClick={togglePayment}>
            {paymentOnline ? 'Toggle Payment Service' : 'Restore Payment Service'}
          </button>
        </div>

        <div className="micro-architecture" aria-live="polite">
          <div className={nodeClass('client')}>📱 Client App (Frontend)</div>
          <div className={directionClass(['client', 'gateway'])}>
            Request direction
          </div>
          <div className={nodeClass('gateway')}>🚪 API Gateway (Router)</div>
          <div className={directionClass(['gateway', 'auth', 'order', 'payment'])}>
            Route to service
          </div>
          <div className="micro-services">
            <div className={nodeClass('auth')}>
              🔐 Auth Service
              <div className="micro-db-direction">Read / write</div>
              <div className="micro-db">Users DB</div>
            </div>
            <div className={nodeClass('order')}>
              📦 Order Service
              <div className="micro-db-direction">Read / write</div>
              <div className="micro-db">Orders DB</div>
            </div>
            <div className={nodeClass('payment')}>
              💳 Payment Service
              <div className="micro-db-direction">Read / write</div>
              <div className="micro-db">Billing DB</div>
            </div>
          </div>
        </div>

        <div className="micro-log" role="status">{logMessage}</div>
      </div>
    </SkillScreenTemplate>
  );
}
