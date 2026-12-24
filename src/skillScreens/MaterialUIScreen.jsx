import React, { useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Switch from '@mui/material/Switch';
import Stack from '@mui/material/Stack';
import SkillScreenTemplate from './SkillScreenTemplate';

const muiShowcaseCss = `
  .mui-showcase {
    width: 100%;
    padding: 18px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #0d213f 0%, #0b0f1a 65%);
    border: 1px solid rgba(0, 127, 255, 0.3);
    color: #e6ebf5;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .mui-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
  .mui-logo {
    display: grid;
    place-items: center;
    width: 34px;
    height: 32px;
    border-radius: 8px;
    background: #007fff;
    color: #ffffff;
    font-size: 11px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mui-heading h5 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
  }
  .mui-heading h5 span {
    color: #38bdf8;
  }
  .mui-heading p {
    margin: 2px 0 0;
    font-size: 11.5px;
    color: #94a3b8;
  }

  .mui-flow {
    display: grid;
    grid-template-columns: 1fr auto 0.95fr auto 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .mui-arrow {
    display: grid;
    place-items: center;
    color: #38bdf8;
    font-size: 16px;
    font-weight: 700;
    opacity: 0.75;
  }
  .mui-panel,
  .mui-engine {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border-radius: 12px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.09);
    min-width: 0;
  }
  .mui-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #94a3b8;
    margin-bottom: 8px;
  }
  .mui-window {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .mui-components {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
  }
  .mui-component {
    padding: 3px 7px;
    border-radius: 6px;
    background: #131a2b;
    border: 1px solid rgba(56, 189, 248, 0.22);
    font-size: 10px;
    font-weight: 600;
    color: #cbd5e1;
  }
  .mui-preview {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
    padding: 10px;
    border-radius: 10px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.08);
    flex: 1;
  }

  .mui-engine {
    border-color: rgba(0, 127, 255, 0.28);
  }
  .mui-engine-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
  }
  .mui-engine-logo {
    padding: 2px 6px;
    border-radius: 5px;
    background: #007fff;
    color: #fff;
    font-size: 9px;
    font-weight: 900;
  }
  .mui-engine-title {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #cbd5e1;
  }
  .mui-engine-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    margin-bottom: 5px;
    border-radius: 8px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  .mui-engine-item span {
    font-size: 10px;
    font-weight: 800;
    color: #38bdf8;
  }
  .mui-engine-item strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .mui-engine-item small {
    display: block;
    font-size: 9.5px;
    color: #94a3b8;
  }

  .mui-result {
    padding: 10px;
    border-radius: 10px;
    background: #131a2b;
    border: 1px solid rgba(255, 255, 255, 0.08);
    transition: background 0.2s ease;
  }
  .mui-result.is-light-preview {
    background: #f8fafc;
    color: #0f172a;
  }

  .mui-features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 12px;
  }
  .mui-feature-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #0f1524;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .mui-feature-card span {
    font-size: 14px;
  }
  .mui-feature-card strong {
    display: block;
    font-size: 11px;
    color: #f1f5f9;
  }
  .mui-feature-card small {
    display: block;
    font-size: 10px;
    color: #94a3b8;
  }

  @media (max-width: 780px) {
    .mui-flow {
      grid-template-columns: 1fr;
    }
    .mui-arrow {
      transform: rotate(90deg);
    }
    .mui-features {
      grid-template-columns: 1fr;
    }
  }
`;

export default function MaterialUIScreen() {
  const [dark, setDark] = useState(true);
  const [clicked, setClicked] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: dark ? 'dark' : 'light',
          primary: { main: '#007FFF' },
        },
        shape: { borderRadius: 10 },
      }),
    [dark]
  );

  return (
    <SkillScreenTemplate
      title="Material UI"
      category="Component Systems"
      tagline="Provides production-ready, WCAG-accessible React components powered by a unified ThemeProvider—letting teams ship consistent light/dark design systems rapidly."
      highlights={[
        "Accessible Button, Card, Switch, Chip, and Dialog primitives out of the box",
        "Centralized createTheme() propagates palette, typography, and radius changes everywhere",
        "Responsive Grid & Stack layouts adapt seamlessly across desktop and mobile"
      ]}
      codeSnippet={`const theme = createTheme({\n  palette: { mode: dark ? 'dark' : 'light', primary: { main: '#007FFF' } },\n  shape: { borderRadius: 12 }\n});\n\n<ThemeProvider theme={theme}>\n  <Card><Button variant="contained">Get Started</Button></Card>\n</ThemeProvider>`}
    >
      <ThemeProvider theme={theme}>
        <section className="mui-showcase">
          <style>{muiShowcaseCss}</style>

          <div className="mui-heading">
            <span className="mui-logo">MUI</span>
            <div>
              <h5>What is <span>Material UI?</span></h5>
              <p>Build beautiful interfaces with ready-made React components.</p>
            </div>
          </div>

          <div className="mui-flow">
            {/* COMPONENT LIBRARY */}
            <div className="mui-panel">
              <div className="mui-label">COMPONENT LIBRARY</div>
              <div className="mui-window">
                <div className="mui-components">
                  {['Button', 'Card', 'Dialog', 'Text Field'].map((item) => (
                    <div key={item} className="mui-component">
                      ◈ {item}
                    </div>
                  ))}
                </div>

                <div className="mui-preview">
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#f8fafc' }}>
                    Dashboard Card
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                    Reusable Material UI component.
                  </Typography>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => setClicked((prev) => !prev)}
                  >
                    {clicked ? 'Clicked!' : 'Get Started'}
                  </Button>
                  {clicked && (
                    <Chip size="small" label="Interaction successful" color="success" />
                  )}
                </div>
              </div>
            </div>

            <div className="mui-arrow" aria-hidden="true">➜</div>

            {/* MUI SYSTEM */}
            <div className="mui-engine">
              <div className="mui-engine-head">
                <span className="mui-engine-logo">MUI</span>
                <span className="mui-engine-title">MATERIAL UI SYSTEM</span>
              </div>

              {[
                ['01', 'Components', 'Reusable UI elements'],
                ['02', 'Theme Provider', 'Colors and typography'],
                ['03', 'Styling', 'Consistent appearance'],
                ['04', 'Responsive UI', 'Adapt to screen sizes'],
              ].map(([num, title, sub]) => (
                <div className="mui-engine-item" key={num}>
                  <span>{num}</span>
                  <div>
                    <strong>{title}</strong>
                    <small>{sub}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="mui-arrow" aria-hidden="true">➜</div>

            {/* LIVE DESIGN SYSTEM */}
            <div className="mui-panel">
              <div className="mui-label">LIVE DESIGN SYSTEM</div>
              <div className={`mui-window mui-result ${!dark ? 'is-light-preview' : ''}`}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Theme Preview
                </Typography>

                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="caption">Dark Mode</Typography>
                  <Switch
                    size="small"
                    checked={dark}
                    onChange={(e) => setDark(e.target.checked)}
                    inputProps={{ 'aria-label': 'Toggle MUI theme mode' }}
                  />
                </Stack>

                <Chip
                  size="small"
                  color="primary"
                  label={dark ? 'Dark Theme' : 'Light Theme'}
                />

                <Card variant="outlined">
                  <CardContent sx={{ p: '10px !important' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>
                      Reusable Card
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.4 }}>
                      Theme changes automatically update components.
                    </Typography>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="mui-features">
            <div className="mui-feature-card">
              <span>🧩</span>
              <div>
                <strong>Reusable Components</strong>
                <small>Build faster</small>
              </div>
            </div>
            <div className="mui-feature-card">
              <span>🎨</span>
              <div>
                <strong>Theme System</strong>
                <small>Consistent design</small>
              </div>
            </div>
            <div className="mui-feature-card">
              <span>📱</span>
              <div>
                <strong>Responsive UI</strong>
                <small>Adapt everywhere</small>
              </div>
            </div>
          </div>
        </section>
      </ThemeProvider>
    </SkillScreenTemplate>
  );
}
