import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function CicdScreen() {
  return (
    <SkillScreenTemplate
      title="CI/CD (CircleCI & SonarQube)"
      category="Automated Quality & Delivery"
      tagline="Automating build, test, and static code analysis pipelines—cutting production deployment bugs by 25%."
      highlights={[
        "25% reduction in deployment bugs via automated quality gates",
        "SonarQube static analysis & test coverage enforcement",
        "Zero-downtime automated deployments on merge"
      ]}
      codeSnippet={`workflows:\n  build_and_verify:\n    jobs:\n      - lint_and_test\n      - sonarqube_scan`}
    />
  );
}
