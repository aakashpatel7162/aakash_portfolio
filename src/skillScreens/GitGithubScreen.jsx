import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function GitGithubScreen() {
  return (
    <SkillScreenTemplate
      title="Git & GitHub"
      category="Version Control & Collaboration"
      tagline="Managing clean feature branching, pull request reviews, and release workflows with a 95%+ on-time delivery rate."
      highlights={[
        "95%+ on-time feature delivery across Agile sprints",
        "Clean commit history, PR templates & branch protection",
        "GitHub & GitLab API integrations for automated repo auditing"
      ]}
      codeSnippet={`git checkout -b feat/risk-scanner\ngit commit -m "feat: add secret & CI/CD risk checks"`}
    />
  );
}
