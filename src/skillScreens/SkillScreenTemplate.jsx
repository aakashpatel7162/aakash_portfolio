import React from 'react';

export default function SkillScreenTemplate({
  title,
  category,
  tagline,
  highlights = [],
  codeSnippet,
  children,
}) {
  return (
    <div className={`skill-screen-layout ${children ? 'has-demo' : 'no-demo'}`}>
      <div className="skill-screen-left">
        <div className="skill-screen-info">
          <span className="skill-screen-tag">{category}</span>
          <h4>{title}</h4>
          <p className="skill-screen-tagline">{tagline}</p>
          {highlights.length > 0 && (
            <ul className="skill-screen-list">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
        {codeSnippet && (
          <pre className="skill-screen-code">
            <code>{codeSnippet}</code>
          </pre>
        )}
      </div>

      {children && <div className="skill-screen-right">{children}</div>}
    </div>
  );
}
