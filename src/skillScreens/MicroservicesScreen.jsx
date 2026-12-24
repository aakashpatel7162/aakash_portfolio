import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function MicroservicesScreen() {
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
    />
  );
}
