import React, { useEffect, useRef, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const webSocketCss = `
  .websocket-card {
    width: 100%;
    background: #0f172a;
    color: #f8fafc;
    border: 1px solid #334155;
    border-radius: 14px;
    padding: 1.5rem;
    font-family: system-ui, -apple-system, sans-serif;
    box-sizing: border-box;
  }
  .websocket-card h2 { margin: 0 0 0.4rem; font-size: 1.5rem; text-align: center; }
  .websocket-card .subtitle { color: #94a3b8; max-width: 640px; text-align: center; margin: 0 auto 1.5rem; font-size: 0.95rem; }
  .ws-controls { display: flex; gap: 0.65rem; flex-wrap: wrap; justify-content: center; margin-bottom: 1.75rem; }
  .ws-controls button { background: #3b82f6; color: #fff; border: none; padding: 0.6rem 1.1rem; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .ws-controls button:hover:not(:disabled) { background: #2563eb; }
  .ws-controls button:disabled { opacity: 0.4; cursor: not-allowed; }
  .ws-controls button.server-btn { background: #8b5cf6; }
  .ws-controls button.server-btn:hover:not(:disabled) { background: #7c3aed; }
  .ws-controls button.danger { background: #ef4444; }
  .ws-controls button.danger:hover:not(:disabled) { background: #dc2626; }
  .ws-stage { display: grid; grid-template-columns: 180px 1fr 180px; align-items: center; gap: 1rem; width: 100%; background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 2rem 1.5rem; box-sizing: border-box; }
  .ws-endpoint { background: #0f172a; border: 2px solid #334155; border-radius: 12px; padding: 1.25rem 1rem; text-align: center; transition: all 0.3s ease; }
  .ws-endpoint.connected { border-color: #10b981; box-shadow: 0 0 18px rgba(16, 185, 129, 0.25); }
  .ws-endpoint .icon { font-size: 2rem; display: block; margin-bottom: 0.4rem; }
  .ws-endpoint .title { font-weight: 700; font-size: 1rem; }
  .ws-endpoint .status { font-size: 0.78rem; color: #94a3b8; margin-top: 0.25rem; }
  .tunnel-area { position: relative; height: 90px; display: flex; flex-direction: column; justify-content: center; align-items: center; }
  .tunnel { width: 100%; height: 26px; border-radius: 999px; border: 2px dashed #475569; background: #0f172a; position: relative; overflow: hidden; transition: all 0.4s ease; }
  .tunnel.open { border: 2px solid #10b981; background: rgba(16, 185, 129, 0.12); box-shadow: 0 0 20px rgba(16, 185, 129, 0.2); }
  .tunnel-label { margin-top: 0.6rem; font-size: 0.8rem; font-weight: 600; color: #94a3b8; }
  .tunnel.open + .tunnel-label { color: #34d399; }
  .packet { position: absolute; top: 50%; transform: translateY(-50%); padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.72rem; font-weight: 700; white-space: nowrap; color: #0f172a; }
  .packet.handshake { background: #38bdf8; }
  .packet.client-msg { background: #60a5fa; }
  .packet.server-msg { background: #c084fc; }
  @keyframes wsMoveRight { 0% { left: -20%; opacity: 1; } 100% { left: 105%; opacity: 1; } }
  @keyframes wsMoveLeft { 0% { left: 105%; opacity: 1; } 100% { left: -25%; opacity: 1; } }
  .ws-log-box { margin-top: 1.5rem; width: 100%; background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.85rem; max-height: 180px; overflow-y: auto; box-sizing: border-box; }
  .ws-log-entry { margin: 0.3rem 0; color: #cbd5e1; }
  .ws-log-entry span.time { color: #64748b; margin-right: 0.5rem; }
  .ws-log-entry.ok { color: #34d399; }
  .ws-log-entry.info { color: #38bdf8; }
  .ws-log-entry.warn { color: #f87171; }
  @media (max-width: 700px) {
    .ws-stage { grid-template-columns: 1fr; }
    .tunnel-area { height: 70px; }
  }
`;

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export default function WebSocketsScreen() {
  const [isConnected, setIsConnected] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [tunnelLabel, setTunnelLabel] = useState('No Active Connection');
  const [packets, setPackets] = useState([]);
  const [logs, setLogs] = useState([
    { id: 1, time: new Date().toLocaleTimeString(), text: 'Ready. Click "Connect (HTTP Upgrade)" to initiate the WebSocket handshake.', type: 'info' },
  ]);
  const sequenceRef = useRef(1);
  const streamIntervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    };
  }, []);

  const addLog = (text, type = '') => {
    const entry = {
      id: sequenceRef.current++,
      time: new Date().toLocaleTimeString(),
      text,
      type,
    };
    setLogs((current) => [entry, ...current]);
  };

  const animatePacket = async (label, direction, className, duration = 700) => {
    const id = sequenceRef.current++;
    setPackets((current) => [...current, { id, label, direction, className, duration }]);
    await wait(duration);
    setPackets((current) => current.filter((packet) => packet.id !== id));
  };

  const connectSocket = async () => {
    if (isBusy || isConnected) return;
    setIsBusy(true);
    setTunnelLabel('Handshaking...');
    addLog('Client → Server: GET /chat HTTP/1.1 (Upgrade: websocket)', 'info');
    await animatePacket('GET Upgrade', 'right', 'handshake', 750);
    addLog('Server → Client: HTTP/1.1 101 Switching Protocols', 'info');
    await animatePacket('101 Switch', 'left', 'handshake', 750);
    setIsConnected(true);
    setTunnelLabel('Persistent Full-Duplex Tunnel (ws://)');
    addLog('✅ Persistent bidirectional WebSocket tunnel established!', 'ok');
    setIsBusy(false);
  };

  const sendClientMessage = async () => {
    if (!isConnected || isBusy) return;
    setIsBusy(true);
    addLog('Client pushed frame: { "msg": "Hello Server!" }');
    await animatePacket('Client Frame →', 'right', 'client-msg', 600);
    setIsBusy(false);
  };

  const stopServerStream = () => {
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }
    setIsStreaming(false);
  };

  const toggleServerStream = () => {
    if (!isConnected || isBusy) return;

    if (isStreaming) {
      stopServerStream();
      setTunnelLabel('Persistent Full-Duplex Tunnel (ws://)');
      addLog('Server stopped continuous tiny-message stream.', 'warn');
      return;
    }

    const pushTinyPacket = () => {
      animatePacket('← tiny update', 'left', 'server-msg', 600);
    };

    setIsStreaming(true);
    setTunnelLabel('Streaming tiny updates to client...');
    addLog('Server started continuous tiny-message stream to client.', 'ok');
    pushTinyPacket();
    streamIntervalRef.current = setInterval(pushTinyPacket, 900);
  };

  const closeSocket = async () => {
    if (!isConnected || isBusy) return;
    stopServerStream();
    setIsBusy(true);
    addLog('Closing WebSocket connection (Close Frame 1000)...', 'warn');
    await animatePacket('CLOSE (1000)', 'right', 'handshake', 550);
    setIsConnected(false);
    setTunnelLabel('No Active Connection');
    addLog('🔌 Connection closed.', 'warn');
    setIsBusy(false);
  };

  return (
    <SkillScreenTemplate
      title="WebSockets / Socket.IO"
      category="Real-Time Systems"
      tagline="Delivering bidirectional, event-driven updates for live notifications, streaming AI responses, and real-time dashboards."
      highlights={[
        "Low-latency room-based event broadcasting",
        "Automatic reconnection & heartbeat state recovery",
        "Live UI updates without polling overhead"
      ]}
      codeSnippet={`socket.on('telemetry:update', (metrics) => {\n  setLiveMetrics((prev) => ({ ...prev, ...metrics }));\n});`}
    >
      <div className="websocket-card">
        <style>{webSocketCss}</style>
        <h2>WebSocket Lifecycle Visualizer</h2>
        <p className="subtitle">
          Simulate the HTTP Upgrade handshake, persistent bidirectional tunnel,
          and instant two-way frame delivery.
        </p>

        <div className="ws-controls">
          <button type="button" disabled={isConnected || isBusy} onClick={connectSocket}>
            1. Connect (HTTP Upgrade)
          </button>
          <button type="button" disabled={!isConnected || isBusy} onClick={sendClientMessage}>
            2. Client → Server Push
          </button>
          <button
            type="button"
            className="server-btn"
            disabled={!isConnected || isBusy}
            onClick={toggleServerStream}
            aria-pressed={isStreaming}
          >
            {isStreaming ? '3. Stop Tiny Message Stream' : '3. Server → Client Push'}
          </button>
          <button type="button" className="danger" disabled={!isConnected || isBusy} onClick={closeSocket}>
            4. Close Connection
          </button>
        </div>

        <div className="ws-stage">
          <div className={`ws-endpoint ${isConnected ? 'connected' : ''}`}>
            <span className="icon">💻</span>
            <div className="title">Browser Client</div>
            <div className="status">{isConnected ? 'ws:// Connected' : 'Disconnected'}</div>
          </div>

          <div className="tunnel-area">
            <div className={`tunnel ${isConnected ? 'open' : ''}`}>
              {packets.map((packet) => (
                <div
                  key={packet.id}
                  className={`packet ${packet.className}`}
                  style={{
                    animation: `${packet.direction === 'right' ? 'wsMoveRight' : 'wsMoveLeft'} ${packet.duration || 700}ms linear forwards`,
                  }}
                >
                  {packet.label}
                </div>
              ))}
            </div>
            <div className="tunnel-label">{tunnelLabel}</div>
          </div>

          <div className={`ws-endpoint ${isConnected ? 'connected' : ''}`}>
            <span className="icon">🖥️</span>
            <div className="title">WebSocket Server</div>
            <div className="status">{isConnected ? 'Socket Open' : 'Idle (Port 8080)'}</div>
          </div>
        </div>

        <div className="ws-log-box" aria-live="polite">
          {logs.map((entry) => (
            <div key={entry.id} className={`ws-log-entry ${entry.type}`}>
              <span className="time">[{entry.time}]</span>{entry.text}
            </div>
          ))}
        </div>
      </div>
    </SkillScreenTemplate>
  );
}
