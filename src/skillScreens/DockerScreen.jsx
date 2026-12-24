import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function DockerScreen() {
  return (
    <SkillScreenTemplate
      title="Docker"
      category="Containerization"
      tagline="Containerizing frontend and backend services for identical behavior from local dev to cloud production."
      highlights={[
        "Multi-stage Dockerfiles for lean production images",
        "Docker Compose orchestration for API + DB + Redis",
        "Zero environment drift across dev, staging, and prod"
      ]}
      codeSnippet={`FROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci && npm run build`}
    />
  );
}
