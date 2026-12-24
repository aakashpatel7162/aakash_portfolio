import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function JwtSecurityScreen() {
  return (
    <SkillScreenTemplate
      title="JWT Auth & Security"
      category="Application Security"
      tagline="Securing APIs with stateless JWT tokens, role-based access control (RBAC), and secret/webhook verification."
      highlights={[
        "Stateless access & refresh token rotation",
        "Role-based access control (RBAC) route guards",
        "Secret exposure scanning & secure webhook signatures"
      ]}
      codeSnippet={`const payload = jwt.verify(token, process.env.JWT_SECRET);\nif (!payload.roles.includes('admin')) return res.sendStatus(403);`}
    />
  );
}
