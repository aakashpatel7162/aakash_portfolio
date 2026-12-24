import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function WebSocketsScreen() {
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
    />
  );
}
