import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function RedisScreen() {
  return (
    <SkillScreenTemplate
      title="Redis"
      category="In-Memory Caching"
      tagline="Implementing TTL caching, rate limiters, and session stores to cut database load and keep APIs under 200ms."
      highlights={[
        "Cache-aside pattern with smart TTL invalidation",
        "Sliding-window API rate limiting",
        "Sub-millisecond key-value lookups"
      ]}
      codeSnippet={`await redis.set(\`scan:\${user}\`, JSON.stringify(data), 'EX', 300);`}
    />
  );
}
