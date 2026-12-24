import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function FastApiScreen() {
  return (
    <SkillScreenTemplate
      title="FastAPI"
      category="AI & Python APIs"
      tagline="Architecting high-speed Python backends for multi-LLM AI assistants, automated email drafting, and dynamic quality scoring."
      highlights={[
        "40% reduction in workplace draft generation time",
        "Async Pydantic-validated endpoints with auto OpenAPI docs",
        "Multi-LLM orchestration for summaries & quality scoring"
      ]}
      codeSnippet={`@app.post("/ai/draft", response_model=DraftResponse)\nasync def generate_draft(payload: DraftRequest):\n    return await llm_pipeline.run(payload)`}
    />
  );
}
