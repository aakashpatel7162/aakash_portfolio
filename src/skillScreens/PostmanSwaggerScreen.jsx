import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function PostmanSwaggerScreen() {
  return (
    <SkillScreenTemplate
      title="Postman & Swagger"
      category="API Testing & Documentation"
      tagline="Authoring interactive OpenAPI/Swagger specs and automated Postman collections to accelerate frontend-backend integration."
      highlights={[
        "Interactive Swagger/OpenAPI 3.0 endpoint documentation",
        "Automated Postman assertions for regression testing",
        "Environment variables & mock servers for parallel dev"
      ]}
      codeSnippet={`pm.test("Status is 200 & latency < 200ms", () => {\n  pm.response.to.have.status(200);\n  pm.expect(pm.response.responseTime).to.be.below(200);\n});`}
    />
  );
}
