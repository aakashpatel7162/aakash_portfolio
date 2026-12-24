import React from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

export default function HtmlCssScreen() {
  return (
    <SkillScreenTemplate
      title="HTML5 & CSS3"
      category="Web Foundations"
      tagline="Structuring semantic, SEO-friendly markup paired with modern CSS Grid, Flexbox, and GPU-accelerated animations."
      highlights={[
        "Semantic landmarks & ARIA attributes for WCAG accessibility",
        "CSS Grid, Flexbox, and custom properties (CSS variables)",
        "Smooth keyframe animations & prefers-reduced-motion support"
      ]}
      codeSnippet={`<section aria-labelledby="skills-heading">\n  <h2 id="skills-heading">Technical Capabilities</h2>\n</section>`}
    />
  );
}
