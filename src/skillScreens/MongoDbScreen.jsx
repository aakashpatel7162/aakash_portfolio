import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function MongoDbScreen() {
  return (
    <SkillScreenTemplate
      title="MongoDB"
      category="NoSQL Database"
      tagline="Designing flexible document schemas, compound indexes, and aggregation pipelines for high-volume application data."
      highlights={[
        "Compound indexing for fast multi-field filtering",
        "Aggregation pipelines for analytics & reporting",
        "Flexible storage for unstructured AI outputs & audit logs"
      ]}
      codeSnippet={`db.scans.createIndex({ username: 1, createdAt: -1 });`}
    />
  );
}
