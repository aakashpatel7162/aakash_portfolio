import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function AiDevToolsScreen() {
  return (
    <SkillScreenTemplate
      title="AI Dev Tools (Cursor, Copilot, Claude Code)"
      category="AI-Accelerated Engineering"
      tagline="Integrating AI pair-programming workflows for rapid prototyping, test generation, and safe refactoring."
      highlights={[
        "Architecture-first prompting with strict human code review",
        "Automated unit test & edge-case generation",
        "Faster feature iteration without compromising code quality"
      ]}
      codeSnippet={`// Plan -> Implement -> Verify Build & Tests`}
    />
  );
}
