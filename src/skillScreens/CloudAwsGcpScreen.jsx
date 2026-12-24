import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function CloudAwsGcpScreen() {
  return (
    <SkillScreenTemplate
      title="AWS (EC2, S3) & GCP"
      category="Cloud Infrastructure"
      tagline="Deploying scalable compute instances, secure S3 object storage, and cloud-native services for reliable uptime."
      highlights={[
        "EC2 instance provisioning & reverse-proxy configuration",
        "Secure S3 bucket policies & static asset delivery",
        "Cloud monitoring, IAM least-privilege & environment secrets"
      ]}
      codeSnippet={`aws s3 sync ./build s3://portfolio-prod --delete`}
    />
  );
}
