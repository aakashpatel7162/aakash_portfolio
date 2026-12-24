import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function RestApiScreen() {
  return (
    <SkillScreenTemplate
      title="REST APIs & API Gateways"
      category="API Architecture"
      tagline="Building versioned, rate-limited, and well-documented APIs with centralized routing and clean error contracts."
      highlights={[
        "Consistent HTTP status codes & structured error payloads",
        "Rate limiting, CORS policies, and request schema validation",
        "Seamless integration with React, mobile, and third-party webhooks"
      ]}
      codeSnippet={`GET /api/v1/repos/:owner  -> 200 OK (142ms)\nX-RateLimit-Remaining: 59`}
    />
  );
}
